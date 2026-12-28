import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "sugars-and-fats": {
    Theory: () => (
      <>
        <h2>Zucker: ein Carbonyl und viele OH-Gruppen</h2>
        <p>
          Glucose, der Brennstoff deiner Zellen, hat die Formel C₆H₁₂O₆. Als offene Kette
          geschrieben ist sie sechs Kohlenstoffe lang, mit einer Aldehydgruppe an einem Ende und
          einer OH-Gruppe an jedem der anderen fünf Kohlenstoffe. Damit ist sie zugleich ein Aldehyd
          und fünffach ein Alkohol, und die zwei Arten von Gruppen reagieren miteinander. Das OH am
          Kohlenstoff 5 lagert sich an das C=O des Kohlenstoffs 1 an, und die Kette schließt sich zu
          einem Sechsring mit einem Sauerstoff darin. In Wasser liegen weit mehr als 99&nbsp;% der
          Glucosemoleküle in der Ringform vor.
        </p>
        <MolRow>
          <Mol smiles="OCC(O)C(O)C(O)C(O)C=O" label="Glucose als offene Kette: sechs Kohlenstoffe, eine Aldehydgruppe an einem Ende, an jedem der anderen eine OH-Gruppe" caption="Glucose, offene Kette" />
          <Mol smiles="OCC1OC(O)C(O)C(O)C1O" label="Glucose als Ring: fünf Kohlenstoffe und ein Sauerstoff bilden einen Sechsring, ringsum OH-Gruppen" caption="Glucose, Ringform" />
        </MolRow>
        <p>
          Mit fünf OH-Gruppen an sechs Kohlenstoffen bildet ein Glucosemolekül Wasserstoffbrücken in
          jede Richtung. Deshalb löst sich Zucker so gut in Wasser, deshalb ist er ein Feststoff,
          und deshalb verkohlt er, statt zu sieden. Fructose, der Zucker der Früchte, ist ein Isomer
          der Glucose mit einer Ketogruppe anstelle des Aldehyds.
        </p>
        <p>
          Vier der Kohlenstoffe in der Glucosekette sind Stereozentren, es gibt also sechzehn
          Stereoisomere dieser einen Struktur. Nur eines davon ist Glucose. Enzyme unterscheiden sie
          zuverlässig.
        </p>

        <h2>Zucker verknüpfen</h2>
        <p>
          Zwei Zuckerringe können sich über eine Sauerstoffbrücke verbinden, wobei ein Molekül
          Wasser abgespalten wird: wieder eine Kondensation. Die Bindung heißt{" "}
          <strong>glykosidische Bindung</strong>. So verknüpfte Glucose und Fructose sind
          Saccharose, der Haushaltszucker. Tausende Glucoseringe in einer Reihe sind ein Polymer,
          und welches Polymer, hängt von einem Detail der Verknüpfung ab:
        </p>
        <ul>
          <li>
            In der <strong>Stärke</strong> lassen die Verknüpfungen die Kette sich aufwickeln.
            Stärke ist der Energiespeicher der Pflanzen. Deine Enzyme zerschneiden sie wieder zu
            Glucose, schon im Mund.
          </li>
          <li>
            In der <strong>Cellulose</strong> ist jeder zweite Ring umgedreht. Die Ketten sind
            gerade, liegen nebeneinander und sind durch Wasserstoffbrücken zu zähen Fasern
            verbunden. Holz, Baumwolle und Papier sind Cellulose. Menschen haben kein Enzym für
            diese Verknüpfung, für uns ist Cellulose also Ballaststoff, keine Nahrung.
          </li>
        </ul>
        <p>
          Dasselbe Monomer, dieselben Atome, eine andere Geometrie an einem Kohlenstoff, und das
          Ergebnis ist der Unterschied zwischen einer Kartoffel und einem Baumstamm.
        </p>

        <h2>Fette: drei Ester an einem Glycerin</h2>
        <p>
          Ein Fettmolekül ist dreifach ein Ester. Der Alkohol ist Glycerin mit seinen drei
          OH-Gruppen. Jede davon ist mit einer <strong>Fettsäure</strong> verestert, einer
          Carbonsäure mit langer, unverzweigter Kohlenwasserstoffkette, typischerweise aus 16 oder
          18 Kohlenstoffen. Das Ergebnis ist ein <strong>Triglycerid</strong>.
        </p>
        <MolRow>
          <Mol smiles="OCC(O)CO" label="Glycerin: drei Kohlenstoffe mit je einer OH-Gruppe" caption="Glycerin" />
          <Mol smiles="CCCC(=O)OCC(OC(=O)CCC)COC(=O)CCC" label="Ein kleines Triglycerid: Glycerin mit drei Butansäureketten, über Esterbindungen angehängt" caption="ein kleines Triglycerid (drei C₄-Ketten; echte Fette haben C₁₆ und C₁₈)" />
        </MolRow>
        <p>
          Vergleiche das mit Glucose. Ein Fett hat nur sechs Sauerstoffatome auf mehr als fünfzig
          Kohlenstoffe, überhaupt kein O–H und drei lange Kohlenwasserstoffschwänze. Es kann mit
          Wasser keine Wasserstoffbrücken bilden und löst sich nicht darin: Fette sind{" "}
          <strong>hydrophob</strong>.
        </p>

        <h2>Gesättigt und ungesättigt</h2>
        <p>
          Eine Fettsäure mit nur Einfachbindungen in der Kette ist <strong>gesättigt</strong>: Sie
          trägt so viel Wasserstoff, wie sie kann. Ihre Kette ist ein gerader Zickzack. Gerade
          Ketten packen sich dicht nebeneinander, ziehen einander auf ganzer Länge an, und das Fett
          ist bei Raumtemperatur fest, wie Butter oder Talg.
        </p>
        <p>
          Eine <strong>ungesättigte</strong> Fettsäure hat eine oder mehrere C=C-Doppelbindungen. In
          der Natur sind diese fast immer <em>cis</em>, und eine cis-Doppelbindung setzt einen
          starren Knick in die Kette. Geknickte Ketten können sich nicht dicht packen. Die Anziehung
          zwischen ihnen ist schwächer, und das Fett ist flüssig: ein Öl. Stearinsäure mit 18
          Kohlenstoffen und ohne Doppelbindung schmilzt bei 69&nbsp;°C. Ölsäure, dieselbe Kette mit
          einer cis-Doppelbindung, schmilzt bei etwa 13&nbsp;°C.
        </p>
        <MolRow>
          <Mol smiles="CCCCCCCCCCCCCCCCCC(O)=O" bond={20} label="Stearinsäure: eine gerade Kette aus 18 Kohlenstoffen" caption="Stearinsäure, 18:0" />
          <Mol smiles="CCCCCCCC/C=C\CCCCCCCC(O)=O" bond={20} label="Ölsäure: 18 Kohlenstoffe mit einer cis-Doppelbindung in der Mitte, die die Kette knickt" caption="Ölsäure, 18:1 cis" />
        </MolRow>
        <p>
          Lagert man Wasserstoff an die Doppelbindungen an, die Addition aus Lektion&nbsp;3.2, wird
          aus einem Öl ein festes Fett. So wurde ein Jahrhundert lang Margarine aus Pflanzenölen
          hergestellt. Bricht man den Vorgang auf halbem Weg ab, wechseln einige der verbliebenen
          Doppelbindungen von cis zu <em>trans</em>. Eine trans-Kette ist fast gerade, und solche{" "}
          <strong>trans-Fette</strong> verhalten sich in der Pfanne wie gesättigte Fette, erhöhen im
          Körper aber das Risiko für Herzkrankheiten. Viele Länder begrenzen sie inzwischen
          gesetzlich.
        </p>
        <div className="callout note">
          <span className="co-title">Warum Fett der bessere Energiespeicher ist</span>
          <p>
            Denk an die Oxidationsleiter. Die Kohlenstoffe eines Fetts stehen fast alle ganz unten,
            nur an Kohlenstoff und Wasserstoff gebunden. Die Kohlenstoffe eines Zuckers tragen jeder
            schon einen Sauerstoff: Sie sind teilweise oxidiert. Die Verbrennung zu CO₂ setzt aus
            einem Gramm Fett deshalb mehr als doppelt so viel Energie frei wie aus einem Gramm
            Zucker. Und Fett wird ohne Wasser gespeichert, Zucker nicht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Knicke und Schmelzpunkte",
      intro: (
        <>
          <p>
            Sechs Fettsäuren mit ihren gemessenen Schmelzpunkten. Lass zuerst die Kette bei 18
            Kohlenstoffen und ändere die Zahl der Doppelbindungen, lass dann die Kette gesättigt und
            ändere ihre Länge.
          </p>
          <ul>
            <li>Geh von drei Doppelbindungen auf keine, wie beim Härten eines Öls. Wie ändert sich die Zeichnung, wie der Schmelzpunkt?</li>
            <li>Welcher Schritt macht den größten Sprung: von 0 auf 1, von 1 auf 2 oder von 2 auf 3 Doppelbindungen?</li>
            <li>Welche der Säuren mit 18 Kohlenstoffen sind bei 20&nbsp;°C flüssig? Welche wären es noch im Kühlschrank bei 5&nbsp;°C?</li>
            <li>Um wie viel steigt in der zweiten Ansicht der Schmelzpunkt von 12 auf 18 Kohlenstoffe? Was wirkt stärker, sechs Kohlenstoffe mehr oder eine Doppelbindung?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum löst sich Glucose so gut in Wasser?",
        choices: [
          "Weil sie ein kleines Molekül ist",
          "Weil sie einen Ring enthält",
          "Weil ihre vielen OH-Gruppen Wasserstoffbrücken mit Wasser bilden",
          "Weil sie eine elektrische Ladung trägt, wie die Ionen eines Salzes wie Natriumchlorid",
        ],
        answer: 2,
        explain: "Fünf OH-Gruppen an sechs Kohlenstoffen: Das Molekül kann in jede Richtung Wasserstoffbrücken geben und annehmen.",
      },
      {
        q: "Was ist ein Fettmolekül chemisch gesehen?",
        choices: [
          "Ein Ester des Glycerins mit drei Fettsäuren",
          "Eine lange Kette aus Glucoseeinheiten",
          "Ein Kohlenwasserstoff ganz ohne Sauerstoff",
          "Ein Salz einer Fettsäure",
        ],
        answer: 0,
        explain: "Jede der drei OH-Gruppen des Glycerins ist mit einer langkettigen Carbonsäure verestert: ein Triglycerid.",
      },
      {
        q: "Warum ist Olivenöl bei Raumtemperatur flüssig, Butter aber fest?",
        choices: [
          "Olivenöl hat kürzere Moleküle",
          "Butter enthält mehr Wasser",
          "Olivenöl enthält keine Estergruppen, seine Moleküle ziehen einander also überhaupt nicht an",
          "Die cis-Doppelbindungen knicken seine Ketten, sodass sie sich nicht dicht packen können",
        ],
        answer: 3,
        explain: "Geknickte Ketten berühren einander weniger und ziehen einander weniger an. Gerade, gesättigte Ketten packen sich dicht und schmelzen höher.",
      },
      {
        q: "Stärke und Cellulose bestehen beide aus Glucose. Warum können wir nur Stärke verdauen?",
        choices: [
          "Cellulosemoleküle sind zu klein und rutschen durch die Darmwand, bevor irgendein Enzym sie überhaupt erreichen kann",
          "Die Glucoseeinheiten sind anders verknüpft, und für die Verknüpfung in der Cellulose haben wir kein Enzym",
          "Cellulose enthält Stickstoff",
          "Stärke löst sich in Fett",
        ],
        answer: 1,
        explain: "Enzyme passen zu einer ganz bestimmten Geometrie. Die Verknüpfung in der Cellulose hat eine andere Gestalt als die in der Stärke.",
      },
      {
        q: "Warum liefert ein Gramm Fett mehr Energie als ein Gramm Zucker?",
        choices: [
          "Fett enthält mehr Sauerstoff",
          "Fettmoleküle sind leichter",
          "Fett löst sich besser im Blut und erreicht die Zellen deshalb viel schneller und vollständiger als jeder Zucker",
          "Die Kohlenstoffe des Fetts sind von vornherein weniger oxidiert, auf dem Weg zum CO₂ wird also mehr frei",
        ],
        answer: 3,
        explain: "Ein Zuckerkohlenstoff hat schon eine Bindung zu Sauerstoff. Ein Fettkohlenstoff beginnt ganz unten auf der Oxidationsleiter.",
      },
    ],
    problems: [
      {
        prompt: "Glucose und Fructose (je C₆H₁₂O₆, 180,16\u00a0g/mol) verbinden sich zu Saccharose, und ein Molekül Wasser (18,02\u00a0g/mol) wird abgespalten. Wie groß ist die molare Masse der Saccharose?",
        answer: 342.3,
        unit: "g/mol",
        tolerancePct: 0.5,
        hint: "Addiere die zwei Zucker und zieh das Wasser ab.",
        explain: "180,16 + 180,16 − 18,02 = 342,30\u00a0g/mol, das ist C₁₂H₂₂O₁₁.",
      },
      {
        prompt: "Wie viele Mol H₂ braucht man, um 1\u00a0mol Linolensäure (18 Kohlenstoffe, drei C=C-Doppelbindungen) in Stearinsäure umzuwandeln?",
        answer: 3,
        unit: "mol",
        tolerancePct: 0,
        hint: "Jede Doppelbindung addiert ein Molekül H₂.",
        explain: "Drei Doppelbindungen, drei H₂.",
      },
      {
        prompt: "Ein Glycerinmolekül reagiert mit drei Fettsäuremolekülen zu einem Fettmolekül. Wie viele Wassermoleküle werden frei?",
        answer: 3,
        unit: "Moleküle",
        tolerancePct: 0,
        hint: "Ein Wasser pro Esterbindung.",
        explain: "Drei Esterbindungen entstehen, jede mit einem Wassermolekül: drei.",
      },
    ],
  },

  /* ================================================================ */
  "amino-acids-and-proteins": {
    Theory: () => (
      <>
        <h2>Ein Kohlenstoff, vier Nachbarn</h2>
        <p>
          Eine <strong>Aminosäure</strong> hat eine Aminogruppe und eine Carboxygruppe am selben
          Kohlenstoff. Dieser Kohlenstoff trägt außerdem einen Wasserstoff und eine vierte Gruppe,
          die <strong>Seitenkette</strong>, geschrieben R. Proteine sind aus zwanzig verschiedenen
          Aminosäuren aufgebaut, und sie unterscheiden sich nur in R.
        </p>
        <div className="formula">
          H₂N–CHR–COOH
          <span className="note">die allgemeine Struktur einer Aminosäure; R ist die Seitenkette</span>
        </div>
        <MolRow>
          <Mol smiles="NCC(O)=O" label="Glycin: Die Seitenkette ist ein einzelner Wasserstoff" caption="Glycin: R = H" />
          <Mol smiles="CC(N)C(O)=O" label="Alanin: Die Seitenkette ist eine Methylgruppe" caption="Alanin: R = CH₃" />
          <Mol smiles="OCC(N)C(O)=O" label="Serin: Die Seitenkette trägt eine OH-Gruppe" caption="Serin: R = CH₂OH" />
          <Mol smiles="NC(CC1=CC=CC=C1)C(O)=O" label="Phenylalanin: Die Seitenkette trägt einen Benzolring" caption="Phenylalanin: R = CH₂–C₆H₅" />
        </MolRow>
        <p>
          Die Seitenketten kannst du mit dem Wissen aus Einheit&nbsp;2 lesen. Eine
          Kohlenwasserstoff-Seitenkette wie bei Alanin, Valin oder Phenylalanin ist hydrophob. Ein
          OH wie im Serin bildet Wasserstoffbrücken. Manche Seitenketten tragen eine zweite
          Säuregruppe und sind in der Zelle negativ geladen, andere ein zweites Amin und sind
          positiv geladen. Cystein hat eine SH-Gruppe, die sich mit einem zweiten Cystein verbinden
          kann.
        </p>
        <p>
          Zwei weitere Dinge folgen aus früheren Lektionen. Ein Amin ist eine Base und eine
          Carbonsäure eine Säure, in Wasser gibt die Säuregruppe ihr H⁺ also an die Aminogruppe
          desselben Moleküls ab. Die Aminosäure trägt dann zugleich eine positive und eine negative
          Ladung. Deshalb sind Aminosäuren Feststoffe, die sich in Wasser lösen und erst bei hohen
          Temperaturen schmelzen, wie Salze. Und der zentrale Kohlenstoff hat vier verschiedene
          Nachbarn, außer im Glycin: Aminosäuren sind chiral. Proteine enthalten nur die L-Form.
        </p>

        <h2>Die Peptidbindung</h2>
        <p>
          Die Säuregruppe der einen Aminosäure und die Aminogruppe der nächsten verbinden sich zu
          einem Amid, und Wasser wird abgespalten. In diesem Zusammenhang heißt die Amidbindung{" "}
          <strong>Peptidbindung</strong>. Das Produkt hat immer noch ein freies Amin am einen und
          eine freie Säure am anderen Ende, die Kette kann also genauso weiterwachsen: ein
          Polykondensat wie Nylon, aber mit zwanzig verschiedenen Monomeren in festgelegter
          Reihenfolge.
        </p>
        <p>
          Aus Lektion&nbsp;2.3 kennst du den Charakter dieser Bindung. Sie ist eben, sie dreht sich
          nicht, sie ist nicht basisch, sie ist haltbar, und ihr N–H gibt Wasserstoffbrücken, ihr C=O nimmt
          sie an. All das zählt für das, was jetzt kommt.
        </p>

        <h2>Von der Kette zur Gestalt</h2>
        <ul>
          <li>
            <strong>Sequenz.</strong> Die Reihenfolge der Aminosäuren wird vom Ende mit dem freien
            Amin zum Ende mit der freien Säure geschrieben. Sie ist in den Genen festgelegt. Insulin
            hat 51 Aminosäuren, ein typisches Protein einige hundert.
          </li>
          <li>
            <strong>Helix und Faltblatt.</strong> Das N–H einer Peptidbindung bildet eine
            Wasserstoffbrücke zum C=O einer anderen weiter hinten. Regelmäßig wiederholt, wickelt
            das die Kette zu einer Spirale, der α-Helix, oder legt Abschnitte von ihr nebeneinander
            zu einem β-Faltblatt.
          </li>
          <li>
            <strong>Faltung.</strong> In Wasser sammeln sich die hydrophoben Seitenketten im
            Inneren, weg vom Wasser, und die polaren und geladenen bleiben außen.
            Wasserstoffbrücken, Anziehungen zwischen entgegengesetzten Ladungen und S–S-Brücken
            zwischen Cysteinen halten die Faltung fest. Die Sequenz allein bestimmt die Gestalt.
          </li>
        </ul>
        <p>
          Die Gestalt ist die Funktion. Ein Enzym arbeitet, weil seine Faltung eine Tasche schafft,
          in die genau ein Molekül passt. Ein Faserprotein wie das Keratin der Haare arbeitet, weil
          sich seine Ketten wie ein Seil umeinanderwinden.
        </p>
        <p>
          Die Kräfte, die die Faltung halten, sind jede für sich schwach. Hitze oder Säure können
          sie lösen, ohne eine einzige Peptidbindung anzutasten. Die Kette entfaltet sich,
          verknäuelt sich mit ihren Nachbarn, und das Protein hat seine Funktion verloren: Es ist{" "}
          <strong>denaturiert</strong>. Das geschieht, wenn Eiklar in der Pfanne fest wird oder
          Milch mit Zitronensaft gerinnt.
        </p>
        <div className="callout note">
          <span className="co-title">Wie viele Proteine sind möglich?</span>
          <p>
            Mit zwanzig Möglichkeiten an jeder Stelle lässt sich eine Kette aus n Aminosäuren auf
            20ⁿ Arten bauen. Für ein kleines Protein aus 100 Aminosäuren sind das etwa 10¹³⁰, weit
            mehr, als es Atome im sichtbaren Universum gibt. Das Leben nutzt einen verschwindenden
            Bruchteil der möglichen Sequenzen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Peptidbaukasten",
      intro: (
        <>
          <p>
            Reih bis zu fünf Aminosäuren aneinander. Das Labor bildet die Peptidbindungen, markiert
            sie und zählt das Wasser mit, das dabei frei wird.
          </p>
          <ul>
            <li>Bau Gly–Ala und kehr es dann zu Ala–Gly um. Gleiche Formel? Gleiches Molekül? Welches Ende trägt das freie NH₂?</li>
            <li>Wie viele Peptidbindungen und wie viele Wassermoleküle gibt es bei 2, 3, 4 und 5 Aminosäuren?</li>
            <li>Bau eine Kette mit Serin und Phenylalanin. Welche Seitenkette wendet sich lieber dem Wasser zu, welche versteckt sich lieber davor?</li>
            <li>Beobachte die letzte Anzeige. Wie schnell wächst die Zahl der möglichen Ketten mit der Länge?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was haben die zwanzig Aminosäuren der Proteine gemeinsam?",
        choices: [
          "Dieselbe Seitenkette",
          "Eine Aminogruppe und eine Carboxygruppe am selben Kohlenstoff",
          "Einen Benzolring",
          "Zwei Säuregruppen",
        ],
        answer: 1,
        explain: "Das Rückgrat ist bei allen gleich. Nur die Seitenkette R ist verschieden.",
      },
      {
        q: "Was für eine Bindung ist eine Peptidbindung?",
        choices: ["Eine Esterbindung", "Eine Etherbindung", "Eine Wasserstoffbrücke", "Eine Amidbindung"],
        answer: 3,
        explain: "Die Säuregruppe der einen Aminosäure und die Aminogruppe der nächsten sind unter Wasserabspaltung verknüpft: ein Amid.",
      },
      {
        q: "Was hält eine α-Helix in ihrer Gestalt?",
        choices: [
          "Wasserstoffbrücken zwischen den N–H- und C=O-Gruppen des Rückgrats",
          "Doppelbindungen zwischen den Aminosäuren",
          "Esterbindungen zwischen den Seitenketten",
          "Das Gewicht der Kette",
        ],
        answer: 0,
        explain: "Jedes N–H zeigt auf ein C=O einige Aminosäuren weiter in der Kette. Viele schwache Bindungen zusammen halten die Spirale.",
      },
      {
        q: "Wo landen die hydrophoben Seitenketten eines in Wasser gelösten Proteins überwiegend?",
        choices: [
          "Außen, dem Wasser zugewandt",
          "An den zwei Enden der Kette, so weit voneinander entfernt wie möglich",
          "Im Inneren der Faltung, weg vom Wasser",
          "Sie werden abgespalten",
        ],
        answer: 2,
        explain: "Kohlenwasserstoff-Seitenketten können mit Wasser keine Wasserstoffbrücken bilden. Innen zusammengelagert stören sie das Wasser am wenigsten.",
      },
      {
        q: "Was geschieht, wenn ein Protein durch Hitze denaturiert wird?",
        choices: [
          "Seine Faltung geht verloren, die Reihenfolge der Aminosäuren bleibt gleich",
          "Alle seine Peptidbindungen werden gebrochen, und die freien Aminosäuren treiben auseinander",
          "Seine Aminosäuren werden zu Zuckern",
          "Es bekommt eine andere Sequenz",
        ],
        answer: 0,
        explain: "Hitze löst die schwachen Kräfte, die die Gestalt halten. Die kovalenten Peptidbindungen überstehen das, aber ohne seine Gestalt arbeitet das Protein nicht mehr.",
      },
    ],
  },

  /* ================================================================ */
  "medicines-and-design": {
    Theory: () => (
      <>
        <div className="callout warn">
          <span className="co-title">Was diese Lektion ist und was nicht</span>
          <p>
            Diese Lektion erklärt, wie Arzneistoffe auf der Ebene der Moleküle wirken. Sie ist keine
            medizinische Beratung. Sie sagt nichts darüber, welches Mittel man nimmt, wie viel oder
            wann. Diese Fragen gehören zu Ärztin, Arzt oder Apotheke und in den Beipackzettel. Nimm
            nie ein Arzneimittel ein, setz nie eines ab und ändere nie etwas daran, weil du hier
            etwas gelesen hast.
          </p>
        </div>

        <h2>Kleines Molekül, großes Ziel</h2>
        <p>
          Die meisten Arzneistoffe sind organische Moleküle bescheidener Größe, ein paar Dutzend
          Atome. Sie wirken, indem sie an ein viel größeres Molekül im Körper binden, fast immer ein
          Protein: ein Enzym, dessen Arbeit gebremst werden soll, oder einen Rezeptor, der ein
          Signal weitergibt. Das Protein hat eine Tasche, und der Arzneistoff passt hinein. Sitzt er
          dort, versperrt er die Tasche für das Molekül, das eigentlich hineingehört, oder er ahmt
          dieses Molekül nach.
        </p>
        <p>
          Was einen Arzneistoff in seiner Tasche hält, sind die Kräfte, die du kennst:
          Wasserstoffbrücken zwischen OH-, NH- und C=O-Gruppen, die Anziehung zwischen einer
          geladenen Gruppe und ihrer Gegenladung und hydrophobe Teile, die an hydrophoben
          Seitenketten anliegen. Jede ist schwach. Eine gute Passung braucht mehrere davon zugleich,
          an genau den richtigen Stellen. Ein Molekül, das nur zwei von drei Kontakten schafft,
          fällt wieder heraus.
        </p>

        <h2>Drei Moleküle aus dem Arzneischrank</h2>
        <MolRow>
          <Mol smiles="CC(=O)OC1=CC=CC=C1C(O)=O" label="Acetylsalicylsäure: ein Benzolring mit einer Carboxygruppe und daneben einer Estergruppe" caption="Acetylsalicylsäure (Aspirin)" />
          <Mol smiles="CC(=O)NC1=CC=C(O)C=C1" label="Paracetamol: ein Benzolring mit einer OH-Gruppe und gegenüber einer Amidgruppe" caption="Paracetamol" />
          <Mol smiles="CC(C)CC1=CC=C(C=C1)C(C)C(O)=O" label="Ibuprofen: ein Benzolring mit einer verzweigten Kohlenwasserstoffgruppe auf der einen Seite und einem Kohlenstoff mit Methyl- und Carboxygruppe auf der anderen" caption="Ibuprofen" />
        </MolRow>
        <p>
          Lies sie so, wie man es in der Chemie tut. Acetylsalicylsäure: ein Benzolring, eine Carbonsäure, ein
          Ester. Paracetamol: ein Benzolring, ein OH am Ring, ein Amid. Ibuprofen: ein Benzolring,
          eine Carbonsäure, ein Kohlenwasserstoffschwanz und ein Stereozentrum. Flache Ringe als
          starrer Rahmen, ein paar polare Gruppen für Wasserstoffbrücken und etwas Kohlenwasserstoff
          für die öligen Teile einer Tasche: Dieses Muster findest du in sehr vielen Arzneistoffen.
        </p>

        <h2>Eine Gruppe macht einen Unterschied</h2>
        <p>
          Auszüge aus Weidenrinde wurden jahrhundertelang gegen Fieber und Schmerzen verwendet. Der
          Wirkstoff darin wird im Körper zu Salicylsäure umgewandelt, und Salicylsäure selbst wurde
          im neunzehnten Jahrhundert als Arznei eingesetzt, greift aber den Magen an.
        </p>
        <MolRow>
          <Mol smiles="OC(=O)C1=CC=CC=C1O" label="Salicylsäure: ein Benzolring mit einer Carboxygruppe und einer OH-Gruppe nebeneinander" caption="Salicylsäure" />
          <Mol smiles="CC(=O)OC1=CC=CC=C1C(O)=O" label="Acetylsalicylsäure: dasselbe Molekül, die OH-Gruppe ist zu einem Ester geworden" caption="Acetylsalicylsäure" />
        </MolRow>
        <p>
          Vergleiche die zwei Strukturen. Sie unterscheiden sich in einer Gruppe: Wo Salicylsäure
          ein OH am Ring hat, hat Acetylsalicylsäure einen Ester. Die Verbindung mit dem Ester, ab
          1899 unter dem Namen Aspirin verkauft, erwies sich als verträglicher. Viel später wurde
          klar, wie sie wirkt. Das Molekül gelangt in die Tasche eines Enzyms, das Signalstoffe für
          Schmerz und Entzündung herstellt, und übergibt dem Enzym ein kleines Stück seiner
          Estergruppe, den CH₃–CO-Teil. Das versperrt die Tasche dauerhaft. Die Änderung einer einzigen funktionellen Gruppe hatte
          geändert, wie das Molekül wirkt.
        </p>
        <p>
          Das ist die tägliche Arbeit der medizinischen Chemie. Geh von einem Molekül aus, das eine
          gewisse Wirkung zeigt, ändere jeweils eine Gruppe und prüf jede Variante: Bindet sie
          besser, löst sie sich, bleibt sie lange genug im Körper, lässt sie andere Proteine in
          Ruhe?
        </p>

        <h2>Die Händigkeit zählt</h2>
        <p>
          Proteine sind chiral, also sind ihre Taschen chiral. Zwei Enantiomere eines Arzneistoffs
          sind für den Körper zwei verschiedene Stoffe. Ibuprofen hat ein Stereozentrum, und nur
          eine seiner zwei Formen passt gut zum Zielenzym. Beim Thalidomid (Lektion&nbsp;4.1) waren
          die Folgen katastrophal. Heute müssen die zwei Enantiomere jedes neuen chiralen
          Arzneistoffs getrennt untersucht werden.
        </p>

        <h2>Ans Ziel kommen</h2>
        <p>
          Ein Molekül, das perfekt in seine Tasche passt, ist noch kein Arzneimittel. Es muss die
          Tasche erreichen. Geschluckt, muss es sich im wässrigen Darminhalt lösen, durch die
          fettigen Membranen der Zellen treten und im Blut reisen. Zu viele polare Gruppen, und es
          kommt nie durch eine Membran. Zu wenige, und es löst sich nie. Die medizinische Chemie
          wägt OH- und NH-Gruppen sorgfältig gegen Kohlenwasserstoffteile ab und macht aus einem
          Amin oft sein Salz, damit es sich besser löst (Lektion&nbsp;2.3). Die Leber verändert
          körperfremde Moleküle dann, oft durch die Oxidationen aus Lektion&nbsp;3.3, damit sie
          ausgeschieden werden können.
        </p>
        <p>
          Und es muss sicher sein. Jeder Arzneistoff bindet schwach auch an Proteine, für die er
          nicht gedacht war, und daher kommen Nebenwirkungen. Das herauszufinden braucht viele Jahre
          der Prüfung, erst im Labor und dann in sorgfältig überwachten Studien mit Freiwilligen und
          Kranken. Von den Tausenden Molekülen, die in einem Projekt hergestellt werden, wird meist
          höchstens eines zum Arzneimittel.
        </p>
      </>
    ),
    lab: {
      title: "Dreipunkt-Passung",
      intro: (
        <>
          <p>
            Das Schema einer Bindungstasche mit drei Kontaktstellen und vier Moleküle zum
            Ausprobieren. Dreh jedes Molekül in der Tasche und zähl die Kontakte, die halten.
          </p>
          <ul>
            <li>Molekül A passt. In welcher Lage, und wie viele Kontakte halten in den zwei anderen Lagen?</li>
            <li>Molekül B ist das Spiegelbild von A, mit denselben drei Gruppen. Bringst du alle drei Kontakte zugleich zum Halten? Was ist das Beste, was geht?</li>
            <li>Den Molekülen C und D fehlt je eine Gruppe. Welcher Kontakt geht jeweils verloren?</li>
            <li>Warum erklärt das, dass die zwei Enantiomere eines Arzneistoffs verschieden wirken können?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie wirken die meisten Arzneistoffe im Körper?",
        choices: [
          "Sie binden an ein bestimmtes Protein und verändern, was es tut",
          "Sie reagieren mit jedem Molekül, das ihnen begegnet",
          "Sie versorgen den Körper mit Energie",
          "Sie verändern die DNA aller Zellen",
        ],
        answer: 0,
        explain: "Ein Arzneistoff passt in die Tasche eines Enzyms oder Rezeptors und versperrt sie oder ahmt das Molekül nach, das dort sonst bindet.",
      },
      {
        q: "Welche Kräfte halten einen Arzneistoff meist in der Tasche seines Zielproteins?",
        choices: [
          "Nur feste kovalente Bindungen, weshalb ein Arzneistoff sein Ziel nie wieder verlässt",
          "Die Schwerkraft",
          "Mehrere schwache Anziehungen zugleich, etwa Wasserstoffbrücken",
          "Magnetische Kräfte",
        ],
        answer: 2,
        explain: "Jeder Kontakt ist schwach, also müssen mehrere gleichzeitig passen. Deshalb kommt es so sehr auf die genaue Gestalt an.",
      },
      {
        q: "Salicylsäure und Acetylsalicylsäure unterscheiden sich in einer funktionellen Gruppe. In welcher?",
        choices: [
          "In einer von beiden fehlt die Carboxygruppe",
          "Eine OH-Gruppe am Ring der einen ist in der anderen eine Estergruppe",
          "Eine hat einen Benzolring, die andere nicht",
          "Eine enthält Stickstoff",
        ],
        answer: 1,
        explain: "Beide haben den Ring und die Carbonsäure. Wo Salicylsäure ein OH trägt, trägt Acetylsalicylsäure einen Ester.",
      },
      {
        q: "Warum können zwei Enantiomere eines Arzneistoffs im Körper verschieden wirken?",
        choices: [
          "Sie haben verschiedene molare Massen",
          "Sie lösen sich verschieden gut in Wasser, sodass nur eines von ihnen je ins Blut gelangt",
          "Eines von ihnen ist nicht organisch",
          "Die Taschen der Proteine sind chiral und passen zu den zwei Formen verschieden gut",
        ],
        answer: 3,
        explain: "Proteine sind aus einhändigen Aminosäuren gebaut. Eine chirale Tasche unterscheidet links von rechts, wie ein Handschuh.",
      },
      {
        q: "Warum darf ein Arzneistoff, der geschluckt wird, weder zu polar noch zu hydrophob sein?",
        choices: [
          "Weil polare Moleküle immer giftig sind und hydrophobe immer unverändert durch den Körper wandern",
          "Weil er sich in Wasser lösen und auch durch die fettigen Membranen der Zellen treten muss",
          "Weil hydrophobe Moleküle nach nichts schmecken",
          "Weil der Magen nur Salze aufnimmt",
        ],
        answer: 1,
        explain: "Zu polar, und er kommt durch keine Membran. Zu hydrophob, und er löst sich weder im Darm noch im Blut.",
      },
    ],
  },

  /* ================================================================ */
  "project-molecule-portrait": {
    Theory: () => (
      <>
        <h2>Die Aufgabe</h2>
        <p>
          Jedes Etikett in deiner Küche und deinem Bad ist eine Liste organischer Moleküle:
          Citronensäure, Vanillin, Glycerin, Menthol, Coffein, Milchsäure, Ascorbinsäure, Sorbit,
          Limonen. Wähle eines und schreib sein Porträt auf eine einzige Seite. Ein Porträt ist kein
          abgeschriebener Lexikoneintrag. Es ist deine eigene Lesart der Struktur, mit Vorhersagen,
          die du dann prüfst.
        </p>
        <div className="callout warn">
          <span className="co-title">Sicherheit</span>
          <p>
            Dieses Projekt braucht Etiketten, Papier und eine verlässliche Quelle, sonst nichts. Du
            liest Etiketten. Du öffnest, beriechst, probierst und mischst dafür keine Produkte.
            Wähle ein Molekül aus einem Lebensmittel oder einem Kosmetikprodukt. Nimmst du einen
            Inhaltsstoff eines Arzneimittels, dann beschreib nur seine Struktur: Das Porträt ist
            nicht der Ort für Aussagen über die Einnahme.
          </p>
        </div>

        <h2>Schritt für Schritt</h2>
        <ol>
          <li>
            <strong>Auswählen.</strong> Lies drei Etiketten und notiere jeden Inhaltsstoff, dessen
            Name nach einer einzelnen Verbindung klingt. Wähle einen, dessen Struktur höchstens etwa
            25 Atome außer Wasserstoff hat.
          </li>
          <li>
            <strong>Die Struktur finden.</strong> Schlag sie in einer verlässlichen Quelle nach,
            etwa einem Lexikon oder einer Chemiedatenbank, und notiere die Quelle.
          </li>
          <li>
            <strong>Zeichnen.</strong> Zeichne sie von Hand als Skelettformel. Zeichne sie dann in
            der Werkbank unten oder nimm sie aus dem Regal, falls sie dort steht, und vergleiche
            Formel und molare Masse mit deiner Quelle. Weichen sie ab, such deinen Fehler.
          </li>
          <li>
            <strong>Lesen.</strong> Kreise jede funktionelle Gruppe ein und benenne sie. Zähl Ringe,
            Doppelbindungen und Kohlenstoffe mit vier verschiedenen Nachbarn.
          </li>
          <li>
            <strong>Vorhersagen</strong>, bevor du etwas nachschlägst, und jedes Mal mit einem Grund
            aus der Struktur. Löst es sich besser in Wasser oder in Öl? Ist es eine Säure, eine Base
            oder keines von beiden? Fest, flüssig oder gasförmig bei Raumtemperatur? Kann es als
            Spiegelbilder vorkommen?
          </li>
          <li>
            <strong>Prüfen.</strong> Schlag Schmelzpunkt, Siedepunkt und Löslichkeit nach. Wo lagst
            du richtig? Wo nicht, und was an der Struktur hast du übersehen?
          </li>
          <li>
            <strong>Seine Aufgabe erklären.</strong> Warum ist dieses Molekül im Produkt: als Säure,
            Aroma, Lösungsmittel, Konservierungsstoff, Feuchthaltemittel? Welche funktionelle Gruppe
            erledigt diese Aufgabe?
          </li>
          <li>
            <strong>Seine Herkunft verfolgen.</strong> Wird es aus Pflanzen gewonnen, von
            Mikroorganismen hergestellt oder aus Erdöl gemacht? Beachte: Das Molekül ist dasselbe,
            woher es auch stammt. „Natürlich“ und „synthetisch“ beschreiben, woher ein Molekül
            kommt, nicht was es ist.
          </li>
        </ol>

        <h2>Was ein gutes Porträt enthält</h2>
        <ul>
          <li>den Namen, die Formel, die molare Masse und eine saubere Skelettformel mit markierten Gruppen,</li>
          <li>mindestens drei Vorhersagen mit Begründung, jede neben dem Messwert,</li>
          <li>einen Absatz dazu, was das Molekül im Produkt tut und welche Gruppe dafür verantwortlich ist,</li>
          <li>einen Satz dazu, woher es stammt,</li>
          <li>deine Quellen.</li>
        </ul>
        <p>
          Stellt sich eine Vorhersage als falsch heraus, lass sie stehen und erkläre sie. Ein
          Porträt mit einem ehrlichen Fehlgriff und einer guten Erklärung ist mehr wert als eines,
          in dem von Anfang an alles stimmte.
        </p>
      </>
    ),
    lab: {
      title: "Porträtwerkbank",
      intro: (
        <>
          <p>
            Nimm ein Molekül aus dem Regal oder zeichne dein eigenes. Die Werkbank meldet alles, was
            aus der Struktur folgt: Formel, molare Masse, funktionelle Gruppen, Ringe, Stereozentren
            und den Massenanteil jedes Elements.
          </p>
          <ul>
            <li>Prüf damit deine Handzeichnung: Stimmen Formel und molare Masse mit deiner Quelle überein?</li>
            <li>Vergleiche die Gruppen, die die Werkbank findet, mit denen, die du eingekreist hast. Hast du eine übersehen?</li>
            <li>Über Eigenschaften sagt die Werkbank nichts. Diese Vorhersagen sind deine.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "mp-safety", text: "Den Sicherheitshinweis gelesen: Etiketten werden gelesen, nichts wird geöffnet, berochen, probiert oder gemischt." },
      { id: "mp-choose", text: "Drei Etiketten gelesen und ein Molekül mit höchstens etwa 25 Atomen außer Wasserstoff gewählt." },
      { id: "mp-source", text: "Seine Struktur in einer verlässlichen Quelle gefunden und die Quelle notiert." },
      { id: "mp-draw", text: "Die Skelettformel von Hand gezeichnet und Formel und molare Masse in der Werkbank geprüft." },
      { id: "mp-groups", text: "Jede funktionelle Gruppe eingekreist und benannt und Ringe, Doppelbindungen und Stereozentren gezählt." },
      { id: "mp-predict", text: "Mindestens drei Vorhersagen mit Begründung aufgeschrieben, bevor eine Eigenschaft nachgeschlagen wurde." },
      { id: "mp-check", text: "Die Messwerte nachgeschlagen und jede Vorhersage erklärt, die danebenlag." },
      { id: "mp-job", text: "Erklärt, was das Molekül im Produkt tut, welche Gruppe dafür verantwortlich ist und woher es stammt." },
      { id: "mp-page", text: "Alles mit den Quellen auf eine Seite gebracht." },
    ],
  },
};

import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  polymers: {
    Theory: () => (
      <>
        <h2>Viele Teile</h2>
        <p>
          Ein <strong>Polymer</strong> (griechisch für „viele Teile“) ist ein sehr großes Molekül
          aus kleinen, sich wiederholenden Einheiten, die durch kovalente Bindungen verknüpft sind.
          Die kleinen Moleküle, aus denen es entsteht, sind die <strong>Monomere</strong>. Eine
          Polyethylenkette in einer Tragetasche enthält Tausende Kohlenstoffatome in einer Reihe.
          Ausgestreckt und auf die Dicke von Spaghetti vergrößert, wäre sie viele Meter lang.
        </p>
        <p>
          Dass es solche Riesenmoleküle überhaupt gibt, war lange umstritten. Die meisten Chemiker
          hielten Kautschuk und Cellulose für lose Zusammenlagerungen kleiner Moleküle. Hermann
          Staudinger vertrat ab 1920, dass es echte Ketten sind, zusammengehalten von gewöhnlichen
          Bindungen, und erhielt dafür 1953 den Nobelpreis.
        </p>

        <h2>Polymerisate: die Doppelbindung öffnen</h2>
        <p>
          In Lektion&nbsp;3.2 lagerte ein Alken ein kleines Molekül an seine Doppelbindung an. Ein
          Alken kann sich auch an ein anderes Alken anlagern. Die Doppelbindung öffnet sich, und
          jeder ihrer zwei Kohlenstoffe hält sich mit der frei gewordenen Bindung an einem Nachbarn
          fest. Der Nachbar tut dasselbe, und so weiter:
        </p>
        <div className="formula">
          n CH₂=CH₂ → –(CH₂–CH₂)ₙ–
          <span className="note">n Ethenmoleküle werden zu einer Polyethylenkette; in der Klammer steht die Wiederholeinheit</span>
        </div>
        <p>
          Nichts wird abgespalten. Das Polymer hat genau die Zusammensetzung des Monomers, und die
          Zahl n, der <strong>Polymerisationsgrad</strong>, liegt typischerweise in den Tausenden.
          Diese Art des Kettenwachstums heißt <strong>Polymerisation</strong> (genauer:
          Additionspolymerisation). Was an der Doppelbindung hängt, bestimmt den Werkstoff:
        </p>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr><th>Monomer</th><th>Polymer</th><th>Bekannt als</th></tr>
            </thead>
            <tbody>
              <tr><td>Ethen</td><td>Polyethylen, PE</td><td>Beutel, Folien, Flaschen</td></tr>
              <tr><td>Propen</td><td>Polypropylen, PP</td><td>Becher, Deckel, Seile</td></tr>
              <tr><td>Chlorethen</td><td>Polyvinylchlorid, PVC</td><td>Rohre, Fensterrahmen</td></tr>
              <tr><td>Styrol</td><td>Polystyrol, PS</td><td>Becher, Schaumverpackung</td></tr>
              <tr><td>Tetrafluorethen</td><td>PTFE</td><td>Antihaftbeschichtung</td></tr>
            </tbody>
          </table>
        </div>
        <MolRow>
          <Mol smiles="CC=C" label="Propen, das Monomer des Polypropylens" caption="Propen" />
          <Mol smiles="CC(C)CC(C)CC(C)CC(C)C" label="Ein kurzes Stück einer Polypropylenkette: an jedem zweiten Kohlenstoff eine Methylgruppe" caption="ein Stück Polypropylen" />
        </MolRow>

        <h2>Polykondensate: Wasser abspalten</h2>
        <p>
          Der zweite Weg nutzt die Reaktionen aus Lektion&nbsp;3.3. Eine Säure und ein Alkohol
          ergeben einen Ester und Wasser. Hat das eine Monomer an <em>beiden</em> Enden eine
          Säuregruppe und das andere an beiden Enden eine OH-Gruppe, dann hat das Produkt immer noch
          zwei reaktionsfähige Enden, und das Verknüpfen geht immer weiter. Das Ergebnis ist ein{" "}
          <strong>Polyester</strong>. Der bekannteste ist PET, das Material von Getränkeflaschen und
          Polyesterfasern.
        </p>
        <p>
          Mit einem Diamin anstelle des Diols entstehen Amidbindungen, und das Ergebnis ist ein{" "}
          <strong>Polyamid</strong>. Nylon, 1935 von Wallace Carothers bei DuPont entwickelt, war
          die erste Kunstfaser, die sich am Markt durchsetzte. Auch Proteine sind Polyamide, wie
          Lektion&nbsp;6.2 zeigen wird.
        </p>
        <p>
          Dieser Weg heißt Polykondensation. Der Unterschied zu den Polymerisaten wird später wichtig: Ein Polykondensat hat Ester-
          oder Amidbindungen in seiner Hauptkette, und die lassen sich mit Wasser wieder spalten.
          Ein Polymerisat hat eine Hauptkette aus nichts als C–C-Bindungen.
        </p>

        <h2>Warum sich Polymere so verhalten</h2>
        <ul>
          <li>
            <strong>Kettenlänge.</strong> Die Anziehung zwischen zwei Kohlenwasserstoffketten ist
            pro Atom schwach, aber sie summiert sich über Tausende Atome. Lange Ketten verknäueln
            sich außerdem. Kerzenwachs (rund 25 Kohlenstoffe) bröckelt. Polyethylen (Tausende) ist
            zäh.
          </li>
          <li>
            <strong>Verzweigungen.</strong> Gerade Ketten packen sich dicht in geordnete,
            kristallähnliche Bereiche. Verzweigte können das nicht. Das ist der ganze Unterschied
            zwischen steifem HDPE (Dichte etwa 0,96&nbsp;g/cm³) und weichem LDPE (etwa
            0,92&nbsp;g/cm³), die chemisch derselbe Stoff sind.
          </li>
          <li>
            <strong>Kräfte zwischen den Ketten.</strong> Die Amidgruppen des Nylons bilden
            Wasserstoffbrücken von Kette zu Kette. Das macht Nylonfasern viel fester als gleich
            dickes Polyethylen.
          </li>
          <li>
            <strong>Vernetzung.</strong> Sind die Ketten durch kovalente Bindungen aneinander
            gebunden, kann der Werkstoff nicht mehr schmelzen.
          </li>
        </ul>
        <div className="callout note">
          <span className="co-title">Drei Familien von Kunststoffen</span>
          <p>
            <strong>Thermoplaste</strong> bestehen aus einzelnen Ketten. Sie erweichen beim Erwärmen
            und lassen sich immer wieder formen. <strong>Duroplaste</strong> sind zu einem starren
            Netz vernetzt. Sie verkohlen, statt zu schmelzen. <strong>Elastomere</strong> haben nur
            wenige Vernetzungen zwischen verknäuelten Ketten. Sie lassen sich dehnen und federn
            zurück, wie das Gummi eines Reifens.
          </p>
        </div>
        <p>
          Die Natur hatte Polymere lange vor der Chemie. Cellulose und Stärke sind Ketten aus
          Glucose, Proteine sind Ketten aus Aminosäuren, und DNA ist eine Kette aus Nukleotiden.
          Naturkautschuk ist ein Kohlenwasserstoffpolymer aus dem Saft eines Baums.
        </p>
      </>
    ),
    lab: {
      title: "Kettenbauer",
      intro: (
        <>
          <p>
            Wähle ein Monomer und füg Einheit für Einheit hinzu. Das Labor öffnet die
            Doppelbindungen und verknüpft die Stücke. Wechsle dann zur Kondensation und bau aus zwei
            Arten von Monomeren einen Polyester oder ein Polyamid und zähl dabei das Wasser.
          </p>
          <ul>
            <li>Lass Polyethylen auf acht Einheiten wachsen. Wie ändert sich die Formel der Kette mit jeder Einheit? Wo sind die Doppelbindungen geblieben?</li>
            <li>Vergleiche Polypropylen und PVC. Was sitzt an jedem zweiten Kohlenstoff der Kette?</li>
            <li>Wechsle zur Kondensation und bau PET. Wie viele Wassermoleküle werden bei einem Paar, zwei Paaren, drei Paaren frei?</li>
            <li>Sieh dir die zwei Enden einer Kondensationskette an. Warum kann sie weiterwachsen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was geschieht mit den Monomeren bei einer Additionspolymerisation?",
        choices: [
          "Ihre Doppelbindungen öffnen sich, und die Moleküle verbinden sich, ohne dass etwas abgespalten wird",
          "Jedes Monomer verliert ein Molekül Wasser, und die übrig bleibenden Bruchstücke verbinden sich dann zur Kette",
          "Sie werden von der Luft oxidiert",
          "Sie lösen sich ineinander",
        ],
        answer: 0,
        explain: "Jede Doppelbindung wird zur Einfachbindung, und die frei gewordenen Bindungen verknüpfen die Einheiten. Das Polymer enthält jedes Atom der Monomere.",
      },
      {
        q: "Was muss ein Monomer haben, um ein Polykondensat zu bilden?",
        choices: [
          "Eine C=C-Doppelbindung",
          "Einen Benzolring",
          "Eine reaktionsfähige Gruppe an beiden Enden",
          "Mindestens zehn Kohlenstoffatome",
        ],
        answer: 2,
        explain: "Mit einer Gruppe an jedem Ende hat das Produkt jedes Verknüpfungsschritts wieder zwei reaktionsfähige Enden, die Kette kann also weiterwachsen.",
      },
      {
        q: "HDPE ist steifer und dichter als LDPE, obwohl beide Polyethylen sind. Warum?",
        choices: [
          "HDPE enthält Chlor",
          "Die Ketten des HDPE haben kaum Verzweigungen und packen sich dicht zusammen",
          "HDPE hat viel kürzere Ketten, und kurze Ketten lassen weniger leeren Raum zwischen sich",
          "LDPE ist vernetzt",
        ],
        answer: 1,
        explain: "Unverzweigte Ketten liegen in geordneten Bereichen nebeneinander. Verzweigungen halten die Ketten des LDPE auf Abstand.",
      },
      {
        q: "Warum schmilzt ein Duroplast beim Erhitzen nicht?",
        choices: [
          "Seine Ketten sind zu kurz",
          "Er enthält keinen Kohlenstoff",
          "Er wird nur von Wasserstoffbrücken zusammengehalten, und die lösen sich nie wieder, wenn sie einmal da sind",
          "Seine Ketten sind durch kovalente Bindungen zu einem Netz verknüpft",
        ],
        answer: 3,
        explain: "Zum Schmelzen müssten die Ketten aneinander vorbeigleiten. Vernetzungen verhindern das, also bleibt der Werkstoff starr, bis er sich zersetzt.",
      },
      {
        q: "Welche Bindung hält die Einheiten des Nylons zusammen?",
        choices: ["Eine Esterbindung", "Eine C=C-Doppelbindung", "Eine Amidbindung", "Eine Etherbindung"],
        answer: 2,
        explain: "Nylon ist ein Polyamid: Säuregruppen und Aminogruppen haben sich unter Wasserabspaltung verbunden. Dieselbe Bindung hält Proteine zusammen.",
      },
    ],
    problems: [
      {
        prompt: "Eine Polyethylenkette besteht aus 5.000 Etheneinheiten (C₂H₄, 28,05\u00a0g/mol). Wie groß ist ihre molare Masse?",
        answer: 140250,
        unit: "g/mol",
        tolerancePct: 1,
        hint: "Bei einem Polymerisat wird nichts abgespalten.",
        explain: "5.000 · 28,05\u00a0g/mol = 140.250\u00a0g/mol.",
      },
      {
        prompt: "Eine Probe Polypropylen hat eine mittlere molare Masse von 126.240\u00a0g/mol. Die Wiederholeinheit C₃H₆ hat 42,08\u00a0g/mol. Wie groß ist der Polymerisationsgrad?",
        answer: 3000,
        unit: "",
        tolerancePct: 1,
        hint: "Teile die Masse der Kette durch die Masse einer Einheit.",
        explain: "126.240 / 42,08 = 3.000 Einheiten.",
      },
      {
        prompt: "50 Moleküle einer Disäure und 50 Moleküle eines Diols verbinden sich zu einer einzigen Kette. Wie viele Wassermoleküle werden frei?",
        answer: 99,
        unit: "Moleküle",
        tolerancePct: 0,
        hint: "100 Stücke in einer Reihe: Wie viele Verbindungsstellen liegen dazwischen?",
        explain: "100 Monomere in einer Kette werden von 99 Bindungen gehalten, und jede Bindung setzt ein Wassermolekül frei.",
      },
    ],
  },

  /* ================================================================ */
  "plastics-and-the-planet": {
    Theory: () => (
      <>
        <h2>Ein Werkstoff, der nicht verrottet</h2>
        <p>
          Holz verrottet, Eisen rostet, Papier zerfällt. Kunststoffe tun nichts davon, und genau
          dafür wurden sie erfunden. Sie sind leicht, billig, wasserdicht und zerbrechen nicht. Die
          Welt stellt heute jedes Jahr mehrere hundert Millionen Tonnen davon her. Und aus demselben
          Grund sammeln sie sich an: Eine heute weggeworfene Plastikflasche ist in hundert Jahren
          noch da, vielleicht in Stücken, aber nicht verschwunden.
        </p>

        <h2>Warum nichts Polyethylen frisst</h2>
        <p>
          Dinge verrotten, weil Bakterien und Pilze sie mit Enzymen zerlegen. Enzyme brauchen etwas,
          woran sie angreifen können: eine polare Gruppe, eine Ester- oder Amidbindung, die Wasser
          spalten kann. Cellulose und Proteine sind voll von solchen Stellen. Die Hauptkette von
          Polyethylen, Polypropylen, PVC und Polystyrol ist eine Kette aus C–C-Bindungen, umhüllt
          von C–H-Bindungen, so reaktionsträge wie ein Alkan, und die Ketten sind zu lang und zu
          dicht gepackt, um in eine Zelle aufgenommen zu werden. Das Leben kennt diese Stoffe seit
          weniger als einem Jahrhundert und hat keine Werkzeuge für sie.
        </p>
        <p>
          Polykondensate sind grundsätzlich anders. PET hat in jeder Wiederholeinheit eine
          Esterbindung, und Ester lassen sich hydrolysieren. In gewöhnlicher Umgebung geht das
          äußerst langsam, aber man kann es gezielt tun, und es wurden Bakterien mit Enzymen
          gefunden, die PET angreifen.
        </p>
        <p>
          Sonnenlicht und Reibung zerbrechen Kunststoffgegenstände in immer kleinere Bruchstücke,
          ohne die Moleküle wesentlich zu verändern. Stücke unter fünf Millimetern heißen{" "}
          <strong>Mikroplastik</strong>. Man findet sie inzwischen in den Meeren, im Boden, im Regen
          und in Lebewesen.
        </p>

        <h2>Die Zahl im Dreieck</h2>
        <p>
          Verschiedene Kunststoffe mischen sich in der Schmelze nicht, so wenig wie Öl und Wasser.
          Recycling beginnt deshalb mit dem Sortieren, und der Code auf den meisten Verpackungen
          hilft dabei.
        </p>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr><th>Code</th><th>Kunststoff</th><th>Art</th><th>Dichte in g/cm³</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>PET</td><td>Polyester (Polykondensat)</td><td>etwa 1,38</td></tr>
              <tr><td>2</td><td>HDPE</td><td>Polymerisat</td><td>etwa 0,96</td></tr>
              <tr><td>3</td><td>PVC</td><td>Polymerisat</td><td>etwa 1,4</td></tr>
              <tr><td>4</td><td>LDPE</td><td>Polymerisat</td><td>etwa 0,92</td></tr>
              <tr><td>5</td><td>PP</td><td>Polymerisat</td><td>0,90 bis 0,93</td></tr>
              <tr><td>6</td><td>PS</td><td>Polymerisat</td><td>bis 1,05</td></tr>
              <tr><td>7</td><td>alle anderen</td><td>gemischt</td><td>verschieden</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Sortieranlagen nutzen die Dichten. In einem Wasserbecken schwimmen Polyethylen und
          Polypropylen, und PET, PVC und massives Polystyrol sinken. Infrarotsensoren unterscheiden
          dann die Kunststoffe innerhalb jeder Gruppe an ihren Spektren, die Methode aus
          Lektion&nbsp;4.2 im Tempo eines Förderbands.
        </p>

        <h2>Vier Dinge, die mit gebrauchtem Kunststoff geschehen können</h2>
        <ul>
          <li>
            <strong>Werkstoffliches Recycling.</strong> Sortieren, waschen, zerkleinern, schmelzen,
            neu formen. Das geht nur mit Thermoplasten, und jedes Schmelzen verkürzt einige Ketten,
            der Werkstoff wird also schlechter. Aus einer Flasche wird oft eine Faser und aus einer
            Faser eine Parkbank.
          </li>
          <li>
            <strong>Chemisches Recycling.</strong> Das Polymer in seine Monomere zerlegen und daraus
            frisches Polymer herstellen. Bei PET ist das die Hydrolyse eines Esters. Bei
            Polymerisaten gibt es keine schwache Stelle zum Schneiden, und Erhitzen liefert ein
            Gemisch, das Rohöl ähnelt.
          </li>
          <li>
            <strong>Verbrennen zur Energiegewinnung.</strong> Kunststoffe sind im Wesentlichen
            Kohlenwasserstoffe und brennen wie Brennstoff. Die Energie wird einmal genutzt, und der
            Kohlenstoff landet als Kohlenstoffdioxid in der Luft. PVC liefert außerdem
            Chlorwasserstoff, der aus dem Abgas gewaschen werden muss.
          </li>
          <li>
            <strong>Deponie oder Vermüllung.</strong> Der Kunststoff bleibt, wo man ihn hinlegt,
            oder auch nicht.
          </li>
        </ul>
        <p>
          Bisher ist nur ein kleiner Teil allen jemals hergestellten Kunststoffs recycelt worden.
          Das meiste liegt auf Deponien oder in der Umwelt.
        </p>

        <h2>Sind Biokunststoffe die Lösung?</h2>
        <p>
          Das Wort bezeichnet zwei verschiedene Dinge, die oft verwechselt werden.{" "}
          <strong>Biobasiert</strong> heißt: aus Pflanzen statt aus Erdöl hergestellt. Polyethylen
          aus Zuckerrohr ist biobasiert und genauso haltbar wie jedes andere Polyethylen.{" "}
          <strong>Biologisch abbaubar</strong> heißt, dass Mikroorganismen es zersetzen können.
          Polymilchsäure, PLA, ist ein Polyester der Milchsäure und ist beides. Sie zerfällt aber
          nur in einer industriellen Kompostieranlage bei etwa 60&nbsp;°C binnen Monaten, nicht im
          Garten oder im Meer.
        </p>
        <div className="callout note">
          <span className="co-title">Was die Chemie nahelegt</span>
          <p>
            Weniger verbrauchen und Dinge länger nutzen vermeidet das Problem an der Quelle.
            Verpackungen aus einem einzigen Kunststoff lassen sich recyceln. Verbunde aus mehreren
            Schichten nicht. Und Polymere mit Bindungen, die sich gezielt schneiden lassen, etwa
            Ester, sind leichter zu ihren Monomeren zurückzuführen als Ketten aus C–C-Bindungen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Schwimmen oder sinken",
      intro: (
        <>
          <p>
            Flocken der sechs Kunststoffe mit Code in einem Becken. Ändere die Dichte der
            Flüssigkeit und sieh, welche schwimmen. Wähle einen Kunststoff, um zu sehen, woraus er
            besteht.
          </p>
          <ul>
            <li>Welche Kunststoffe schwimmen in reinem Wasser, welche sinken?</li>
            <li>PET-Flaschen haben Deckel aus HDPE oder PP. Warum ist das für eine Recyclinganlage praktisch?</li>
            <li>Finde eine Flüssigkeitsdichte, bei der Polystyrol schwimmt, während PET und PVC noch sinken.</li>
            <li>Kann irgendeine Einstellung PET von PVC trennen? Was würde eine Sortieranlage dafür nehmen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum bauen Mikroorganismen Polyethylen kaum ab?",
        choices: [
          "Weil es für sie giftig ist und jeden Mikroorganismus tötet, der sich darauf ansiedelt",
          "Weil es Chlor enthält",
          "Weil es zu weich ist",
          "Weil seine Hauptkette aus C–C-Bindungen Enzymen nichts zum Angreifen bietet",
        ],
        answer: 3,
        explain: "Enzyme spalten polare Bindungen wie Ester und Amide. Eine lange, reaktionsträge Kohlenwasserstoffkette hat keine.",
      },
      {
        q: "Warum lässt sich PET leichter in seine Monomere zerlegen als Polypropylen?",
        choices: [
          "PET hat kürzere Ketten",
          "PET hat Esterbindungen in der Kette, und die lassen sich mit Wasser spalten",
          "PET schmilzt bei viel niedrigerer Temperatur, seine Ketten fallen also in warmem Wasser auseinander",
          "Polypropylen ist vernetzt",
        ],
        answer: 1,
        explain: "Ein Polykondensat lässt sich wieder „entkondensieren“: Die Hydrolyse der Esterbindungen liefert die Disäure und das Diol zurück.",
      },
      {
        q: "Zerkleinerter Kunststoffabfall wird in Wasser gegeben. Welche Kunststoffe schwimmen?",
        choices: [
          "Polyethylen und Polypropylen",
          "PET und PVC",
          "Nur PVC",
          "Alle",
        ],
        answer: 0,
        explain: "PE und PP haben Dichten unter 1\u00a0g/cm³. PET, PVC und massives Polystyrol sind dichter als Wasser und sinken.",
      },
      {
        q: "Was sagt „biobasiert“ über einen Kunststoff aus?",
        choices: [
          "Dass er im Garten binnen weniger Wochen verrottet, wie Laub",
          "Dass er essbar ist",
          "Dass sein Rohstoff aus Pflanzen stammt, nicht aus Erdöl",
          "Dass er keinen Kohlenstoff enthält",
        ],
        answer: 2,
        explain: "Woher der Kohlenstoff stammt und ob der Werkstoff zerfällt, sind zwei getrennte Fragen. Biobasiertes Polyethylen ist so haltbar wie jedes andere.",
      },
      {
        q: "Warum wird Kunststoff mit jeder Runde werkstofflichen Recyclings meist schlechter?",
        choices: [
          "Er nimmt Wasser auf",
          "Schmelzen und Scheren verkürzen einen Teil der Ketten",
          "Die Ketten werden jedes Mal länger",
          "Er wird zum Duroplast",
        ],
        answer: 1,
        explain: "Kürzere Ketten halten schlechter zusammen. Beigemischte andere Kunststoffe und Zusatzstoffe senken die Qualität weiter.",
      },
    ],
  },

  /* ================================================================ */
  "fuels-and-petrochemistry": {
    Theory: () => (
      <>
        <h2>Was Rohöl ist</h2>
        <p>
          Rohöl ist ein Gemisch aus vielen tausend verschiedenen Kohlenwasserstoffen, von darin
          gelösten Gasen bis zu wachsartigen Feststoffen, mit kleinen Mengen an Schwefel-,
          Stickstoff- und Sauerstoffverbindungen. Es entstand über Jahrmillionen aus den Resten
          winziger Meereslebewesen, unter Sediment begraben und langsam ohne Luft erhitzt. Der
          Kohlenstoff darin wurde vor sehr langer Zeit von Lebewesen aus Luft und Meer geholt.
        </p>

        <h2>Sortieren nach dem Siedepunkt</h2>
        <p>
          Als Gemisch taugt Rohöl zu nichts. Der erste Schritt in einer Raffinerie ist die{" "}
          <strong>fraktionierte Destillation</strong>. Das Öl wird auf etwa 350 bis 400&nbsp;°C
          erhitzt und als Dampf unten in eine hohe Kolonne geleitet, die unten heiß und nach oben
          hin kühler ist. Der Dampf steigt auf, und jede Verbindung wird in der Höhe flüssig, in der
          die Temperatur auf ihren Siedepunkt gefallen ist. Aus Einheit&nbsp;0 kennst du das Muster:
          je länger die Kette, desto höher der Siedepunkt. Die Kolonne sortiert also nach
          Kettenlänge.
        </p>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr><th>Fraktion</th><th>Kohlenstoffatome, ungefähr</th><th>Verwendung</th></tr>
            </thead>
            <tbody>
              <tr><td>Raffineriegase</td><td>1 bis 4</td><td>Heizen, Campinggas, Chemierohstoff</td></tr>
              <tr><td>Benzin, Naphtha</td><td>5 bis 8</td><td>Autos, Rohstoff für das Cracken</td></tr>
              <tr><td>Kerosin, Diesel</td><td>9 bis 16</td><td>Flugzeuge, Lkw, Heizöl</td></tr>
              <tr><td>Schweröl, Schmieröl</td><td>17 und mehr</td><td>Schiffe, Schmierstoffe</td></tr>
              <tr><td>Rückstand</td><td>etwa 25 und mehr</td><td>Wachs, Bitumen für Straßen</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Eine Fraktion ist immer noch ein Gemisch, nur ein engeres. Die Grenzen sind nicht scharf,
          und jede Raffinerie legt sie etwas anders.
        </p>

        <h2>Cracken: Ketten zuschneiden</h2>
        <p>
          Die Destillation liefert mehr lange Ketten, als irgendjemand braucht, und zu wenig Benzin.
          Also werden lange Ketten zerbrochen. Beim <strong>Cracken</strong> leitet man schwere
          Fraktionen bei rund 500&nbsp;°C über einen heißen Katalysator, und C–C-Bindungen brechen.
        </p>
        <MolRow>
          <Mol smiles="CCCCCCCCCC" label="Decan, eine Kette aus zehn Kohlenstoffen" caption="Decan, C₁₀H₂₂ …" />
          <Mol smiles="CCCCCCCC" label="Octan, eine Kette aus acht Kohlenstoffen" caption="… ergibt Octan, C₈H₁₈ …" />
          <Mol smiles="C=C" mode="full" bond={28} label="Ethen" caption="… und Ethen, C₂H₄" />
        </MolRow>
        <p>
          Zähl die Wasserstoffe: Ein Alkan lässt sich nicht in zwei Alkane zerschneiden, weil für
          die neuen Enden zwei Wasserstoffe fehlen. Eines der Stücke muss ein Alken sein. Das ist
          kein Nachteil. Das so gewonnene Ethen und Propen sind die Ausgangsstoffe für Polyethylen,
          Polypropylen und einen großen Teil der chemischen Industrie. Dieser Zweig, die Chemie auf
          der Grundlage von Öl und Gas, ist die <strong>Petrochemie</strong>. Fast jeder Kunststoff
          der letzten Lektion beginnt hier.
        </p>

        <h2>Was ein gutes Benzin ausmacht</h2>
        <p>
          Im Ottomotor soll das Gemisch aus Kraftstoff und Luft erst brennen, wenn der Funke kommt.
          Entzündet es sich unter Druck von selbst, „klopft“ der Motor und nimmt Schaden. Verzweigte
          Alkane sind viel klopffester als gerade Ketten. Das Maß dafür ist die{" "}
          <strong>Octanzahl</strong>: Heptan, eine gerade Kette, hat per Definition den Wert 0, das verzweigte
          2,2,4-Trimethylpentan, als Isooctan bekannt, den Wert 100. Raffinerien cracken Ketten
          deshalb nicht nur, sie bauen gerade Ketten auch zu verzweigten und zu Ringen um.
        </p>
        <MolRow>
          <Mol smiles="CCCCCCC" label="Heptan: eine gerade Kette aus sieben Kohlenstoffen" caption="Heptan: Octanzahl 0" />
          <Mol smiles="CC(C)CC(C)(C)C" label="2,2,4-Trimethylpentan: eine Kette aus fünf Kohlenstoffen mit drei Methylverzweigungen" caption="2,2,4-Trimethylpentan: Octanzahl 100" />
        </MolRow>

        <h2>Verbrennen</h2>
        <p>
          Mit genug Sauerstoff verbrennt ein Kohlenwasserstoff vollständig zu Kohlenstoffdioxid und
          Wasser. Das ist die oberste Sprosse der Oxidationsleiter aus Lektion&nbsp;3.3 für jeden
          Kohlenstoff zugleich.
        </p>
        <div className="formula">
          2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O
          <span className="note">vollständige Verbrennung von Octan</span>
        </div>
        <p>
          Die Massenbilanz lohnt einen Blick. Jedes Kohlenstoffatom des Kraftstoffs, Masse 12,
          verlässt den Motor als CO₂, Masse 44. Ein Kilogramm Benzin ergibt deshalb etwa drei
          Kilogramm Kohlenstoffdioxid. Die zusätzliche Masse ist Sauerstoff aus der Luft. Fehlt
          Sauerstoff, ist die Verbrennung unvollständig, und es entstehen giftiges
          Kohlenstoffmonoxid und Ruß.
        </p>
        <p>
          Der weitaus größte Teil allen Rohöls wird als Brennstoff verbrannt. Das bringt
          Kohlenstoff in die Luft, der Jahrmillionen unter der Erde gespeichert war, viel schneller,
          als Pflanzen und Meere ihn wieder aufnehmen. Kohlenstoffdioxid absorbiert
          Infrarotstrahlung, die Atmosphäre hält also mehr Wärme zurück. Das ist der chemische Kern
          des menschengemachten Klimawandels.
        </p>
        <div className="callout note">
          <span className="co-title">Kraftstoffe aus Pflanzen</span>
          <p>
            Bioethanol entsteht durch Vergären von Zucker oder Stärke, Biodiesel aus Pflanzenölen,
            indem man das Glycerin des Fetts gegen Methanol tauscht, was drei kleinere Ester ergibt.
            Ihre Verbrennung setzt Kohlenstoff frei, den die Pflanzen kurz zuvor der Luft entnommen
            haben. Ob das dem Klima hilft, hängt davon ab, wie die Pflanzen angebaut wurden und was
            vorher auf der Fläche wuchs.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Raffinerie und Auspuff",
      intro: (
        <>
          <p>
            Wähle ein unverzweigtes Alkan. Die erste Ansicht zeigt seinen gemessenen Siedepunkt und
            das Raffinerieprodukt, in dem es überwiegend landet. Die zweite Ansicht verbrennt es und
            wiegt, was herauskommt.
          </p>
          <ul>
            <li>Welche Alkane sind bei Raumtemperatur Gase? Welches ist die erste Flüssigkeit?</li>
            <li>Um wie viel steigt der Siedepunkt von 8 auf 16 Kohlenstoffe? Zu welchen Produkten gehören die beiden?</li>
            <li>Wechsle zur Verbrennung. Wie viel Kohlenstoffdioxid ergibt ein Kilogramm Methan, wie viel ein Kilogramm Hexadecan?</li>
            <li>Warum ergibt Methan pro Kilogramm weniger Kohlenstoffdioxid als die langen Ketten? Sieh auf den Massenanteil des Kohlenstoffs.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Nach welcher Eigenschaft sortiert eine Raffineriekolonne die Verbindungen des Rohöls?",
        choices: ["Nach der Farbe", "Nach dem Siedepunkt", "Allein nach der Dichte", "Nach ihrer Wasserlöslichkeit"],
        answer: 1,
        explain: "Jede Verbindung kondensiert in der Höhe, in der die Kolonne auf ihren Siedepunkt abgekühlt ist. Da der Siedepunkt mit der Kettenlänge steigt, sortiert die Kolonne nach Größe.",
      },
      {
        q: "Warum ist eines der Produkte beim Cracken eines Alkans immer ein Alken?",
        choices: [
          "Weil der Katalysator den Bruchstücken beim Entstehen eigene Kohlenstoffatome hinzufügt",
          "Weil Sauerstoff zugegen ist",
          "Weil Alkene schwerer sind",
          "Weil beim Zerschneiden der Kette zwei Wasserstoffe für zwei Alkane fehlen",
        ],
        answer: 3,
        explain: "C₁₀H₂₂ hat 22 Wasserstoffe. Octan und Ethan zusammen bräuchten 24. Also bekommt ein Stück eine Doppelbindung.",
      },
      {
        q: "Was bedeutet eine Octanzahl von 100?",
        choices: [
          "Der Kraftstoff besteht zu 100\u00a0% aus Octan",
          "Der Kraftstoff siedet bei 100\u00a0°C",
          "Der Kraftstoff ist so klopffest wie 2,2,4-Trimethylpentan",
          "Der Kraftstoff hat 100 Kohlenstoffatome",
        ],
        answer: 2,
        explain: "Die Skala vergleicht das Klopfverhalten: Unverzweigtes Heptan hat 0, verzweigtes Isooctan 100.",
      },
      {
        q: "Warum ergibt ein Kilogramm Benzin etwa drei Kilogramm Kohlenstoffdioxid?",
        choices: [
          "Weil sich jedes Kohlenstoffatom mit zwei Sauerstoffatomen aus der Luft verbindet",
          "Weil Benzin viel Sauerstoff enthält, der beim Verbrennen frei wird und mitgezählt wird",
          "Weil das Wasser mitgezählt wird",
          "Weil der Motor das Gas verdichtet",
        ],
        answer: 0,
        explain: "Ein Kohlenstoffatom der Masse 12 verlässt den Motor als CO₂ der Masse 44. Die zusätzliche Masse stammt aus dem Sauerstoff der Luft.",
      },
      {
        q: "Was entsteht, wenn ein Kohlenwasserstoff mit zu wenig Sauerstoff verbrennt?",
        choices: [
          "Nur Wasser",
          "Reiner Wasserstoff",
          "Mehr Kohlenstoffdioxid als sonst",
          "Auch Kohlenstoffmonoxid und Ruß",
        ],
        answer: 3,
        explain: "Ohne genug Sauerstoff erreicht nicht jeder Kohlenstoff die oberste Sprosse. Kohlenstoffmonoxid ist giftig, und Ruß ist fast reiner Kohlenstoff.",
      },
    ],
    problems: [
      {
        prompt: "Wie viele Mol O₂ braucht man, um 1\u00a0mol Propan, C₃H₈, vollständig zu verbrennen?",
        answer: 5,
        unit: "mol",
        tolerancePct: 0,
        hint: "C₃H₈ + ? O₂ → 3 CO₂ + 4 H₂O. Zähl die Sauerstoffatome rechts.",
        explain: "3 · 2 + 4 · 1 = 10 Sauerstoffatome, das sind 5 O₂.",
      },
      {
        prompt: "Welche Masse CO₂ entsteht, wenn 1,00\u00a0kg Octan, C₈H₁₈ (114,23\u00a0g/mol), vollständig verbrennt? CO₂ hat 44,01\u00a0g/mol.",
        answer: 3.08,
        unit: "kg",
        tolerancePct: 2,
        hint: "1\u00a0mol Octan ergibt 8\u00a0mol CO₂.",
        explain: "1.000\u00a0g / 114,23\u00a0g/mol = 8,754\u00a0mol Octan, mal 8 = 70,03\u00a0mol CO₂, mal 44,01\u00a0g/mol = 3.082\u00a0g = 3,08\u00a0kg.",
      },
      {
        prompt: "Ein Liter Benzin hat eine Masse von etwa 0,75\u00a0kg. Wenn man es wie Octan behandelt: Welche Masse CO₂ ergibt die Verbrennung eines Liters?",
        answer: 2.31,
        unit: "kg",
        tolerancePct: 3,
        hint: "Nimm das Ergebnis der letzten Aufgabe: 3,08\u00a0kg CO₂ pro Kilogramm.",
        explain: "0,75\u00a0kg · 3,08 = 2,31\u00a0kg CO₂ pro Liter.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "how-reactions-happen": {
    Theory: () => (
      <>
        <h2>Eine Reaktion ist eine Umordnung von Elektronen</h2>
        <p>
          Eine kovalente Bindung ist ein Elektronenpaar, das sich zwei Atome teilen. Bei einer
          chemischen Reaktion brechen manche Bindungen, andere entstehen, und die Atome selbst
          bleiben, was sie waren. Jede Reaktion, so verwickelt sie aussieht, läuft also darauf
          hinaus, dass Elektronenpaare an neue Plätze wandern. Genau so denkt die organische Chemie
          über Reaktionen. Sie fragt nicht „Was macht A mit B?“, sondern „Wo sind die Elektronen,
          und wohin wollen sie?“.
        </p>

        <h2>Polare Bindungen: ungleiches Teilen</h2>
        <p>
          Atome ziehen unterschiedlich stark an gemeinsamen Elektronen. Diese Zugkraft heißt{" "}
          <strong>Elektronegativität</strong>. Auf der üblichen Skala hat Kohlenstoff 2,55 und
          Wasserstoff 2,20, nah genug beieinander, dass eine C–H-Bindung als gleichmäßig geteilt
          gilt. Sauerstoff (3,44), Stickstoff (3,04), Chlor (3,16) und Brom (2,96) ziehen stärker
          als Kohlenstoff. In einer C–O- oder C–Br-Bindung sitzen die Elektronen näher am anderen
          Atom. Dieses Atom wird leicht negativ, geschrieben δ−, und der Kohlenstoff leicht positiv,
          δ+.
        </p>
        <MolRow>
          <Mol smiles="CCBr" mode="full" bond={30} label="Bromethan: Der Kohlenstoff am Brom ist elektronenarm" caption="Bromethan: Cδ+–Brδ−" />
          <Mol smiles="CC=O" mode="full" bond={30} label="Ethanal: Der Carbonylkohlenstoff ist elektronenarm" caption="Ethanal: Cδ+=Oδ−" />
        </MolRow>
        <p>
          Kohlenwasserstoffketten haben keine solchen Stellen, und das ist der Grund, warum sie mit
          so wenig reagieren. Eine funktionelle Gruppe ist unter anderem eine Stelle, an der die
          Elektronen ungleich verteilt sind.
        </p>

        <h2>Nukleophile und Elektrophile</h2>
        <p>Zwei Wörter beschreiben die Partner der meisten organischen Reaktionen.</p>
        <ul>
          <li>
            Ein <strong>Nukleophil</strong> („kernliebend“) hat ein Elektronenpaar anzubieten: ein
            freies Elektronenpaar, eine negative Ladung oder das zweite Paar einer Doppelbindung.
            Beispiele: OH⁻, Wasser, Ammoniak und Amine, das C=C eines Alkens.
          </li>
          <li>
            Ein <strong>Elektrophil</strong> („elektronenliebend“) hat Elektronenmangel und kann ein
            Paar aufnehmen. Beispiele: H⁺, der δ+-Kohlenstoff eines C=O, der δ+-Kohlenstoff neben
            einem Halogen.
          </li>
        </ul>
        <p>
          Die Regel, die den größten Teil der organischen Chemie ordnet:{" "}
          <strong>Das Nukleophil greift das Elektrophil an</strong>. Ein Elektronenpaar wandert von
          der reichen zur armen Stelle und wird zu einer neuen Bindung.
        </p>

        <h2>Elektronenpfeile</h2>
        <p>
          Um zu zeigen, wohin die Elektronen gehen, zeichnet man gebogene Pfeile. Ein Pfeil beginnt
          an einem Elektronenpaar (einem freien Paar oder einer Bindung) und zeigt dorthin, wo
          dieses Paar landet (an einem Atom oder in einer neuen Bindung). Er zeigt die Bewegung von{" "}
          <em>Elektronen</em>, nie von Atomen.
        </p>
        <div className="formula">
          HO⁻ + CH₃CH₂–Br → HO–CH₂CH₃ + Br⁻
          <span className="note">Hydroxid greift den δ+-Kohlenstoff an; das C–Br-Paar geht mit dem Brom</span>
        </div>
        <p>
          Zwei Pfeile erzählen die ganze Geschichte dieser Reaktion. Der erste geht von einem freien
          Elektronenpaar am Sauerstoff des OH⁻ zum Kohlenstoff: Eine neue O–C-Bindung entsteht.
          Kohlenstoff kann keine fünf Bindungen haben, also geht ein zweiter Pfeil von der
          C–Br-Bindung auf das Brom: Die Bindung bricht, und das Brom geht und nimmt beide
          Elektronen als Br⁻ mit. Das Bromid ist die <strong>Abgangsgruppe</strong>. Eine solche
          Beschreibung Schritt für Schritt ist ein <strong>Mechanismus</strong>. Lektion&nbsp;4.3
          geht tiefer darauf ein.
        </p>

        <h2>Warum nicht alles sofort reagiert</h2>
        <p>
          Bevor eine neue Bindung entstehen kann, müssen sich alte dehnen und teilweise brechen, und
          die Moleküle müssen in der richtigen Ausrichtung aufeinandertreffen. Das kostet zunächst
          Energie, die <strong>Aktivierungsenergie</strong>. Nur Stöße, die mindestens so viel
          Energie mitbringen, führen zur Reaktion. Deshalb brauchen die meisten organischen
          Reaktionen Wärme, und deshalb hilft ein <strong>Katalysator</strong>: Er eröffnet einen
          Weg über einen niedrigeren Berg, ohne selbst verbraucht zu werden. Säuren sind die
          häufigsten Katalysatoren der organischen Chemie. Ein H⁺, das sich an den Sauerstoff eines
          C=O setzt, macht den Kohlenstoff noch elektronenärmer und viel leichter angreifbar.
        </p>

        <h2>Die wichtigsten Reaktionstypen</h2>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr><th>Typ</th><th>Was geschieht</th><th>Beispiel</th></tr>
            </thead>
            <tbody>
              <tr><td>Addition</td><td>aus zwei Molekülen wird eines; eine Doppelbindung wird zur Einfachbindung</td><td>Ethen + Br₂</td></tr>
              <tr><td>Substitution</td><td>ein Atom oder eine Gruppe wird gegen eine andere getauscht</td><td>Bromethan + OH⁻</td></tr>
              <tr><td>Eliminierung</td><td>ein kleines Molekül wird abgespalten; eine Doppelbindung entsteht</td><td>Ethanol → Ethen + H₂O</td></tr>
              <tr><td>Kondensation</td><td>zwei Moleküle verbinden sich; ein kleines Molekül wird frei</td><td>Säure + Alkohol → Ester + H₂O</td></tr>
              <tr><td>Oxidation, Reduktion</td><td>ein Kohlenstoff gewinnt oder verliert Bindungen zu Sauerstoff</td><td>Ethanol → Ethanal</td></tr>
            </tbody>
          </table>
        </div>
        <p>Die nächsten zwei Lektionen nehmen sie der Reihe nach durch.</p>
      </>
    ),
    lab: {
      title: "Wo greift es an?",
      intro: (
        <>
          <p>
            Jedes Molekül wird mit seinen Teilladungen gezeigt. Besuch ist unterwegs: entweder ein
            Nukleophil mit einem Elektronenpaar zum Abgeben oder ein Elektrophil, das eines braucht.
            Tippe das Atom an, an dem die neue Bindung entsteht.
          </p>
          <ul>
            <li>Welcher Kohlenstoff trägt im Bromethan das δ+? Warum nicht der andere?</li>
            <li>Vergleiche Ethanal und Methylethanoat. Wohin geht in beiden ein Nukleophil?</li>
            <li>Propen hat gar keine δ-Zeichen. Warum findet ein Elektrophil trotzdem eine Angriffsstelle?</li>
            <li>Tippe den Sauerstoff eines C=O an und lies seine Elektronegativität ab. Warum geht das Nukleophil nicht dorthin?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was zeigt ein gebogener Pfeil in einem Mechanismus?",
        choices: [
          "Den Weg eines Atoms von einem Molekül zum anderen",
          "Die Bewegung eines Elektronenpaars",
          "Die Richtung, in die Wärme fließt",
          "Welcher Stoff das Produkt ist",
        ],
        answer: 1,
        explain: "Ein Pfeil beginnt an einem Elektronenpaar und zeigt dorthin, wo das Paar hingeht. Die Atome folgen den Elektronen, nicht umgekehrt.",
      },
      {
        q: "Was ist ein Nukleophil?",
        choices: [
          "Ein Teilchen mit Elektronenmangel",
          "Ein Atom mit positiver Ladung",
          "Jedes Molekül mit einer Kohlenstoffkette, die lang genug ist, um sich zurückzubiegen",
          "Ein Teilchen mit einem Elektronenpaar, das es für eine neue Bindung einsetzen kann",
        ],
        answer: 3,
        explain: "Nukleophile bringen Elektronen mit: freie Elektronenpaare, negative Ladungen, das zweite Paar einer Doppelbindung.",
      },
      {
        q: "Wo greift OH⁻ das Bromethan, CH₃CH₂Br, an?",
        choices: [
          "Am Kohlenstoff, der an das Brom gebunden ist, weil er leicht positiv ist",
          "Am Brom, weil es leicht negativ ist",
          "Am CH₃-Kohlenstoff, weil er die meisten Wasserstoffe und damit die meisten Elektronen trägt",
          "An einem Wasserstoff der CH₃-Gruppe",
        ],
        answer: 0,
        explain: "Brom zieht die gemeinsamen Elektronen zu sich. Der Kohlenstoff daneben ist δ+, und dort ist ein Elektronenpaar willkommen.",
      },
      {
        q: "Warum reagieren Alkane mit so wenigen Stoffen?",
        choices: [
          "Ihre Moleküle sind zu groß, um einem anderen Molekül für eine Reaktion nahe genug zu kommen",
          "Sie enthalten keine Elektronen",
          "Ihre C–C- und C–H-Bindungen sind kaum polar, keine Stelle ist reich oder arm an Elektronen",
          "Sie sind immer Feststoffe",
        ],
        answer: 2,
        explain: "Keine polare Bindung, kein freies Elektronenpaar, keine Doppelbindung: nichts, worauf ein Nukleophil oder Elektrophil zielen könnte.",
      },
      {
        q: "Wie beschleunigt ein Katalysator eine Reaktion?",
        choices: [
          "Er erwärmt das Gemisch",
          "Er wird anstelle der Ausgangsstoffe verbraucht",
          "Er macht die Produkte stabiler",
          "Er eröffnet einen Weg mit niedrigerer Aktivierungsenergie",
        ],
        answer: 3,
        explain: "Ein niedrigerer Berg bedeutet, dass mehr Stöße genug Energie haben. Der Katalysator liegt am Ende unverändert vor.",
      },
    ],
  },

  /* ================================================================ */
  "addition-and-substitution": {
    Theory: () => (
      <>
        <h2>Addition: eine Doppelbindung öffnen</h2>
        <p>
          Die zwei Bindungen eines C=C sind nicht gleich. Die erste ist eine normale, feste
          Einfachbindung. Die zweite liegt weiter außen, über und unter der Linie zwischen den
          Atomen, und wird weniger fest gehalten. Dieses frei liegende Elektronenpaar macht ein
          Alken zum Nukleophil. Es kann nach einem Elektrophil greifen, und wenn es das tut, wird
          die Doppelbindung zur Einfachbindung, und jeder der beiden Kohlenstoffe bekommt einen
          neuen Nachbarn. Aus zwei Molekülen wird eines. Das ist eine <strong>Addition</strong>.
        </p>
        <div className="formula">
          CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br
          <span className="note">Ethen addiert Brom; das Produkt ist 1,2-Dibromethan</span>
        </div>
        <ul>
          <li>
            <strong>Brom.</strong> Bromwasser ist orangebraun. Mit einem Alken geschüttelt, verliert
            es binnen Sekunden seine Farbe, weil das Brom am Kohlenstoff gebunden wird. Mit einem
            Alkan geschieht nichts. Das ist der Standardnachweis für eine C=C-Doppelbindung.
          </li>
          <li>
            <strong>Wasserstoff.</strong> Mit einem Metallkatalysator wird H₂ addiert, und aus dem Alken
            wird ein Alkan. Die Lebensmittelindustrie härtet so Pflanzenöle (Lektion&nbsp;6.1).
          </li>
          <li>
            <strong>Wasser.</strong> Mit einer Säure als Katalysator werden H und OH addiert, und aus dem
            Alken wird ein Alkohol. Ethanol, das nicht aus der Gärung stammt, wird so aus Ethen und
            Wasserdampf hergestellt.
          </li>
          <li>
            <strong>Halogenwasserstoffe.</strong> Mit HCl und HBr entstehen durch Addition Halogenalkane.
          </li>
        </ul>

        <h2>Welcher Kohlenstoff bekommt das H?</h2>
        <p>
          Ethen ist symmetrisch, da ist es egal. Propen ist es nicht. Die Addition von HBr könnte
          1-Brompropan oder 2-Brompropan liefern, und tatsächlich entsteht fast nur das zweite.
        </p>
        <MolRow>
          <Mol smiles="CC=C" label="Propen" caption="Propen + HBr ergibt …" />
          <Mol smiles="CC(Br)C" label="2-Brompropan" caption="2-Brompropan (Hauptprodukt)" />
          <Mol smiles="CCCBr" label="1-Brompropan" caption="1-Brompropan (sehr wenig)" />
        </MolRow>
        <p>
          Der russische Chemiker Wladimir Markownikow fasste das Muster 1870 in eine Regel:{" "}
          <strong>Der Wasserstoff geht an den Kohlenstoff der Doppelbindung, der schon mehr
          Wasserstoffe hat</strong>. Der Grund liegt im Mechanismus. Die Reaktion läuft in zwei
          Schritten. Zuerst nimmt das Alken ein H⁺ auf, wodurch der andere Kohlenstoff eine positive
          Ladung bekommt. Ein solcher positiver Kohlenstoff ist umso stabiler, je mehr
          Kohlenstoffnachbarn er hat, weil sie ihm etwas Elektronendichte zuschieben. Das H⁺ geht
          also dorthin, wo die positive Ladung auf dem besser gestützten Kohlenstoff zurückbleibt,
          und das Br⁻ lagert sich dann dort an.
        </p>

        <h2>Substitution: eines raus, eines rein</h2>
        <p>
          Ein Alkan hat keine Doppelbindung zum Öffnen. Ein neues Atom kann nur hinein, wenn ein
          anderes hinausgeht. Das ist eine <strong>Substitution</strong>.
        </p>
        <div className="formula">
          CH₄ + Cl₂ → CH₃Cl + HCl
          <span className="note">Methan und Chlor im ultravioletten Licht: Ein H wird gegen Cl getauscht</span>
        </div>
        <p>
          Diese Reaktion braucht ultraviolettes Licht. Das Licht spaltet Cl₂ in zwei Chloratome mit
          je einem ungepaarten Elektron. Solche Teilchen sind <strong>Radikale</strong>: äußerst
          reaktiv und nicht wählerisch. Ein Chloratom reißt dem Methan einen Wasserstoff ab, und die
          folgende Kette von Schritten liefert Chlormethan und HCl. Weil Radikale angreifen, was
          ihnen begegnet, ist das Ergebnis ein Gemisch: Chlormethan reagiert weiter zu
          Dichlormethan, Trichlormethan und Tetrachlormethan.
        </p>
        <p>
          Halogenalkane reagieren durch eine ordentlichere Art der Substitution weiter, die aus der
          letzten Lektion: Ein Nukleophil greift den δ+-Kohlenstoff an, und das Halogenid geht. Mit
          OH⁻ entsteht ein Alkohol, mit Ammoniak ein Amin. Das macht Halogenalkane zu nützlichen
          Zwischenprodukten.
        </p>

        <h2>Auch Benzol reagiert durch Substitution</h2>
        <p>
          Benzol hat auf dem Papier drei Doppelbindungen, und doch behält Bromwasser seine Farbe,
          wenn man es damit schüttelt. Eine Addition würde den Ring aus sechs geteilten Elektronen
          zerstören und mit ihm die zusätzliche Stabilität aus Lektion&nbsp;1.3. Benzol reagiert
          stattdessen durch Substitution, und nur mit Katalysator: Ein H wird getauscht, und der
          Ring bleibt erhalten.
        </p>

        <div className="callout note">
          <span className="co-title">Produkte zählen unterscheidet die Typen</span>
          <p>
            Addition: zwei Ausgangsstoffe, <em>ein</em> Produkt, nichts verschwendet. Substitution:
            zwei Ausgangsstoffe, <em>zwei</em> Produkte. In der Industrie zählt das. Je mehr Atome
            der Ausgangsstoffe im gewünschten Produkt landen, desto weniger Abfall muss entsorgt
            werden. Diesen Anteil nennt man <strong>Atomökonomie</strong>.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Anlagern oder tauschen",
      intro: (
        <>
          <p>
            Wähle ein Alken und etwas zum Anlagern, und das Labor baut das Produkt nach den Regeln.
            Wechsle dann zur Substitution und sieh, was sich ändert, wenn es keine Doppelbindung
            gibt.
          </p>
          <ul>
            <li>Addiere Br₂ an Propen. Wo landen die zwei Bromatome? Prüf, ob die Massen aufgehen.</li>
            <li>Addiere HBr an Propen und leg dann den Schalter für das andere Produkt um. Welcher Kohlenstoff bekommt im Hauptprodukt das H?</li>
            <li>Bei welchen Alkenen erscheint der Schalter gar nicht? Was haben sie gemeinsam?</li>
            <li>Wechsle zur Substitution. Wie viele Produkte gibt es jetzt, und welcher Anteil der Ausgangsmasse landet in dem, das du wolltest?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was geschieht mit der Doppelbindung, wenn Brom an ein Alken addiert wird?",
        choices: [
          "Sie wandert in der Kette eine Position weiter",
          "Sie wird zur Dreifachbindung",
          "Sie wird zur Einfachbindung, und jeder ihrer Kohlenstoffe bekommt ein Brom",
          "Sie bleibt, wo sie ist, und Brom ersetzt einen Wasserstoff an einem der benachbarten Kohlenstoffe",
        ],
        answer: 2,
        explain: "Die Addition verbraucht die zweite Bindung des C=C. Beide Kohlenstoffe bekommen einen neuen Nachbarn, und es gibt nur ein Produkt.",
      },
      {
        q: "Bromwasser wird mit einem unbekannten flüssigen Kohlenwasserstoff geschüttelt und entfärbt sich sofort. Was zeigt das?",
        choices: [
          "Die Flüssigkeit enthält eine C=C-Doppelbindung",
          "Die Flüssigkeit ist ein Alkan",
          "Die Flüssigkeit enthält Sauerstoff",
          "Die Flüssigkeit ist eine Säure",
        ],
        answer: 0,
        explain: "Alkene addieren Brom schnell, und das farbige Br₂ wird verbraucht. Alkane reagieren ohne Licht nicht.",
      },
      {
        q: "HBr wird an Propen, CH₃–CH=CH₂, addiert. Was ist das Hauptprodukt?",
        choices: ["1-Brompropan", "1,2-Dibrompropan", "Propan", "2-Brompropan"],
        answer: 3,
        explain: "Regel von Markownikow: Das H geht an das CH₂-Ende, das schon mehr Wasserstoffe hat. Das Br landet am mittleren Kohlenstoff.",
      },
      {
        q: "Warum braucht die Chlorierung von Methan ultraviolettes Licht?",
        choices: [
          "Das Licht erwärmt das Gasgemisch, bis die Moleküle heftig genug zusammenstoßen",
          "Das Licht spaltet Cl₂ in reaktive Chloratome, die die Reaktion starten",
          "Das Licht macht Methan polar",
          "Das Licht entfernt das HCl",
        ],
        answer: 1,
        explain: "Chloratome mit einem ungepaarten Elektron sind Radikale. Sie sind reaktiv genug, um sogar die reaktionsträgen C–H-Bindungen eines Alkans anzugreifen.",
      },
      {
        q: "Wie unterscheidest du eine Addition von einer Substitution durch Zählen?",
        choices: [
          "Eine Addition ergibt ein Produkt, eine Substitution zwei",
          "Eine Addition ergibt zwei Produkte, eine Substitution eines",
          "Beide ergeben zwei Produkte",
          "Eine Addition braucht zwei Katalysatoren",
        ],
        answer: 0,
        explain: "Bei einer Addition landet alles in einem Molekül. Bei einer Substitution verlässt das ausgetauschte Atom die Reaktion in einem zweiten Produkt.",
      },
    ],
  },

  /* ================================================================ */
  "oxidation-and-esters": {
    Theory: () => (
      <>
        <h2>Oxidation, organisch betrachtet</h2>
        <p>
          In der allgemeinen Chemie heißt Oxidation, Elektronen abzugeben. Für organische Moleküle
          gibt es eine handlichere Sicht: Ein Kohlenstoff wird <strong>oxidiert</strong>, wenn er
          Bindungen zu Sauerstoff gewinnt oder Bindungen zu Wasserstoff verliert, und{" "}
          <strong>reduziert</strong>, wenn das Gegenteil geschieht. Beide Sichtweisen stimmen
          überein. Sauerstoff zieht dem Kohlenstoff Elektronen weg, Wasserstoff überlässt sie ihm.
        </p>

        <h2>Die Leiter</h2>
        <MolRow>
          <Mol smiles="CCO" label="Ethanol: eine Bindung vom Kohlenstoff zum Sauerstoff" caption="Ethanol: 1 Bindung zu O" />
          <Mol smiles="CC=O" label="Ethanal: zwei Bindungen vom Kohlenstoff zum Sauerstoff" caption="Ethanal: 2 Bindungen zu O" />
          <Mol smiles="CC(O)=O" label="Ethansäure: drei Bindungen vom Kohlenstoff zum Sauerstoff" caption="Ethansäure: 3 Bindungen zu O" />
        </MolRow>
        <p>
          Ein <strong>primärer Alkohol</strong> wird zu einem <strong>Aldehyd</strong> oxidiert: Der
          Kohlenstoff gibt einen Wasserstoff ab, der Sauerstoff seinen Wasserstoff, und aus C–O wird
          C=O. Der Aldehyd hat an diesem Kohlenstoff noch einen Wasserstoff und wird weiter, und
          zwar recht leicht, zur <strong>Carbonsäure</strong> oxidiert.
        </p>
        <p>
          Ein <strong>sekundärer Alkohol</strong> hat an seinem Kohlenstoff nur einen Wasserstoff.
          Er kann einen Schritt gehen, zum <strong>Keton</strong>, und dort endet die Leiter. Ein{" "}
          <strong>tertiärer Alkohol</strong> hat an diesem Kohlenstoff gar keinen Wasserstoff und
          wird unter diesen Bedingungen nicht oxidiert. Weiter geht es nur, indem das
          Kohlenstoffgerüst bricht, und ganz oben steht Kohlenstoffdioxid mit vier Bindungen zu
          Sauerstoff. Das leistet die Verbrennung.
        </p>
        <p>
          Du kennst diese Leiter aus dem Alltag. Offen stehender Wein wird zu Essig: Bakterien
          oxidieren das Ethanol mit Sauerstoff aus der Luft zu Ethansäure. Deine Leber tut dasselbe
          mit einem Enzym, über Ethanal, das giftig ist und vermutlich zum Kater beiträgt. Methanol
          ist so gefährlich, weil dieselben Enzyme daraus Methanal und Methansäure machen, die den
          Sehnerv schädigen.
        </p>

        <h2>Ester: Säure plus Alkohol</h2>
        <p>
          Erwärmt man eine Carbonsäure mit einem Alkohol und etwas starker Säure als Katalysator,
          verbinden sich die beiden. Die Säure verliert ihr OH, der Alkohol das H seines OH. Beide
          zusammen werden als Wasser frei, und zurück bleibt ein <strong>Ester</strong>. Eine solche
          Reaktion, bei der sich zwei Moleküle verbinden und ein kleines frei wird, ist eine{" "}
          <strong>Kondensation</strong>. Entsteht dabei ein Ester, spricht man von{" "}
          <strong>Veresterung</strong>.
        </p>
        <div className="formula">
          CH₃COOH + HOCH₂CH₃ ⇌ CH₃COOCH₂CH₃ + H₂O
          <span className="note">Ethansäure + Ethanol ⇌ Ethylethanoat + Wasser</span>
        </div>
        <p>
          Beachte den Doppelpfeil. Die Reaktion läuft in beide Richtungen: Wasser spaltet den Ester
          wieder in Säure und Alkohol. Geht man von gleichen Mengen Ethansäure und Ethanol aus,
          stellt sich das Gemisch so ein, dass etwa zwei Drittel zu Ester umgesetzt sind, egal wie
          lange man wartet. Um mehr zu bekommen, setzt man einen Partner im Überschuss ein oder
          entfernt das Wasser, während es entsteht.
        </p>

        <h2>Ester zerlegen</h2>
        <p>
          Die Rückreaktion, die Spaltung mit Wasser, ist die <strong>Hydrolyse</strong>. Mit einer
          Säure als Katalysator führt sie zum selben Gleichgewicht zurück. Mit einer Base wie
          Natriumhydroxid läuft sie vollständig ab, weil die Base die Säure in ihr Salz überführt,
          das nicht mehr mit dem Alkohol reagiert.
        </p>
        <p>
          Menschen nutzen das seit Jahrtausenden, ohne es zu wissen. Fette sind Ester des Glycerins
          mit drei langkettigen Säuren. Mit einer Base gekocht, zerfallen sie in Glycerin und die
          Salze dieser Säuren, und solche Salze sind <strong>Seife</strong>. Der Vorgang heißt bis
          heute <strong>Verseifung</strong>.
        </p>
        <div className="callout warn">
          <span className="co-title">Kein Küchenrezept</span>
          <p>
            Ester oder Seife herzustellen verlangt konzentrierte Säure oder Lauge und heiße
            brennbare Flüssigkeiten. Das ist Arbeit für ein Schullabor mit Lehrkraft, nie für zu
            Hause. Im Labor unten kannst du jede Säure gefahrlos am Bildschirm mit jedem Alkohol
            verbinden.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Oxidationsleiter",
      intro: (
        <>
          <p>
            Wähle einen Alkohol und oxidiere ihn Schritt für Schritt. Das Labor verändert das
            Molekül nach den Regeln, markiert den Kohlenstoff, der den Sauerstoff trägt, und sagt
            dir, wann kein weiterer Schritt möglich ist und warum.
          </p>
          <ul>
            <li>Führ Ethanol die Leiter hinauf. Wie viele Bindungen zu Sauerstoff hat der markierte Kohlenstoff auf jeder Stufe?</li>
            <li>Jetzt Propan-2-ol. Wo ist Schluss, und was fehlt für einen weiteren Schritt?</li>
            <li>Sag vorher, was du erwartest: Was geschieht mit 2-Methylpropan-2-ol?</li>
            <li>Vergleiche die Formeln entlang der Leiter. Was ändert sich vom Alkohol zum Aldehyd und was vom Aldehyd zur Säure?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Esterbaukasten",
      intro: (
        <>
          <p>
            Wähle eine Säure und einen Alkohol. Das Labor entfernt das OH der Säure und das H des
            Alkohols, verbindet den Rest und benennt den Ester. Bei manchen Kombinationen sagt es
            dir auch, wonach der Ester riechen soll.
          </p>
          <ul>
            <li>Bau Ethylethanoat. Welcher Sauerstoff des Esters stammt aus dem Alkohol?</li>
            <li>Finde den Ester, der nach Banane, und den, der nach Ananas riecht. Was verraten ihre Namen über die zwei Hälften?</li>
            <li>Prüf für einen Ester die Atomtabelle: Taucht jedes Atom der Ausgangsmoleküle wieder auf?</li>
            <li>Tausch die Kettenlängen von Säure und Alkohol: Butansäure mit Methanol, dann Ethansäure mit Propan-1-ol. Gleiche Formel? Gleiches Molekül?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wann ist in der organischen Chemie ein Kohlenstoffatom oxidiert worden?",
        choices: [
          "Wenn es Bindungen zu Wasserstoff gewinnt",
          "Wenn es eine längere Kette bildet",
          "Wenn es einen Kohlenstoffnachbarn verliert und die Kette um ein Glied kürzer wird",
          "Wenn es Bindungen zu Sauerstoff gewinnt oder Bindungen zu Wasserstoff verliert",
        ],
        answer: 3,
        explain: "Mehr Bindungen zu Sauerstoff heißt, dass dem Kohlenstoff mehr Elektronen weggezogen werden: Er ist oxidiert.",
      },
      {
        q: "Was entsteht bei der Oxidation von Propan-2-ol?",
        choices: ["Propanal", "Propanon", "Propansäure", "Propen"],
        answer: 1,
        explain: "Ein sekundärer Alkohol ergibt ein Keton. Der Kohlenstoff hat nur einen Wasserstoff abzugeben, also endet die Leiter dort.",
      },
      {
        q: "Warum lässt sich ein tertiärer Alkohol nicht zu einer Carbonylverbindung oxidieren?",
        choices: [
          "Seine OH-Gruppe ist zu fest gebunden, als dass ein Oxidationsmittel sie ablösen könnte",
          "Er hat schon zu viele Sauerstoffatome",
          "Der Kohlenstoff, der das OH trägt, hat keinen Wasserstoff abzugeben",
          "Er löst sich nicht in Wasser",
        ],
        answer: 2,
        explain: "Damit C=O entsteht, muss ein Wasserstoff vom Kohlenstoff gehen. Ein tertiärer Kohlenstoff hat drei Kohlenstoffnachbarn und keinen.",
      },
      {
        q: "Welche zwei Moleküle ergeben Ethylethanoat und Wasser?",
        choices: [
          "Ethansäure und Ethanol",
          "Ethanal und Ethanol",
          "Ethan und Ethansäure",
          "Zwei Moleküle Ethanol",
        ],
        answer: 0,
        explain: "Säure plus Alkohol ergibt Ester plus Wasser. Das „Ethyl“ stammt vom Ethanol, das „ethanoat“ von der Ethansäure.",
      },
      {
        q: "Warum läuft die Hydrolyse eines Esters mit Natriumhydroxid vollständig ab, während sie mit Säure bei einem Gleichgewicht stehen bleibt?",
        choices: [
          "Die Base macht das Wasser heißer",
          "Die Base überführt die entstehende Säure in ihr Salz, das nicht zurückreagieren kann",
          "Die Base zerstört den Alkohol",
          "Natriumhydroxid ist ein stärkerer Katalysator",
        ],
        answer: 1,
        explain: "Ein Carboxylat-Ion reagiert nicht mit einem Alkohol. Ist der Rückweg versperrt, wird der Ester vollständig verbraucht. Bei Fetten sind die entstehenden Salze Seife.",
      },
    ],
    problems: [
      {
        prompt: "Wie groß ist die molare Masse von Ethylethanoat, C₄H₈O₂? Rechne mit C = 12,01, H = 1,008, O = 16,00\u00a0g/mol.",
        answer: 88.1,
        unit: "g/mol",
        tolerancePct: 1,
        hint: "Vier Kohlenstoffe, acht Wasserstoffe, zwei Sauerstoffe.",
        explain: "4 · 12,01 + 8 · 1,008 + 2 · 16,00 = 48,04 + 8,06 + 32,00 = 88,1\u00a0g/mol.",
      },
      {
        prompt: "60,05\u00a0g Ethansäure (1\u00a0mol) reagieren mit 1\u00a0mol Ethanol. Im Gleichgewicht sind zwei Drittel der Säure umgesetzt. Welche Masse Ethylethanoat (88,1\u00a0g/mol) ist entstanden?",
        answer: 58.7,
        unit: "g",
        tolerancePct: 2,
        hint: "Ein Mol Säure ergibt höchstens ein Mol Ester. Zwei Drittel davon sind entstanden.",
        explain: "2/3\u00a0mol · 88,1\u00a0g/mol = 58,7\u00a0g.",
      },
      {
        prompt: "Ethanol, C₂H₆O, wird zu Ethansäure, C₂H₄O₂, oxidiert. Um wie viel steigt die molare Masse? Rechne mit H = 1,008 und O = 16,00\u00a0g/mol.",
        answer: 13.98,
        unit: "g/mol",
        tolerancePct: 2,
        hint: "Vergleiche die Formeln: zwei Wasserstoffe weniger, ein Sauerstoff mehr.",
        explain: "+16,00 für den Sauerstoff, −2 · 1,008 für die Wasserstoffe: 13,98\u00a0g/mol.",
      },
    ],
  },

  /* ================================================================ */
  "project-kitchen-chemistry": {
    Theory: () => (
      <>
        <h2>Worum es in diesem Projekt geht</h2>
        <p>
          Du hast funktionelle Gruppen auf dem Papier und am Bildschirm kennengelernt. Jetzt siehst
          du drei von ihnen bei der Arbeit, nur mit Lebensmitteln und ein paar Dingen von der Spüle.
          Bei jedem Versuch schreibst du eine Vorhersage auf, <em>bevor</em> du anfängst. Eine
          Vorhersage, die sich als falsch herausstellt, ist kein Misserfolg. Sie ist das nützlichste
          Ergebnis, das du bekommen kannst, weil sie dir genau zeigt, welche Vorstellung repariert
          werden muss.
        </p>
        <div className="callout warn">
          <span className="co-title">Sicherheit zuerst</span>
          <ul>
            <li>Verwende nur die hier genannten lebensmittelechten Materialien. Keine Lösungsmittel, keine Reinigungsmittel außer gewöhnlichem Spülmittel, nichts aus der Garage oder dem Arzneischrank.</li>
            <li>Trag eine Brille oder Schutzbrille, wenn du mit Essig, Zitronensaft oder Natron arbeitest. Ein Spritzer im Auge brennt. Wenn es passiert, spül mit viel Wasser.</li>
            <li>Probiere und trink nichts aus den Versuchen, und riech nicht dicht an den Gläsern. Gieß danach alles in den Ausguss und spül die Gläser.</li>
            <li>Nichts wird hier auf dem Herd erhitzt. Der Kohl zieht in heißem Leitungswasser. Kinder machen die Versuche mit einem Erwachsenen.</li>
            <li>Verschließ kein Gefäß mit Hefe darin fest. Gas muss entweichen können.</li>
          </ul>
        </div>

        <h2>Versuch 1: Rotkohl-Indikator</h2>
        <p>
          <strong>Du brauchst:</strong> ein Viertel Rotkohl, heißes Leitungswasser, ein Sieb, sechs
          kleine klare Gläser, einen Teelöffel und die Testflüssigkeiten: Essig, Zitronensaft,
          Sprudelwasser, Leitungswasser, einen Teelöffel Natron in einem halben Glas Wasser verrührt
          und etwas in Wasser gelöste Seife.
        </p>
        <ol>
          <li>Schneide den Kohl in dünne Streifen, bedecke ihn mit heißem Leitungswasser und warte 15 Minuten. Rühr ab und zu um. Gieß die violette Flüssigkeit durch das Sieb. Das ist dein Indikator.</li>
          <li>Gib in jedes Glas zwei Esslöffel Indikator.</li>
          <li>Schreib auf, bevor du etwas zugibst, welche Flüssigkeiten du für sauer und welche für basisch hältst.</li>
          <li>Gib in jedes Glas einen Teelöffel einer Testflüssigkeit, rühr um und notiere die Farbe.</li>
          <li>Gib zum Schluss nach und nach Natronwasser in das Essigglas. Achte auf die Farbe und auf die Bläschen.</li>
        </ol>
        <p>
          <strong>Die Chemie.</strong> Der Kohlfarbstoff gehört zu den Anthocyanen: Ringmoleküle mit
          mehreren OH-Gruppen. In Säure halten sie ein zusätzliches H⁺ fest und sehen rot aus. In
          basischer Lösung haben sie H⁺ abgegeben und sehen blau bis grün aus. Essig enthält
          Ethansäure, Zitronensaft Citronensäure: Beide tragen die COOH-Gruppe aus Lektion&nbsp;2.2.
          Die Bläschen in Schritt&nbsp;5 sind Kohlenstoffdioxid, das die Säure aus dem Natron
          austreibt.
        </p>

        <h2>Versuch 2: Öl, Wasser und Spülmittel</h2>
        <p>
          <strong>Du brauchst:</strong> zwei kleine Schraubgläser mit Deckel, Wasser, Speiseöl,
          Spülmittel.
        </p>
        <ol>
          <li>Füll beide Gläser halb mit Wasser und gib je zwei Esslöffel Öl dazu. Wohin geht das Öl?</li>
          <li>Schreib deine Vorhersage auf: Wie sehen die Gläser eine Minute nach dem Schütteln aus, ohne und mit Spülmittel?</li>
          <li>Gib nur in ein Glas drei Tropfen Spülmittel. Verschließ beide Gläser und schüttle sie zehn Sekunden.</li>
          <li>Stell sie ab und vergleiche sie nach einer Minute und nach zehn Minuten.</li>
        </ol>
        <p>
          <strong>Die Chemie.</strong> Ölmoleküle sind fast reine Kohlenwasserstoffketten.
          Wassermoleküle halten über Wasserstoffbrücken aneinander fest und haben nichts davon, eine
          Kohlenwasserstoffkette dazwischenzulassen, also trennen sich die zwei Flüssigkeiten. Ein
          Spülmittelmolekül hat eine lange Kohlenwasserstoffkette und einen geladenen Kopf. Die
          Kette löst sich im Öl, der Kopf im Wasser. So umhüllte Tröpfchen können nicht
          zusammenfließen: Das Gemisch bleibt trüb. Ein Gemisch aus feinen Tröpfchen einer
          Flüssigkeit in einer anderen ist eine <strong>Emulsion</strong>. Auch Milch und Mayonnaise
          sind Emulsionen.
        </p>

        <h2>Versuch 3: Was lässt Hefe als Zucker gelten?</h2>
        <p>
          <strong>Du brauchst:</strong> vier gleiche Gläser, Trockenhefe, lauwarmes Wasser,
          Haushaltszucker, Traubenzucker (Dextrosetäfelchen), eine Süßstofftablette oder
          Flüssigsüßstoff, einen Teelöffel, ein Lineal.
        </p>
        <ol>
          <li>Gib in jedes Glas einen halben Teelöffel Trockenhefe und 100&nbsp;mL lauwarmes Wasser (es soll sich am Handgelenk weder warm noch kühl anfühlen) und rühr um.</li>
          <li>Glas 1 bekommt einen Teelöffel Zucker, Glas 2 ein zerdrücktes Traubenzuckertäfelchen, Glas 3 den Süßstoff, Glas 4 nichts.</li>
          <li>Schreib auf, in welchen Gläsern du Schaum erwartest.</li>
          <li>Miss nach 10, 20 und 30 Minuten die Höhe des Schaums mit dem Lineal.</li>
        </ol>
        <p>
          <strong>Die Chemie.</strong> Hefe macht aus Zucker Ethanol und Kohlenstoffdioxid, und das
          Gas erzeugt den Schaum. Jeden Schritt erledigt ein Enzym, in dessen Tasche ein ganz
          bestimmtes Molekül passt. Ein Süßstoff ist ein Molekül, das zufällig in den Süßrezeptor
          auf deiner Zunge passt. Seine Gestalt und seine Gruppen sind ganz anders als die eines
          Zuckers, und die Enzyme der Hefe können nichts damit anfangen. Die Gestalt entscheidet.
          Dieser Gedanke kehrt in Einheit&nbsp;4 und in der Lektion über Arzneistoffe wieder.
        </p>

        <h2>Dein Bericht</h2>
        <p>
          Schreib zu jedem Versuch auf: deine Vorhersage, was du gesehen hast (Zahlen und Farben,
          nicht „es hat geklappt“) und eine Erklärung, die die verantwortliche funktionelle Gruppe
          nennt. Zeichne zu jedem Versuch mindestens ein Molekül. Die Werkbank unten hilft dir, die
          Ergebnisse zu ordnen.
        </p>
      </>
    ),
    lab: {
      title: "Die Küchenwerkbank",
      intro: (
        <>
          <p>
            Ein Notizbuch für die drei Versuche. Trag ein, was du vorhergesagt und was du gesehen
            hast. Die Werkbank ordnet deine Kohlfarben nach sauer, neutral und basisch und
            vergleicht deine Vorhersagen mit dem, was meistens geschieht.
          </p>
          <ul>
            <li>Mach zuerst den echten Versuch. Die Werkbank ordnet Ergebnisse, sie ersetzt sie nicht.</li>
            <li>Weicht dein Ergebnis von „meistens“ ab, dann korrigiere es nicht. Such einen Grund und prüf den Grund.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "kc-safety", text: "Die Sicherheitsregeln gelesen: nur lebensmittelechte Materialien, Augenschutz bei Essig, Zitronensaft und Natron, nichts probiert, bei Kindern ein Erwachsener dabei." },
      { id: "kc-indicator", text: "Rotkohl-Indikator mit heißem Leitungswasser hergestellt und für alle sechs Testflüssigkeiten eine Vorhersage aufgeschrieben." },
      { id: "kc-colours", text: "Die sechs Flüssigkeiten getestet, die Farben notiert und in die Werkbank eingetragen." },
      { id: "kc-neutral", text: "Schrittweise Natronwasser in das Essigglas gegeben und den Farbwechsel und die Bläschen beschrieben." },
      { id: "kc-oil", text: "Öl und Wasser mit und ohne Spülmittel geschüttelt und die Gläser nach einer und nach zehn Minuten verglichen." },
      { id: "kc-yeast", text: "Die vier Hefegläser angesetzt, eine Vorhersage aufgeschrieben und den Schaum nach 10, 20 und 30 Minuten gemessen." },
      { id: "kc-draw", text: "Zu jedem Versuch ein Molekül gezeichnet und seine funktionelle Gruppe markiert." },
      { id: "kc-report", text: "Einen kurzen Bericht geschrieben: Vorhersage, Beobachtung und Erklärung für jeden der drei Versuche." },
    ],
  },
};

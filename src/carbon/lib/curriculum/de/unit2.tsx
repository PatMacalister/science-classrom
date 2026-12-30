import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "alcohols-and-ethers": {
    Theory: () => (
      <>
        <h2>Was eine funktionelle Gruppe ist</h2>
        <p>
          Kohlenwasserstoffketten sind das Gerüst organischer Moleküle. Sie halten alles an seinem
          Platz und beteiligen sich an sehr wenig. Die Chemie steckt in kleinen Atomgruppen, die am
          Gerüst hängen oder in es eingebaut sind: ein OH, ein C=O, ein NH₂. Eine solche Atomgruppe
          ist eine <strong>funktionelle Gruppe</strong>. Moleküle mit derselben funktionellen Gruppe
          verhalten sich ähnlich, fast unabhängig von der Kette, die sie trägt. Das macht Millionen
          von Verbindungen überschaubar: Lerne ein Dutzend Gruppen, und du kannst das Verhalten von
          Molekülen vorhersagen, die du nie gesehen hast.
        </p>
        <div className="formula">
          R–OH
          <span className="note">ein Alkohol; R steht für eine beliebige Kohlenstoffkette, den „Rest des Moleküls“</span>
        </div>

        <h2>Alkohole: Wasser mit Kohlenstoffkette</h2>
        <p>
          Ein <strong>Alkohol</strong> hat eine OH-Gruppe, die Hydroxygruppe, an einem Kohlenstoff,
          der sonst nur Einfachbindungen hat. Sein Name endet auf <em>-ol</em>.
        </p>
        <MolRow>
          <Mol smiles="CO" mode="full" bond={28} label="Methanol" caption="Methanol" />
          <Mol smiles="CCO" label="Ethanol" caption="Ethanol" />
          <Mol smiles="CC(O)C" label="Propan-2-ol" caption="Propan-2-ol" />
          <Mol smiles="OCC(O)CO" label="Propan-1,2,3-triol (Glycerin): drei Kohlenstoffe mit je einem OH" caption="Propan-1,2,3-triol (Glycerin)" />
        </MolRow>
        <p>
          Ethanol ist „Alkohol“ im Alltagssinn. Hefe stellt ihn aus Zucker her, und er ist der
          einzige Alkohol, mit dem der Körper in nennenswerter Menge fertig wird. Methanol, einen
          Kohlenstoff kürzer, sieht ähnlich aus, riecht ähnlich und ist ein Gift: Schon kleine Mengen
          führen zu Erblindung und Tod. Propan-2-ol ist das Desinfektionsmittel in Handgels.
          Glycerin mit seinen drei OH-Gruppen ist das sirupartige Rückgrat jedes Fetts. Das Wort
          „Alkohol“ auf einem Etikett bedeutet nicht, dass man etwas trinken kann.
        </p>

        <h2>Warum die OH-Gruppe alles ändert</h2>
        <p>
          Vergleiche zwei Moleküle fast gleicher Masse: Propan siedet bei −42&nbsp;°C, Ethanol bei
          78&nbsp;°C. Hundertzwanzig Grad für den Tausch eines CH₃ gegen ein OH.
        </p>
        <p>
          Sauerstoff zieht gemeinsame Elektronen viel stärker zu sich als Wasserstoff oder
          Kohlenstoff. In einer O–H-Bindung sitzen die Elektronen näher am Sauerstoff, der dadurch
          leicht negativ (δ−) und der Wasserstoff leicht positiv (δ+) wird. Der positive Wasserstoff
          des einen Moleküls wird vom negativen Sauerstoff des nächsten angezogen. Diese Anziehung
          ist eine <strong>Wasserstoffbrücke</strong>. Sie ist um ein Vielfaches schwächer als eine
          Bindung im Molekül und viel stärker als die Anziehung zwischen Kohlenwasserstoffketten. Um
          Ethanol zu sieden, müssen all diese Wasserstoffbrücken gelöst werden, und das verlangt
          eine höhere Temperatur.
        </p>
        <p>
          Wasser wird auf dieselbe Weise zusammengehalten, deshalb vertragen sich Alkohole und
          Wasser. Methanol, Ethanol und Propan-1-ol mischen sich mit Wasser in jedem Verhältnis.
          Aber die Kohlenstoffkette hat dem Wasser nichts zu bieten, und je länger sie wird, desto
          mehr setzt sie sich durch: Von Butan-1-ol lösen sich nur 73&nbsp;g pro Liter, von
          Pentan-1-ol 22. Das OH-Ende ist <strong>hydrophil</strong> („wasserliebend“), die Kette
          ist <strong>hydrophob</strong> („wasserscheu“), und das Verhalten des Moleküls ist ein
          Tauziehen zwischen beiden.
        </p>
        <div className="callout note">
          <span className="co-title">Primär, sekundär, tertiär</span>
          <p>
            Zähl die Kohlenstoffnachbarn des Kohlenstoffs, der das OH trägt. Einer: ein{" "}
            <strong>primärer</strong> Alkohol (Ethanol, Propan-1-ol). Zwei: <strong>sekundär</strong>{" "}
            (Propan-2-ol). Drei: <strong>tertiär</strong> (2-Methylpropan-2-ol). Die drei Arten
            verhalten sich bei der Oxidation verschieden, wie Einheit&nbsp;3 zeigen wird.
          </p>
        </div>

        <h2>Ether: der Sauerstoff in der Mitte</h2>
        <p>
          Setz den Sauerstoff <em>zwischen</em> zwei Kohlenstoffe, und du hast einen{" "}
          <strong>Ether</strong>.
        </p>
        <div className="formula">
          R–O–R′
          <span className="note">ein Ether; R und R′ sind zwei Kohlenstoffketten, gleich oder verschieden</span>
        </div>
        <MolRow>
          <Mol smiles="COC" label="Dimethylether" caption="Dimethylether, siedet bei −24&nbsp;°C" />
          <Mol smiles="CCOCC" label="Diethylether" caption="Diethylether, siedet bei 34,6&nbsp;°C" />
          <Mol smiles="CCCCO" label="Butan-1-ol" caption="Butan-1-ol, siedet bei 117,7&nbsp;°C" />
        </MolRow>
        <p>
          Dimethylether ist ein Isomer des Ethanols, Diethylether ein Isomer des Butan-1-ols. Jeder
          Ether siedet rund achtzig bis hundert Grad tiefer als sein Alkohol-Zwilling. Der Grund ist
          eine fehlende Bindung: Ein Ether hat einen Sauerstoff, aber keinen Wasserstoff daran.
          Seine Moleküle können einander keine Wasserstoffbrücken geben. Von Wasser können sie noch
          eine annehmen, kleine Ether lösen sich deshalb in gewissem Maß in Wasser, aber
          untereinander verhalten sie sich fast wie Alkane.
        </p>
        <p>
          Ether reagieren außerdem mit sehr wenig, was sie als Lösungsmittel nützlich macht.
          Diethylether war eines der ersten Narkosemittel: Seine öffentliche Vorführung bei einer
          Operation in Boston 1846 veränderte die Chirurgie. Sein Dampf ist äußerst leicht
          entzündlich, und er ist längst durch sicherere Stoffe ersetzt.
        </p>
      </>
    ),
    lab: {
      title: "Gleiche Größe, andere Gruppe",
      intro: (
        <>
          <p>
            Fünf Moleküle mit fast gleicher molarer Masse und fünf sehr verschiedenen Siedepunkten.
            Wähle eines, um seine Struktur zu sehen und was seine Moleküle zusammenhält. Wechsle dann
            in die zweite Ansicht und verlängere eine Alkoholkette Kohlenstoff für Kohlenstoff.
          </p>
          <ul>
            <li>Ordne die fünf Moleküle nach dem Siedepunkt. Welche können Wasserstoffbrücken geben, welche nur annehmen, welche keines von beidem?</li>
            <li>Ethanol und Dimethylether sind Isomere. Wie groß ist der Abstand zwischen ihren Siedepunkten?</li>
            <li>Vergleiche in der zweiten Ansicht jeden Alkohol mit dem Alkan mit gleich vielen Kohlenstoffen. Wächst der Abstand, schrumpft er, oder bleibt er gleich, wenn die Kette länger wird?</li>
            <li>Bei welcher Kettenlänge hört der Alkohol auf, sich frei mit Wasser zu mischen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist eine funktionelle Gruppe?",
        choices: [
          "Die längste Kohlenstoffkette eines Moleküls",
          "Eine Atomgruppe, die einem Molekül seine typischen Eigenschaften und Reaktionen gibt",
          "Ein Satz von Isomeren, die dieselbe Summenformel haben und sich nur in der Verzweigung unterscheiden",
          "Jedes Atom, das eine Ladung trägt",
        ],
        answer: 1,
        explain: "Die Kette ist das Gerüst. Von der funktionellen Gruppe, etwa OH oder C=O, kommt das typische Verhalten.",
      },
      {
        q: "Warum siedet Ethanol rund 120 Grad höher als Propan, obwohl beide fast dieselbe Masse haben?",
        choices: [
          "Ethanolmoleküle sind viel länger",
          "Die C–C-Bindung im Ethanol ist fester, man braucht also mehr Wärme, um sie zu brechen",
          "Ethanol enthält mehr Wasserstoffatome",
          "Ethanolmoleküle ziehen einander über Wasserstoffbrücken an",
        ],
        answer: 3,
        explain: "Die O–H-Gruppe ist polar. Der leicht positive Wasserstoff des einen Moleküls wird vom leicht negativen Sauerstoff eines anderen angezogen. Propan hat nichts dergleichen.",
      },
      {
        q: "Auch Dimethylether hat ein Sauerstoffatom. Warum siedet er weit tiefer als sein Isomer Ethanol?",
        choices: [
          "Er hat keinen Wasserstoff am Sauerstoff, seine Moleküle können einander also keine Wasserstoffbrücken geben",
          "Sein Sauerstoff ist nicht polar",
          "Er ist ein viel leichteres Molekül als Ethanol, und leichtere Moleküle sieden immer bei deutlich tieferer Temperatur",
          "Er hat eine Doppelbindung",
        ],
        answer: 0,
        explain: "Eine Wasserstoffbrücke braucht als gebende Seite ein H an einem O oder N. In einem Ether gehen beide Bindungen des Sauerstoffs zu Kohlenstoff.",
      },
      {
        q: "Wie ändert sich die Wasserlöslichkeit in der Reihe Methanol, Ethanol, Propan-1-ol, Butan-1-ol, Pentan-1-ol?",
        choices: [
          "Sie steigt stetig, weil jeder weitere Kohlenstoff die Anziehung zum Wasser verstärkt",
          "Sie bleibt gleich",
          "Die ersten drei mischen sich frei, dann sinkt sie mit wachsender Kette",
          "Nur Pentan-1-ol löst sich",
        ],
        answer: 2,
        explain: "Eine OH-Gruppe kann eine kurze Kette ins Wasser tragen. Ab vier Kohlenstoffen setzt sich die wasserscheue Kette zunehmend durch: 73\u00a0g/L bei Butan-1-ol, 22\u00a0g/L bei Pentan-1-ol.",
      },
      {
        q: "Propan-2-ol ist welche Art von Alkohol?",
        choices: ["Primär", "Sekundär", "Tertiär", "Es ist ein Ether, kein Alkohol"],
        answer: 1,
        explain: "Der Kohlenstoff, der das OH trägt, hat zwei Kohlenstoffnachbarn: sekundär.",
      },
    ],
  },

  /* ================================================================ */
  carbonyls: {
    Theory: () => (
      <>
        <h2>Die Carbonylgruppe</h2>
        <p>
          Ein Kohlenstoff mit Doppelbindung zu einem Sauerstoff, C=O, ist eine{" "}
          <strong>Carbonylgruppe</strong>. Sie ist die wichtigste funktionelle Gruppe der
          organischen Chemie und bringt zwei Eigenschaften mit. Sie ist <strong>eben</strong>: Der
          Kohlenstoff hat drei Nachbarn, seine Bindungen liegen also in einer Ebene, 120° auseinander. Und
          sie ist stark <strong>polar</strong>: Der Sauerstoff zieht an den vier gemeinsamen
          Elektronen der Doppelbindung und wird δ−, der Kohlenstoff δ+. Ein Kohlenstoff mit
          Elektronenmangel ist eine Einladung für alles, was Elektronen übrig hat, und die meisten
          Reaktionen dieser Familie beginnen genau dort.
        </p>
        <p>
          Welche Art von Verbindung vorliegt, hängt von den zwei anderen Dingen ab, die am
          Carbonylkohlenstoff sitzen.
        </p>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr>
                <th>Am C=O-Kohlenstoff</th>
                <th>Familie</th>
                <th>Endung</th>
                <th>Beispiel</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>ein Kohlenstoff und ein H</td><td>Aldehyd</td><td>-al</td><td>Ethanal</td></tr>
              <tr><td>zwei Kohlenstoffe</td><td>Keton</td><td>-on</td><td>Propanon</td></tr>
              <tr><td>ein Kohlenstoff und ein OH</td><td>Carbonsäure</td><td>-säure</td><td>Ethansäure</td></tr>
              <tr><td>ein Kohlenstoff und ein O–C</td><td>Ester</td><td>-yl…-oat</td><td>Ethylethanoat</td></tr>
              <tr><td>ein Kohlenstoff und ein N</td><td>Amid</td><td>-amid</td><td>Ethanamid</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Aldehyde und Ketone</h2>
        <MolRow>
          <Mol smiles="CC=O" label="Ethanal: zwei Kohlenstoffe, C=O am Ende" caption="Ethanal, ein Aldehyd" />
          <Mol smiles="CC(C)=O" label="Propanon: drei Kohlenstoffe, C=O in der Mitte" caption="Propanon (Aceton), ein Keton" />
          <Mol smiles="O=CC1=CC=CC=C1" label="Benzaldehyd: ein Benzolring mit einer CHO-Gruppe" caption="Benzaldehyd: der Geruch von Bittermandeln" />
        </MolRow>
        <p>
          In einem <strong>Aldehyd</strong> sitzt das C=O am Kettenende, der Carbonylkohlenstoff
          trägt also noch einen Wasserstoff. In einem <strong>Keton</strong> sitzt es in der Kette,
          zwischen zwei Kohlenstoffen. Beide sind polar und sieden höher als Alkane gleicher Größe,
          aber keines hat ein O–H, also sieden sie tiefer als die entsprechenden Alkohole: Propanal
          48&nbsp;°C, Propanon 56&nbsp;°C, Propan-1-ol 97&nbsp;°C. Die kleinen mischen sich mit
          Wasser, weil ihr Sauerstoff Wasserstoffbrücken von ihm annehmen kann.
        </p>
        <p>
          Viele Duft- und Aromastoffe sind Aldehyde und Ketone: Vanillin, der Aldehyd des Zimts,
          Carvon in Krauseminze und Kümmel. Propanon, besser bekannt als Aceton, ist das
          Lösungsmittel im Nagellackentferner. Methanal (Formaldehyd), der kleinste Aldehyd, ist
          giftig und diente lange zum Konservieren biologischer Präparate.
        </p>

        <h2>Carbonsäuren</h2>
        <p>
          Setz ein C=O und ein OH an denselben Kohlenstoff, und die beiden verändern einander. Das
          Ergebnis, COOH, ist die <strong>Carboxygruppe</strong>, und die Verbindung ist eine{" "}
          <strong>Carbonsäure</strong>.
        </p>
        <MolRow>
          <Mol smiles="OC=O" label="Methansäure" caption="Methansäure (Ameisensäure): Ameisen, Brennnesseln" />
          <Mol smiles="CC(O)=O" label="Ethansäure" caption="Ethansäure (Essigsäure): Essig" />
          <Mol smiles="CCCC(O)=O" label="Butansäure" caption="Butansäure (Buttersäure): ranzige Butter" />
        </MolRow>
        <p>
          In Wasser gibt das OH einer Carboxygruppe seinen Wasserstoff viel leichter als H⁺ ab als
          das OH eines Alkohols. Zurück bleibt ein <strong>Carboxylat-Ion</strong>, und seine
          negative Ladung sitzt nicht an einem Sauerstoff fest. Beide teilen sie sich zu gleichen
          Teilen, so wie sich der Ring des Benzols seine Elektronen teilt. Eine verteilte Ladung ist
          stabiler, also bildet sich das Ion leichter. Trotzdem hat im Essig weniger als eines von
          hundert Molekülen sein H⁺ abgegeben: Carbonsäuren sind <strong>schwache Säuren</strong>.
          Sie färben Indikatoren dennoch rot, schmecken sauer und schäumen mit Natron.
        </p>
        <div className="formula">
          R–COOH ⇌ R–COO⁻ + H⁺
          <span className="note">eine Carbonsäure in Wasser; der Doppelpfeil sagt, dass die meisten Moleküle bleiben, wie sie sind</span>
        </div>
        <p>
          Mit einem C=O, das Wasserstoffbrücken annimmt, und einem O–H, das sie gibt, lagern sich
          Säuremoleküle fest zu Paaren zusammen, und ihre Siedepunkte liegen über denen von
          Alkoholen, Aldehyden, Ketonen und Estern ähnlicher Größe: Ethansäure siedet bei
          118&nbsp;°C, deutlich über Ethanol.
        </p>

        <h2>Ester</h2>
        <p>
          Ersetze den Wasserstoff der Säure durch eine Kohlenstoffkette, und du erhältst einen{" "}
          <strong>Ester</strong>. Der saure Geschmack und die Wasserstoffbrücken sind weg, und etwas
          Unerwartetes taucht auf: Viele kleine Ester riechen nach Obst. Der Duft einer Banane oder
          Ananas ist großenteils ein Gemisch von Estern. Auch Fette und Öle sind Ester, ebenso der
          Polyester einer Fleecejacke.
        </p>
        <MolRow>
          <Mol smiles="CC(=O)OCC" label="Ethylethanoat" caption="Ethylethanoat (Ethansäureethylester)" />
          <Mol smiles="CCCC(=O)OCC" label="Ethylbutanoat" caption="Ethylbutanoat: Ananas" />
        </MolRow>
        <p>
          Der Name eines Esters hat zwei Teile. Der erste nennt die Kette am einfach gebundenen
          Sauerstoff (aus dem Alkohol), der zweite den Teil mit dem C=O (aus der Säure), mit der
          Endung <em>-oat</em>. Im Deutschen ist auch die Form „Säurename + Alkylrest + ester“
          üblich: Ethansäureethylester oder, mit dem Trivialnamen der Säure, Essigsäureethylester. Lektion&nbsp;3.3 setzt Ester aus ihren zwei Hälften
          zusammen. Amide, die fünfte Familie, sind Thema der nächsten Lektion.
        </p>
        <div className="callout note">
          <span className="co-title">Ether, Ester: ein Buchstabe, zwei verschiedene Gruppen</span>
          <p>
            Ein Ether ist C–O–C und nichts weiter. Ein Ester ist C–O–C mit einem C=O direkt auf einer
            Seite. Dieser Nachbar macht den ganzen Unterschied: Ether reagieren mit fast nichts,
            Ester werden von Wasser gespalten.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Erkenne die Gruppe",
      intro: (
        <>
          <p>
            Sechzehn Moleküle, jedes mit genau einer funktionellen Gruppe aus dieser Einheit.
            Entscheide, welche Gruppe es ist. Das Labor markiert dann die Atome der Gruppe und sagt,
            woran man sie erkennt.
          </p>
          <ul>
            <li>Such vor der Antwort jedes Atom, das kein Kohlenstoff ist. Wie viele Sauerstoffe gibt es, und sitzen sie am selben Kohlenstoff?</li>
            <li>Welche zwei Gruppen verwechselst du am häufigsten? Welches eine Merkmal trennt sie?</li>
            <li>Ester und Ether enthalten beide C–O–C. Was prüfst du, um sie zu unterscheiden?</li>
            <li>Mach eine zweite Runde und versuch, jede Aufgabe in weniger als drei Sekunden zu beantworten.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was unterscheidet einen Aldehyd von einem Keton?",
        choices: [
          "Ein Aldehyd hat eine OH-Gruppe am C=O-Kohlenstoff, ein Keton dagegen zwei OH-Gruppen an diesem Kohlenstoff",
          "Ein Keton enthält Stickstoff",
          "Im Aldehyd trägt der C=O-Kohlenstoff einen Wasserstoff; im Keton sitzt er zwischen zwei Kohlenstoffen",
          "Ein Keton hat zwei C=O-Gruppen",
        ],
        answer: 2,
        explain: "Kettenende: Aldehyd, der Name endet auf -al. In der Kette: Keton, Endung -on.",
      },
      {
        q: "Warum ist der Kohlenstoff einer C=O-Gruppe eine Stelle, an der Reaktionen beginnen?",
        choices: [
          "Der Sauerstoff zieht die gemeinsamen Elektronen zu sich, der Kohlenstoff wird leicht positiv",
          "Der Kohlenstoff trägt eine volle negative Ladung, weil er dem Sauerstoff beide Elektronenpaare wegnimmt",
          "Der Kohlenstoff hat fünf Bindungen",
          "Die Doppelbindung ist frei drehbar",
        ],
        answer: 0,
        explain: "Die Carbonylgruppe ist stark polar: δ− am Sauerstoff, δ+ am Kohlenstoff. Teilchen mit Elektronenüberschuss werden von diesem Kohlenstoff angezogen.",
      },
      {
        q: "Warum gibt eine Carbonsäure leichter H⁺ ab als ein Alkohol?",
        choices: [
          "Ihre O–H-Bindung ist länger",
          "Sie enthält mehr Wasserstoff",
          "Sie siedet bei höherer Temperatur, und ein höherer Siedepunkt bedeutet immer auch eine stärkere Säure",
          "Die zurückbleibende negative Ladung verteilt sich auf zwei Sauerstoffe, was das Ion stabiler macht",
        ],
        answer: 3,
        explain: "Im Carboxylat-Ion ist die Ladung über beide Sauerstoffe delokalisiert. Einem Alkohol bliebe die ganze Ladung an einem Sauerstoff.",
      },
      {
        q: "Welche Gruppe enthält das Molekül CH₃–CO–O–CH₂CH₃?",
        choices: ["Einen Ether", "Einen Ester", "Ein Keton und einen Alkohol", "Eine Carbonsäure"],
        answer: 1,
        explain: "Ein C=O, dessen Kohlenstoff außerdem ein O trägt, hinter dem es mit Kohlenstoff weitergeht: ein Ester, hier Ethylethanoat.",
      },
      {
        q: "Propanal, Propanon und Propan-1-ol sind ähnlich groß. Welches siedet am höchsten, und warum?",
        choices: [
          "Propanal, weil sein C=O am Ende sitzt",
          "Propanon, weil der Kohlenstoff seiner C=O-Gruppe die meisten Kohlenstoffnachbarn hat",
          "Propan-1-ol, weil nur es ein O–H hat, das Wasserstoffbrücken gibt",
          "Alle drei sieden bei derselben Temperatur",
        ],
        answer: 2,
        explain: "Aldehyde und Ketone sind polar, können einander aber keine Wasserstoffbrücken geben. Der Alkohol kann es: 97\u00a0°C gegenüber 48\u00a0°C und 56\u00a0°C.",
      },
    ],
  },

  /* ================================================================ */
  "amines-and-amides": {
    Theory: () => (
      <>
        <h2>Amine: Ammoniak mit Kohlenstoffketten</h2>
        <p>
          Ammoniak, NH₃, ist ein Stickstoff mit drei Wasserstoffen. Ersetze einen, zwei oder alle
          drei durch Kohlenstoffketten, und du erhältst ein <strong>Amin</strong>. Stickstoff geht
          drei Bindungen ein und behält ein Paar Außenelektronen für sich, ein{" "}
          <strong>freies Elektronenpaar</strong>. Fast alles, was Amine tun, geht auf dieses Paar
          zurück.
        </p>
        <MolRow>
          <Mol smiles="CN" mode="full" bond={28} label="Methylamin: Stickstoff mit einem Kohlenstoff und zwei Wasserstoffen" caption="Methylamin (primär)" />
          <Mol smiles="CNC" label="Dimethylamin: Stickstoff mit zwei Kohlenstoffen und einem Wasserstoff" caption="Dimethylamin (sekundär)" />
          <Mol smiles="CN(C)C" label="Trimethylamin: Stickstoff mit drei Kohlenstoffen" caption="Trimethylamin (tertiär)" />
        </MolRow>
        <p>
          Amine heißen primär, sekundär oder tertiär nach der Zahl der Kohlenstoffe am{" "}
          <em>Stickstoff</em>. (Bei den Alkoholen wurde am Kohlenstoff gezählt. Die Wörter sind
          dieselben, die Regel nicht.) Amine mit einem N–H bilden Wasserstoffbrücken, allerdings
          schwächere als Alkohole, weil Stickstoff weniger stark an Elektronen zieht als Sauerstoff.
        </p>

        <h2>Amine sind Basen</h2>
        <p>
          Das freie Elektronenpaar kann ein H⁺ aufnehmen. Das ist die Definition einer Base. Es
          entsteht ein positiv geladenes <strong>Ammonium-Ion</strong>, das zusammen mit dem
          negativen Ion der Säure ein Salz bildet.
        </p>
        <div className="formula">
          R–NH₂ + H⁺ ⇌ R–NH₃⁺
          <span className="note">ein Amin nimmt H⁺ von einer Säure auf und wird zum Ammonium-Ion</span>
        </div>
        <p>
          Kleine Amine riechen, und nicht angenehm: Trimethylamin ist der Geruch von Fisch, der
          nicht mehr frisch ist. Das erklärt die Zitronenscheibe zum Fisch. Die Säure des Safts
          macht aus dem Amin sein Salz. Ein Ion verdunstet nicht, und was die Nase nicht erreicht,
          riecht nicht.
        </p>
        <p>
          Derselbe Trick wird gezielt genutzt. Sehr viele Arzneistoffe sind Amine, und ein großes,
          überwiegend aus Kohlenwasserstoff bestehendes Molekül löst sich schlecht in Wasser. Als
          Salz löst es sich gut und ist haltbarer. Deshalb enden die Wirkstoffnamen auf einer
          Packung so oft auf „hydrochlorid“.
        </p>

        <h2>Amide: Stickstoff neben einem C=O</h2>
        <p>
          Sitzt der Stickstoff direkt an einem Carbonylkohlenstoff, ist die Gruppe ein{" "}
          <strong>Amid</strong>, und sie verhält sich ganz anders als ein Amin.
        </p>
        <MolRow>
          <Mol smiles="CC(N)=O" label="Ethanamid: ein C=O mit einem NH₂ am selben Kohlenstoff" caption="Ethanamid" />
          <Mol smiles="CC(=O)NC" label="N-Methylethanamid: ein C=O mit einem NH–CH₃ am selben Kohlenstoff" caption="N-Methylethanamid" />
          <Mol smiles="NC(N)=O" label="Harnstoff: ein C=O mit zwei NH₂-Gruppen" caption="Harnstoff" />
        </MolRow>
        <ul>
          <li>
            <strong>Ein Amid ist keine Base.</strong> Das freie Elektronenpaar des Stickstoffs wird
            zum elektronenarmen Carbonylkohlenstoff hingezogen und mit dem C=O geteilt. Für ein H⁺
            steht es nicht mehr zur Verfügung.
          </li>
          <li>
            <strong>Ein Amid ist eben und starr.</strong> Weil das freie Elektronenpaar geteilt wird,
            ist die Bindung zwischen C und N teilweise eine Doppelbindung. Sie dreht sich nicht, und
            die sechs Atome um sie herum liegen in einer Ebene.
          </li>
          <li>
            <strong>Amide haften aneinander.</strong> Das N–H gibt Wasserstoffbrücken, das C=O nimmt
            sie an. Ethanamid mit nur zwei Kohlenstoffen ist bei Raumtemperatur ein Feststoff.
          </li>
          <li>
            <strong>Amide halten.</strong> Wasser spaltet ein Amid weit langsamer als einen Ester.
            Ohne Säure, Base oder ein Enzym übersteht die Bindung Jahre.
          </li>
        </ul>
        <p>
          Starr, eben, mit kräftigen Wasserstoffbrücken und haltbar: Das sind die Eigenschaften
          eines guten Baustoffs, und genau dafür nutzt die Natur die Amidbindung. Die Bindung, die
          Aminosäuren zu Proteinen verknüpft, ist ein Amid, dort <strong>Peptidbindung</strong>{" "}
          genannt. Die Chemie hat die Idee im Nylon nachgeahmt. Auch Wöhlers Harnstoff ist ein Amid.
        </p>
        <div className="callout note">
          <span className="co-title">Amin oder Amid? Sieh auf den Nachbarn</span>
          <p>
            Such den Stickstoff und sieh dir den Kohlenstoff an, an dem er hängt. Hat dieser
            Kohlenstoff eine Doppelbindung zum Sauerstoff, ist die Gruppe ein Amid: neutral, starr,
            stabil. Wenn nicht, ist sie ein Amin: eine Base. Das Schmerzmittel Paracetamol enthält
            ein Amid, und das ist ein Grund, warum es sich nicht wie eine Base verhält.
          </p>
        </div>

        <h2>Ein Amid herstellen</h2>
        <p>
          Auf dem Papier entsteht ein Amid genauso wie ein Ester: Die Säure verliert ihr OH, das
          Amin verliert ein H von seinem Stickstoff, beide zusammen werden als Wasser frei, und der
          Carbonylkohlenstoff verbindet sich mit dem Stickstoff. Eine Reaktion, bei der sich zwei
          Moleküle verbinden und ein kleines Molekül frei wird, ist eine{" "}
          <strong>Kondensation</strong>. In der Praxis tun eine Säure und ein Amin zuerst, was Säure
          und Base immer tun: Sie bilden ein Salz. Das Amid entsteht erst bei starkem Erhitzen oder
          auf einem Umweg. Das Labor unten zeigt die Buchhaltung, die in beiden Fällen dieselbe ist.
        </p>
      </>
    ),
    lab: {
      title: "Säure plus Amin",
      intro: (
        <>
          <p>
            Wähle eine Carbonsäure und ein Amin. Das Labor markiert das OH, das abgespalten wird, und den
            Stickstoff, der einen Wasserstoff abgibt, verbindet die beiden Moleküle und zählt jedes
            Atom vorher und nachher.
          </p>
          <ul>
            <li>Verbinde Ethansäure und Methylamin. Welche drei Atome landen im Wassermolekül, und woher kam jedes?</li>
            <li>Prüf die Tabelle: Sind für jedes Element die Atome davor gleich den Atomen danach?</li>
            <li>Wechsle das Amin und behalte die Säure. Welcher Teil des Produktnamens ändert sich?</li>
            <li>Der Stickstoff des Produkts hat noch einen Wasserstoff. Könnte er mit einem zweiten Säuremolekül reagieren? Was bräuchte das Amin dafür?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was macht ein Amin zur Base?",
        choices: [
          "Sein Stickstoff trägt eine negative Ladung, die positive Ionen aus dem Wasser anzieht",
          "Es enthält eine OH-Gruppe",
          "Es gibt in Wasser H⁺ ab",
          "Das freie Elektronenpaar an seinem Stickstoff kann ein H⁺ aufnehmen",
        ],
        answer: 3,
        explain: "Stickstoff geht drei Bindungen ein und behält ein Elektronenpaar. Dieses Paar kann ein H⁺ binden, wodurch aus dem Amin ein Ammonium-Ion wird.",
      },
      {
        q: "Warum nimmt Zitronensaft den Fischgeruch weg?",
        choices: [
          "Die Säure macht aus dem riechenden Amin ein Salz, das nicht verdunstet",
          "Der Zitronenduft ist einfach stärker",
          "Die Säure verbrennt das Amin",
          "Zitronensaft löst das Öl des Fischs, und der Geruch wird zusammen mit ihm weggespült",
        ],
        answer: 0,
        explain: "Das Amin nimmt H⁺ auf und wird zum Ion. Ionen bleiben in der Flüssigkeit, also erreicht nichts die Nase.",
      },
      {
        q: "Trimethylamin, N(CH₃)₃, ist welche Art von Amin?",
        choices: ["Primär", "Sekundär", "Tertiär", "Es ist ein Amid"],
        answer: 2,
        explain: "Bei Aminen werden die Kohlenstoffe am Stickstoff gezählt: drei, also tertiär.",
      },
      {
        q: "Warum ist ein Amid keine Base, obwohl es Stickstoff enthält?",
        choices: [
          "Sein Stickstoff hat von vornherein kein freies Elektronenpaar",
          "Das freie Elektronenpaar des Stickstoffs wird mit dem benachbarten C=O geteilt und ist für ein H⁺ nicht frei",
          "Amide lösen sich nicht in Wasser",
          "Der Stickstoff im Amid geht vier Bindungen ein und trägt deshalb bereits eine positive Ladung, wie in einem Ammonium-Ion",
        ],
        answer: 1,
        explain: "Der Carbonylkohlenstoff hat Elektronenmangel und zieht das freie Elektronenpaar zu sich. Das macht auch die C–N-Bindung starr und die Gruppe eben.",
      },
      {
        q: "Welche Bindung hält die Aminosäuren eines Proteins zusammen?",
        choices: ["Eine Esterbindung", "Eine Etherbindung", "Eine Amidbindung, die Peptidbindung", "Eine Wasserstoffbrücke"],
        answer: 2,
        explain: "Die Säuregruppe der einen Aminosäure und die Aminogruppe der nächsten sind als Amid verknüpft. Wasserstoffbrücken helfen dann, die Kette zu falten, halten sie aber nicht zusammen.",
      },
    ],
  },
};

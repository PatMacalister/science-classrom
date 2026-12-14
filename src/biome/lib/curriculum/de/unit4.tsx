import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "genetic-drift": {
    Theory: () => (
      <>
        <h2>Evolution, über Allele definiert</h2>
        <p>
          Die meisten Gene gibt es in mehreren Varianten, den <strong>Allelen</strong>. Alle Allele
          aller Individuen einer Population bilden ihren <strong>Genpool</strong>, und der Anteil
          eines Allels an allen Kopien seines Gens ist seine <strong>Allelfrequenz</strong>
          (Allelhäufigkeit). Mit diesen Begriffen lässt sich Evolution genau fassen: Sie ist die
          Änderung der Allelfrequenzen einer Population über Generationen. Selektion ist eine Ursache.
          In dieser Lektion geht es um eine andere, bei der überhaupt kein Vorteil im Spiel ist.
        </p>

        <h2>Stichprobenfehler</h2>
        <p>
          Wirf eine faire Münze zehnmal, und du erhältst oft sechs- oder siebenmal Kopf; wirf sie
          zehntausendmal, und der Anteil liegt sehr nahe bei der Hälfte. Die nächste Generation einer
          Population ist eine Stichprobe aus den Allelen der jetzigen. Welche Individuen zufällig in
          einem Sturm umkommen, welche Keimzellen zufällig zusammentreffen, ist teils Zufall. In einer
          kleinen Population ist die Stichprobe klein, und die Allelfrequenzen springen von einer
          Generation zur nächsten. Diese zufällige Änderung heißt <strong>Gendrift</strong>.
        </p>
        <p>Vier Eigenschaften der Gendrift solltest du dir merken:</p>
        <ul>
          <li>Sie hat keine Richtung. Ein Allel wird ebenso wahrscheinlich häufiger wie seltener, gleichgültig, was es seinem Träger bringt.</li>
          <li>Sie ist in kleinen Populationen stark und in großen schwach.</li>
          <li>
            Sie endet mit <strong>Fixierung</strong> oder Verlust. Früher oder später erreicht ein Allel
            die Frequenz 1, und die anderen sind verschwunden, sofern Mutation oder Zuwanderung sie
            nicht zurückbringen.
          </li>
          <li>
            Sie entfernt Variation innerhalb einer Population und macht getrennte Populationen
            voneinander verschieden, denn jede driftet in ihre eigene Richtung.
          </li>
        </ul>
        <p>
          Für ein Allel ohne Wirkung auf die Fitness ist die Wahrscheinlichkeit, irgendwann fixiert zu
          werden, schlicht seine gegenwärtige Frequenz: Ein Allel bei 20 % setzt sich in 20 % der Fälle
          durch und verschwindet in 80 %. Der mittlere Anteil heterozygoter Individuen sinkt in jeder
          Generation um den Bruchteil 1/(2N):
        </p>
        <div className="formula">
          H<sub>t</sub> = H₀ · (1 − 1/(2N))<sup>t</sup>
          <span className="note">H: Anteil der Heterozygoten, N: Zahl der sich fortpflanzenden Individuen, t: Generationen. Bei N = 10 gehen je Generation 5 % der verbliebenen Variation verloren; bei N = 1.000 sind es 0,05 %</span>
        </div>

        <h2>Flaschenhälse</h2>
        <p>
          Wird eine Population eine Zeit lang auf wenige Individuen reduziert, tragen die Überlebenden
          nur einen Teil des ursprünglichen Genpools, und solange die Zahl niedrig ist, wirkt die Drift
          stark. Das ist der <strong>Flaschenhalseffekt</strong>. Der Verlust an Variation bleibt, lange
          nachdem sich die Zahlen erholt haben, denn neue Variation entsteht nur langsam durch
          Mutation.
        </p>
        <p>
          Nördliche See-Elefanten wurden wegen ihres Trans gejagt, bis in den 1890er-Jahren nur noch
          einige Dutzend auf einer mexikanischen Insel übrig waren. Unter Schutz haben sie sich auf
          weit über 150.000 erholt, doch ihre genetische Variation ist viel geringer als die des
          Südlichen See-Elefanten, der weniger stark bejagt wurde. Geparde zeigen ähnlich geringe
          Variation, was auf Flaschenhälse in ihrer ferneren Vergangenheit hindeutet.
        </p>

        <h2>Gründer</h2>
        <p>
          Dasselbe geschieht, wenn wenige Individuen eine neue Population begründen: auf einer Insel,
          in einem See oder in einer menschlichen Gemeinschaft, die unter sich heiratet. Die Gründer
          tragen eine kleine und nicht repräsentative Stichprobe von Allelen. Dieser
          <strong> Gründereffekt</strong> erklärt, warum manche seltenen Erbkrankheiten in bestimmten
          Gemeinschaften häufig sind. Auf dem pazifischen Atoll Pingelap ließen ein Taifun um 1775 und
          die Hungersnot danach etwa zwanzig Überlebende zurück. Einer von ihnen trug ein rezessives
          Allel für völlige Farbenblindheit (Achromatopsie). Heute haben mehrere Prozent der
          Inselbewohner diese Störung, gegenüber etwa 1 von 30.000 anderswo.
        </p>

        <h2>Drift und Selektion zusammen</h2>
        <p>
          Drift und Selektion wirken gleichzeitig. In einer großen Population setzt sich schon ein
          kleiner Vorteil durch, weil die Zufallssprünge winzig sind. In einer kleinen Population kann
          der Zufall die Selektion überstimmen: Ein nützliches Allel kann verloren gehen und ein leicht
          schädliches fixiert werden. Als Faustregel überwiegt die Drift, wenn der Selektionsvorteil
          kleiner ist als etwa 1/(2N). Das ist ein Grund, warum sehr kleine Populationen bedrohter
          Arten auch dann gefährdet sind, wenn ihr Lebensraum geschützt ist: Sie verlieren Variation,
          und schädliche rezessive Allele treffen durch Inzucht häufiger zusammen.
        </p>
        <div className="callout note">
          <span className="co-title">N ist nicht die Kopfzahl</span>
          <p>
            Für die Drift zählt, wie viele Individuen sich tatsächlich fortpflanzen und wie
            gleichmäßig sie beitragen. Eine Herde von 500, in der zehn Männchen alle Kälber zeugen,
            driftet wie eine viel kleinere Population. Diese <em>effektive Populationsgröße</em> liegt
            meist deutlich unter der gezählten.
          </p>
        </div>
        <p>
          Auf der Ebene der DNA macht ein großer Teil der Variation für die Fitness wenig oder keinen
          Unterschied. Der japanische Genetiker Motoo Kimura vertrat 1968 die Ansicht, die meisten
          Änderungen von DNA-Sequenzen im Lauf der Zeit gingen deshalb auf Drift und nicht auf
          Selektion zurück. Diese <em>Neutrale Theorie</em> ist die Grundlage der molekularen Uhr aus
          der letzten Einheit: Neutrale Änderungen häufen sich mit ungefähr gleichbleibender Rate an.
        </p>
      </>
    ),
    lab: {
      title: "Zwanzig Populationen, ein Allel",
      intro: (
        <>
          <p>
            Zwanzig getrennte Populationen gleicher Größe starten mit derselben Frequenz des Allels A.
            In jeder Generation zieht das Labor die 2N Genkopien der nächsten Generation zufällig aus
            der jetzigen; sonst wirkt nichts. Das linke Diagramm verfolgt A in jeder Population über
            200 Generationen. Das rechte zeigt den mittleren Anteil der Heterozygoten über alle zwanzig,
            mit dem erwarteten Rückgang als gestrichelter Linie. Der Flaschenhals-Schalter verkleinert
            jede Population ab Generation 50 für fünf Generationen auf fünf Individuen. Die Läufe sind
            nummeriert und lassen sich wiederholen.
          </p>
          <ul>
            <li>Vergleiche N = 10 mit N = 500. Bis zu welcher Generation hat die Hälfte der Populationen ein Allel verloren?</li>
            <li>In wie vielen der zwanzig Populationen wird A bei N = 25 und einer Anfangsfrequenz von 0,2 fixiert? Zieh mehrere neue Läufe und bilde den Mittelwert.</li>
            <li>Stell N = 500 ein und schalte den Flaschenhals ein. Was bewirken fünf Generationen mit fünf Individuen?</li>
            <li>Ändert sich die mittlere Frequenz über alle zwanzig Populationen stark, auch wenn sich jede einzelne stark ändert?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist Gendrift?",
        choices: [
          "Die Wanderung von Allelen zwischen Populationen durch Zuwanderer",
          "Eine Änderung der Allelfrequenzen, weil besser angepasste Individuen mehr Nachkommen haben",
          "Das Auftreten neuer Allele durch Fehler beim Kopieren der DNA",
          "Eine zufällige Änderung der Allelfrequenzen von einer Generation zur nächsten",
        ],
        answer: 3,
        explain:
          "Drift ist ein Stichprobenfehler: Die Allele der nächsten Generation sind eine Zufallsstichprobe der jetzigen. Sie braucht keinen Fitnessunterschied.",
      },
      {
        q: "In welcher Population ändert die Drift die Allelfrequenzen am schnellsten?",
        choices: [
          "In einer mit 20 sich fortpflanzenden Individuen",
          "In einer mit 2.000 sich fortpflanzenden Individuen",
          "In einer mit 200.000 sich fortpflanzenden Individuen",
          "In allen gleich schnell, da der Zufall nicht von der Größe abhängt",
        ],
        answer: 0,
        explain:
          "Je kleiner die Stichprobe, desto größer die Zufallsabweichung. Die Heterozygotie sinkt je Generation um etwa 1/(2N): 2,5 % bei N = 20, 0,025 % bei N = 2.000.",
      },
      {
        q: "Ein neutrales Allel hat in einer Population die Frequenz 0,1. Mit welcher Wahrscheinlichkeit fixiert die Drift es irgendwann?",
        choices: [
          "0 %, da seltene Allele am Ende immer verloren gehen",
          "50 %, da es nur steigen oder fallen kann",
          "10 %, so viel wie seine gegenwärtige Frequenz",
          "100 %, wenn genug Zeit vergeht",
        ],
        answer: 2,
        explain:
          "Ohne Selektion hat jede Genkopie dieselbe Chance, zum Vorfahren aller späteren Kopien zu werden. Ein Allel, das 10 % der Kopien stellt, gewinnt in 10 % der Fälle.",
      },
      {
        q: "Nördliche See-Elefanten zählen wieder über 150.000 Tiere, haben aber sehr wenig genetische Variation. Warum?",
        choices: [
          "Große Populationen verlieren Variation immer schnell",
          "Die Jagd ließ nur einige Dutzend Tiere übrig, und im Flaschenhals verlorene Variation kehrt nur langsam zurück",
          "Robben mutieren seltener als andere Säugetiere",
          "Die Selektion hat alle Allele bis auf die besten entfernt",
        ],
        answer: 1,
        explain:
          "Die Zahl kann sich in Jahrzehnten erholen. Verlorene Allele kommen nur durch neue Mutation zurück, und das dauert Tausende Generationen.",
      },
      {
        q: "Auf Pingelap ist völlige Farbenblindheit weit häufiger als anderswo. Wie lautet die übliche Erklärung?",
        choices: [
          "Farbenblindheit ist auf einer Tropeninsel ein Vorteil",
          "Ein Gründereffekt: Einer der wenigen Überlebenden eines Taifuns trug das Allel",
          "Das grelle Sonnenlicht auf dem Atoll erzeugt dieselbe Mutation in jeder Generation neu",
          "Zuwanderer bringen das Allel ständig vom Festland mit",
        ],
        answer: 1,
        explain:
          "Unter etwa zwanzig Überlebenden bedeutet ein Träger eine hohe Anfangsfrequenz. Die Störung verbreitete sich mit den Nachkommen. Es war Zufall, kein Vorteil.",
      },
    ],
  },

  /* ================================================================ */
  "hardy-weinberg": {
    Theory: () => (
      <>
        <h2>Ein Rätsel aus dem Jahr 1908</h2>
        <p>
          Nach der Wiederentdeckung der mendelschen Regeln meinten manche Biologen, ein dominantes
          Allel müsse sich von selbst in einer Population ausbreiten, bis drei Viertel aller Individuen
          es zeigen. Der englische Mathematiker G. H. Hardy und der deutsche Arzt Wilhelm Weinberg
          zeigten 1908 unabhängig voneinander, dass das falsch ist. Vererbung allein ändert nichts.
          Dominanz beschreibt, wie sich ein Allel im Heterozygoten zeigt, und hat nichts damit zu tun,
          wie oft es weitergegeben wird.
        </p>

        <h2>Von Allelfrequenzen zu Genotypfrequenzen</h2>
        <p>
          Nimm ein Gen mit zwei Allelen, <em>A</em> und <em>a</em>. Die Frequenz von <em>A</em> im
          Genpool heiße <em>p</em>, die von <em>a</em> heiße <em>q</em>. Andere Allele gibt es nicht,
          also gilt
        </p>
        <div className="formula">p + q = 1</div>
        <p>
          Bei zufälliger Paarung gleicht das Entstehen der nächsten Generation dem zufälligen Ziehen
          zweier Allele aus dem Pool. Die Chance, zweimal <em>A</em> zu ziehen, ist <em>p · p</em>;
          zweimal <em>a</em>, <em>q · q</em>; je eines, in beliebiger Reihenfolge, <em>2 · p · q</em>:
        </p>
        <div className="formula">
          p² + 2pq + q² = 1
          <span className="note">p²: Anteil der AA-Individuen, 2pq: Anteil der Aa, q²: Anteil der aa</span>
        </div>
        <p>
          Zählst du die Allele dieser neuen Generation, erhältst du wieder <em>p</em> und <em>q</em>.
          Die Allelfrequenzen ändern sich nicht, und die Genotypfrequenzen stellen sich nach einer
          einzigen Generation zufälliger Paarung auf diese Werte ein. Dieser Zustand ist das
          <strong> Hardy-Weinberg-Gleichgewicht</strong>.
        </p>

        <h2>Die fünf Bedingungen</h2>
        <p>Das Gleichgewicht gilt nur dann exakt, wenn:</p>
        <ol>
          <li>die Population sehr groß ist (keine Gendrift);</li>
          <li>die Paarung in Bezug auf das Gen zufällig erfolgt (Panmixie);</li>
          <li>keine Selektion wirkt: Alle Genotypen überleben und vermehren sich gleich gut;</li>
          <li>keine Mutation auftritt;</li>
          <li>keine Wanderung stattfindet (kein Genfluss).</li>
        </ol>
        <p>
          Keine wirkliche Population erfüllt alle fünf. Genau darum geht es. Die Gleichung ist ein
          <strong> Nullmodell</strong>: Sie beschreibt, was man sähe, wenn keine Evolutionskraft wirkte.
          Weichen die Genotypzahlen einer wirklichen Population davon ab, ist mindestens eine Bedingung
          verletzt, und die Richtung der Abweichung gibt einen Hinweis, welche. Hardy-Weinberg ist für
          die Populationsgenetik, was der Trägheitssatz für die Mechanik ist. Ein Körper, auf den keine
          Kraft wirkt, behält seine Geschwindigkeit, und niemand schließt daraus, dass es keine Kräfte
          gibt.
        </p>

        <h2>Die Anwendung: Wie häufig sind Überträger?</h2>
        <p>
          Bei einer rezessiven Erbkrankheit sind nur die <em>aa</em>-Individuen erkennbar. Ihr Anteil
          ist <em>q²</em>, also ist <em>q</em> die Wurzel daraus, und der Anteil gesunder Überträger
          folgt als <em>2pq</em>. Mukoviszidose betrifft in Bevölkerungen europäischer Herkunft etwa 1
          von 2.500 Neugeborenen:
        </p>
        <div className="formula">
          q² = 1/2500 = 0,0004 &nbsp;→&nbsp; q = 0,02 &nbsp;→&nbsp; 2pq = 2 · 0,98 · 0,02 ≈ 0,039
          <span className="note">etwa jeder 25. Mensch trägt eine Kopie, ohne krank zu sein</span>
        </div>
        <p>
          Das erklärt, warum sich seltene rezessive Allele so hartnäckig halten. Ist <em>q</em> klein,
          sitzen fast alle Kopien des Allels in Heterozygoten, wo die Selektion sie nicht sehen kann.
          Hier kommen auf jeden Betroffenen etwa hundert Überträger.
        </p>

        <h2>Eine Population prüfen</h2>
        <p>
          Wo sich alle drei Genotypen unterscheiden lassen, kann man das Modell prüfen. Zähle die
          Genotypen, berechne <em>p</em> aus den Zahlen, bestimme die erwarteten Anzahlen und
          vergleiche. In einer Stichprobe von 1.000 Menschen, deren MN-Blutgruppe bestimmt wurde,
          könnte man zum Beispiel 298 MM, 489 MN und 213 NN finden. Das ergibt
          <em> p</em> = (2 · 298 + 489)/2000 = 0,5425 und erwartete Anzahlen von 294, 496 und 209,
          eine gute Übereinstimmung.
        </p>
        <p>
          Ein Mangel an Heterozygoten deutet auf Inzucht oder auf eine Stichprobe, die aus getrennten
          Populationen gemischt ist; ein Überschuss kann bedeuten, dass Heterozygote besser überleben.
          Der bekannteste Fall ist das Sichelzellallel. In Malariagebieten sind Menschen mit einer
          Kopie teilweise vor der Krankheit geschützt, während Menschen mit zwei Kopien an
          Sichelzellanämie leiden. Die Selektion zugunsten der Heterozygoten hält beide Allele in der
          Population.
        </p>
        <div className="callout note">
          <span className="co-title">Was eine gute Übereinstimmung nicht beweist</span>
          <p>
            Übereinstimmung mit den Hardy-Weinberg-Anteilen zeigt nicht, dass keine Evolution
            stattfindet. Die Prüfung vergleicht Genotypen innerhalb einer Generation und ist nicht sehr
            empfindlich; schwache Selektion oder langsame Drift können wirken, ohne die Anteile
            merklich zu stören. Um Evolution zu sehen, muss man Allelfrequenzen über Generationen
            vergleichen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Bring es aus dem Gleichgewicht",
      intro: (
        <>
          <p>
            Ein Gen, zwei Allele, eine praktisch unendlich große Population mit zufälliger Paarung. Die
            Balken zeigen die drei Genotypfrequenzen in der gewählten Generation, das mittlere Diagramm
            verfolgt p über hundert Generationen, und das rechte zeigt die Hardy-Weinberg-Kurven p²,
            2pq und q² mit dem gegenwärtigen Zustand. Stehen alle Kräfte auf null, bleibt die
            Population, wo du sie hinsetzt. Schalte dann Selektion gegen einen Genotyp ein (seine
            Fitness wird 1 − s), Zuwanderung aus einer Nachbarpopulation mit p = 0,1 oder Mutation von
            A nach a.
          </p>
          <ul>
            <li>Stell p ohne Kräfte auf mehrere Werte und geh durch die Generationen. Ändert sich etwas?</li>
            <li>Bei welchem p ist der Anteil der Heterozygoten am größten, und wie groß ist er?</li>
            <li>Selektiere mit s = 1 gegen aa (eine tödliche rezessive Erbkrankheit), ausgehend von p = 0,5. Wie schnell sinkt q anfangs, wie schnell nach 50 Generationen? Warum wird es langsamer?</li>
            <li>Selektiere gegen die Heterozygoten und starte knapp über und knapp unter p = 0,5. Was geschieht?</li>
            <li>Vergleiche das Tempo der Mutation in der höchsten Einstellung mit schwacher Selektion (s = 0,05).</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Eine rezessive Erbkrankheit betrifft 1 von 2.500 Neugeborenen. Wie groß ist, Hardy-Weinberg-Gleichgewicht vorausgesetzt, die Frequenz q des rezessiven Allels?",
        answer: 0.02,
        unit: "",
        tolerancePct: 1,
        hint: "Betroffene sind aa, mit der Frequenz q². Zieh die Wurzel aus 1/2500.",
        explain: "q² = 1/2500 = 0,0004, also q = √0,0004 = 0,02. Zwei von hundert Genkopien sind das rezessive Allel.",
      },
      {
        prompt:
          "Welcher Anteil der Bevölkerung ist bei derselben Krankheit (q = 0,02) heterozygoter Überträger? Gib die Antwort als Dezimalbruch an.",
        answer: 0.0392,
        unit: "",
        tolerancePct: 1,
        hint: "Überträger sind Aa, mit der Frequenz 2pq, und p = 1 − q.",
        explain: "p = 0,98, also 2pq = 2 × 0,98 × 0,02 = 0,0392, etwa jeder 25. Auf einen Betroffenen kommen rund 98 Überträger.",
      },
      {
        prompt:
          "In einer Population von 500 Schnecken hat das Allel A für ein gebändertes Gehäuse die Frequenz 0,7. Wie viele heterozygote Schnecken sagt die Hardy-Weinberg-Gleichung voraus?",
        answer: 210,
        unit: "Schnecken",
        tolerancePct: 1,
        hint: "Anteil der Heterozygoten = 2pq mit q = 0,3. Multipliziere mit der Populationsgröße.",
        explain: "2 × 0,7 × 0,3 = 0,42, und 0,42 × 500 = 210 Schnecken. Der Rest: 245 AA und 45 aa.",
      },
    ],
    quiz: [
      {
        q: "Was besagt das Hardy-Weinberg-Gesetz?",
        choices: [
          "Dominante Allele breiten sich aus, bis drei Viertel der Population sie zeigen",
          "Ohne Evolutionskräfte bleiben Allel- und Genotypfrequenzen von Generation zu Generation gleich",
          "Jede Population verliert auf lange Sicht ihre rezessiven Allele",
          "Allelfrequenzen ändern sich in natürlichen Populationen nie",
        ],
        answer: 1,
        explain:
          "Vererbung allein mischt die Allele neu, ohne ihre Frequenzen zu ändern. Für eine Änderung braucht es Drift, Selektion, Mutation, Wanderung oder nicht zufällige Paarung.",
      },
      {
        q: "Die Frequenz des Allels A ist p = 0,6. Welcher Anteil der Population ist im Gleichgewicht heterozygot?",
        choices: ["0,16", "0,24", "0,36", "0,48"],
        answer: 3,
        explain: "q = 0,4, also 2pq = 2 × 0,6 × 0,4 = 0,48. Die beiden anderen Anteile sind p² = 0,36 und q² = 0,16.",
      },
      {
        q: "Warum verwenden Biologen eine Gleichung, deren Bedingungen keine wirkliche Population erfüllt?",
        choices: [
          "Als Nullmodell: Abweichungen davon zeigen, dass eine Evolutionskraft wirkt",
          "Weil sie für alle Tierpopulationen exakt gilt, wenn auch nicht für die von Pflanzen",
          "Weil sie vorhersagt, welche Allele die Selektion begünstigen wird",
          "Weil sie beweist, dass Populationen nicht evolvieren",
        ],
        answer: 0,
        explain:
          "Sie spielt die Rolle, die der Trägheitssatz in der Physik spielt. Sie sagt, was geschieht, wenn nichts wirkt, damit man eine Abweichung bemerken und messen kann.",
      },
      {
        q: "Warum entfernt die Selektion ein seltenes, schädliches rezessives Allel so langsam?",
        choices: [
          "Rezessive Allele mutieren schneller zurück, als sie entfernt werden",
          "Seltene Allele sind durch Gendrift geschützt",
          "Fast alle seine Kopien stecken in gesunden Heterozygoten, wo die Selektion nicht an ihnen angreifen kann",
          "Selektion wirkt nur auf dominante Allele",
        ],
        answer: 2,
        explain:
          "Bei q = 0,02 sind nur 0,04 % der Menschen aa, aber fast 4 % Überträger. Das Allel liegt dort verborgen, wo es nicht schadet.",
      },
      {
        q: "Eine Stichprobe passt gut zu den Hardy-Weinberg-Anteilen. Was kannst du schließen?",
        choices: [
          "An diesem Gen ist keine starke Störung sichtbar, schwache Kräfte können aber wirken",
          "Die Population hat sich mit Sicherheit seit vielen Generationen an keinem Gen verändert",
          "Die Population ist mit Sicherheit unendlich groß",
          "Die Allele dieses Gens haben keine Wirkung auf das Lebewesen",
        ],
        answer: 0,
        explain:
          "Die Prüfung ist eine Momentaufnahme einer Generation und nicht sehr empfindlich. Evolution zeigt sich in Allelfrequenzen, die sich mit der Zeit ändern.",
      },
    ],
  },

  /* ================================================================ */
  speciation: {
    Theory: () => (
      <>
        <h2>Was ist eine Art?</h2>
        <p>
          Die meistverwendete Definition ist der <strong>biologische Artbegriff</strong>, den Ernst Mayr
          1942 in seine heutige Form brachte. Eine Art ist eine Gruppe von Populationen, deren
          Mitglieder sich in der Natur miteinander fortpflanzen und fruchtbare Nachkommen haben können
          und die von anderen solchen Gruppen reproduktiv isoliert ist. Pferd und Esel sind nach
          diesem Maßstab getrennte Arten: Sie können ein Maultier zeugen, aber das Maultier ist
          unfruchtbar.
        </p>
        <p>
          Die Definition hat Grenzen, und die Biologie kennt sie. Sie lässt sich weder auf Lebewesen
          anwenden, die sich ungeschlechtlich vermehren, etwa Bakterien, noch auf Fossilien. Viele gute
          Arten, vor allem Pflanzen, bastardieren hin und wieder. Und da die Artbildung allmählich
          verläuft, gibt es Paare, die auf halbem Weg stehen. In der Praxis erkennt man Arten auch an
          Gestalt, Ökologie und DNA. Dass es Grenzfälle gibt, ist genau das, was man erwartet, wenn
          Arten auseinander hervorgehen.
        </p>

        <h2>Genfluss hält eine Art zusammen</h2>
        <p>
          Zuwanderer, die sich in ihrer neuen Population fortpflanzen, bringen Allele mit. Dieser
          <strong> Genfluss</strong> hält die Populationen einer Art ähnlich; schon wenige Zuwanderer
          pro Generation genügen, damit sie nicht weit auseinanderdriften. Artbildung setzt deshalb
          voraus, dass der Genfluss unterbrochen oder stark vermindert wird.
        </p>

        <h2>Allopatrische Artbildung: durch Geografie getrennt</h2>
        <p>
          Der häufigste Weg beginnt mit einer geografischen Schranke: Ein Gebirge hebt sich, ein Fluss
          verlagert sein Bett, der Meeresspiegel ändert sich, einige Individuen erreichen eine Insel.
          Von da an entwickeln sich die beiden Populationen unabhängig. Verschiedene Mutationen treten
          auf, die Gendrift geht verschiedene Wege, und die Selektion unterscheidet sich, wenn es die
          Lebensräume tun. Hält die Trennung lange genug an, können sich die beiden nicht mehr
          erfolgreich kreuzen, wenn sie sich wieder begegnen. Das ist <strong>allopatrische
          Artbildung</strong>.
        </p>
        <p>
          Die Landenge von Panama schloss sich vor etwa drei Millionen Jahren und teilte das tropische
          Meer. Knallkrebse der pazifischen und der karibischen Seite bilden heute Paare von
          Schwesterarten, jede mit ihrem Gegenstück jenseits des Landes näher verwandt als mit ihren
          Nachbarn, und die Partner eines Paares paaren sich im Labor kaum noch miteinander.
        </p>

        <h2>Adaptive Radiation</h2>
        <p>
          Wo ein Gründer einen Ort mit vielen ungenutzten Lebensweisen erreicht, können aus einer Art
          in kurzer Zeit viele werden. Aus einem einzigen Vorfahren, der vor zwei bis drei Millionen
          Jahren die Galápagos-Inseln erreichte, sind etwa achtzehn Arten von Darwinfinken
          hervorgegangen, mit Schnäbeln zum Samenknacken, zum Stochern in Kaktusblüten und zum
          Insektenfang. Der Victoriasee, der vor etwa 15.000 Jahren trocken lag, beherbergt rund 500
          Buntbarscharten, die es nirgends sonst gibt.
        </p>

        <h2>Ohne geografische Schranke</h2>
        <p>
          Artbildung im selben Gebiet, <strong>sympatrische Artbildung</strong>, ist schwieriger, weil
          der Genfluss ihr entgegenwirkt, kommt aber vor. Bei Pflanzen kann sie auf einen Schlag durch
          <strong> Polyploidie</strong> geschehen: Eine Verdopplung des Chromosomensatzes ergibt eine
          Pflanze, die sich mit ihren Eltern nicht mehr rückkreuzen lässt. Zwei Arten des Bocksbarts
          (<em>Tragopogon</em>) entstanden so im 20. Jahrhundert im Nordwesten der USA aus dort
          eingeschleppten europäischen Arten. Bei Tieren kann ein Wirtswechsel den Vorgang anstoßen:
          Manche nordamerikanischen Weißdornfliegen gingen im 19. Jahrhundert auf Apfelbäume über, und
          die beiden Rassen pflanzen sich heute zu verschiedenen Zeiten fort.
        </p>

        <h2>Was Arten getrennt hält</h2>
        <table>
          <thead>
            <tr>
              <th>Schranke</th>
              <th>Wie sie wirkt</th>
              <th>Beispiel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Lebensraum</td><td>die beiden begegnen sich nie</td><td>eine lebt im Kronendach, eine am Boden</td></tr>
            <tr><td>Zeit</td><td>sie pflanzen sich zu verschiedenen Zeiten fort</td><td>Frösche, die im frühen und im späten Frühjahr rufen</td></tr>
            <tr><td>Verhalten</td><td>Signale werden nicht erkannt</td><td>Vogelgesang, Blinkmuster von Leuchtkäfern</td></tr>
            <tr><td>Mechanisch oder gametisch</td><td>Paarung oder Befruchtung misslingt</td><td>Pollen, der auf fremder Narbe nicht auskeimt</td></tr>
            <tr><td>Sterblichkeit oder Unfruchtbarkeit der Bastarde</td><td>Hybride sterben früh oder können sich nicht fortpflanzen</td><td>das Maultier</td></tr>
          </tbody>
        </table>
        <p>
          Die ersten vier wirken vor der Befruchtung (präzygotisch), die letzte danach (postzygotisch).
        </p>

        <h2>Wenn sie sich wieder begegnen</h2>
        <p>Kommen getrennte Populationen wieder in Kontakt, sind drei Ausgänge möglich:</p>
        <ul>
          <li><strong>Verschmelzung.</strong> Geht es den Hybriden so gut wie ihren Eltern, fließen die Gene frei, und die Unterschiede verblassen.</li>
          <li>
            <strong>Eine stabile Hybridzone.</strong> Geht es den Hybriden etwas schlechter, kann sich
            ein schmaler Mischgürtel halten. Die ganz schwarze Rabenkrähe Westeuropas und die
            grau-schwarze Nebelkrähe des Ostens treffen in einer solchen Zone aufeinander, die in
            Deutschland ungefähr der Elbe folgt und nirgends mehr als etwa 150 km breit ist.
          </li>
          <li>
            <strong>Vollendete Artbildung.</strong> Scheitern die Hybriden, hinterlassen Individuen,
            die die Paarung mit der anderen Form meiden, mehr Nachkommen, und die Selektion verstärkt
            die Schranken vor der Befruchtung. Das nennt man <em>Verstärkung</em> (Reinforcement).
          </li>
        </ul>
        <div className="callout note">
          <span className="co-title">Wie lange dauert das?</span>
          <p>
            Eine feste Zeit gibt es nicht. Eine polyploide Pflanzenart kann in einer Generation
            entstehen; die Buntbarsche des Victoriasees brauchten höchstens etwa 15.000 Jahre; viele Vogel- und
            Säugetierpaare brauchten eine Million Jahre Trennung oder mehr. Artbildung ist meist ein
            Nebenprodukt davon, dass Populationen getrennte Wege gehen. Einen Drang dazu gibt es nicht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Getrennt und wieder vereint",
      intro: (
        <>
          <p>
            Zwei Populationen leben in benachbarten Tälern. Eine Schranke hält Zuwanderer für die
            gewählte Zeit zurück; dann fällt sie. Das Merkmal jeder Population wird zum Optimum ihres
            Tals gezogen, Zuwanderer ziehen die beiden zusammen, und solange wenige hinübergelangen,
            sammeln sich genetische Unverträglichkeiten an, die die Fitness der Hybriden senken.
            Nachdem die Schranke gefallen ist, können Gene nur so gut fließen, wie Hybride überleben.
            Das ist ein Spielzeugmodell: Alle Raten darin sind zur Veranschaulichung erfunden und
            so gewählt, dass man sieht, wie die Teile zusammenwirken; kein wirkliches Artenpaar wird
            simuliert.
          </p>
          <ul>
            <li>Das Labor beginnt mit einer langen Trennung, und die Anzeige nennt das Ergebnis: zwei Arten. Drück die beiden anderen Beispiele. Was hat jedes verändert, und wie endet es?</li>
            <li>Lass die Schranke vollständig und den Unterschied der Lebensräume bei 3,0. Wie lange muss die Trennung dauern, damit die beiden danach getrennt bleiben?</li>
            <li>Verringere bei 20.000 Generationen Trennung die Stärke der Schranke Schritt für Schritt. Wie durchlässig darf sie sein, ehe die Artbildung scheitert?</li>
            <li>Mach die Lebensräume bei vollständiger Schranke gleich. Können die Populationen trotzdem getrennte Arten werden? Was treibt die Artbildung dann an?</li>
            <li>Eine Hybridzone endet mit einer Hybridfitness zwischen 0,2 und 0,8. Bei welchen Unterschieden der Lebensräume hält sie sich, und was sähe man im Gelände?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was macht zwei Populationen nach dem biologischen Artbegriff zu getrennten Arten?",
        choices: [
          "Sie sehen deutlich verschieden aus",
          "Sie leben in verschiedenen Ländern oder sogar auf verschiedenen Kontinenten",
          "Sie pflanzen sich in der Natur nicht miteinander fort und haben keine fruchtbaren gemeinsamen Nachkommen",
          "Sie haben unterschiedlich viele Individuen",
        ],
        answer: 2,
        explain:
          "Das Kriterium ist die reproduktive Isolation. Das Aussehen kann in beide Richtungen täuschen: Manche Arten sehen gleich aus, und manche sehr verschieden aussehenden Formen gehören zu einer Art.",
      },
      {
        q: "Warum wirkt Genfluss der Artbildung entgegen?",
        choices: [
          "Er bringt schädliche Mutationen in beide Populationen",
          "Er mischt die Genpools immer wieder, sodass sich keine Unterschiede aufbauen können",
          "Er verkleinert beide Populationen",
          "Er lässt die Selektion in jeder einzelnen Population in genau dieselbe Richtung wirken",
        ],
        answer: 1,
        explain:
          "Zuwanderer, die sich fortpflanzen, tragen Allele hinüber. Solange genug von ihnen das tun, bleiben die Populationen ein Genpool.",
      },
      {
        q: "Knallkrebse beiderseits der Landenge von Panama bilden Paare von Schwesterarten. Welche Art der Artbildung ist das?",
        choices: [
          "Sympatrische Artbildung durch Polyploidie innerhalb eines gemeinsamen Lebensraums",
          "Adaptive Radiation auf einer Insel",
          "Artbildung durch Hybridisierung",
          "Allopatrische Artbildung nach dem Entstehen einer geografischen Schranke",
        ],
        answer: 3,
        explain:
          "Die Landbrücke teilte jede Ausgangspopulation in eine pazifische und eine karibische Hälfte, die sich dann etwa drei Millionen Jahre getrennt entwickelten.",
      },
      {
        q: "Pferd und Esel können ein Maultier zeugen, das unfruchtbar ist. Was für eine Schranke ist das?",
        choices: [
          "Eine postzygotische Schranke: Der Hybride kann sich nicht fortpflanzen",
          "Eine präzygotische Schranke: Die beiden erkennen einander nicht",
          "Eine Lebensraumschranke: Die beiden begegnen sich nie",
          "Eine zeitliche Schranke: Die beiden pflanzen sich zu verschiedenen Jahreszeiten fort",
        ],
        answer: 0,
        explain:
          "Die Befruchtung gelingt, und ein gesundes Tier wächst heran, aber es kann keine Gene weitergeben. Die Schranke wirkt, nachdem die Zygote entstanden ist.",
      },
      {
        q: "Zwei Populationen begegnen sich nach langer Trennung wieder, und ihre Hybriden sind ebenso fruchtbar und gesund wie die Eltern. Was ist der wahrscheinliche Ausgang?",
        choices: [
          "Verstärkung: Die Schranken vor der Befruchtung werden mit der Zeit stärker",
          "Eine schmale, stabile Hybridzone",
          "Beide Populationen sterben aus",
          "Verschmelzung: Die Unterschiede verblassen, weil die Gene frei fließen",
        ],
        answer: 3,
        explain:
          "Ohne Nachteil für die Hybriden hält nichts die Genpools auseinander. Sie verschmelzen, und die Trennung hinterlässt keine bleibende Spur.",
      },
    ],
  },
};

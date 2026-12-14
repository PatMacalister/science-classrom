import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "reading-trees": {
    Theory: () => (
      <>
        <h2>Was ein Stammbaum zeigt</h2>
        <p>
          Ein <strong>Stammbaum</strong> (phylogenetischer Baum) ist eine Hypothese über Abstammung.
          Seine Teile haben einfache Bedeutungen:
        </p>
        <ul>
          <li>Die <strong>Spitzen</strong> sind die verglichenen Arten oder Gruppen, meist heute lebende.</li>
          <li>
            Jeder <strong>Knoten</strong> (Verzweigungspunkt) steht für eine Population, die sich in
            zwei aufspaltete: den letzten gemeinsamen Vorfahren von allem, was aus ihm herauswächst.
          </li>
          <li>Die <strong>Wurzel</strong> ist der gemeinsame Vorfahr aller Spitzen des Baums.</li>
          <li>
            Zwei Äste, die demselben Knoten entspringen, sind <strong>Schwestergruppen</strong>:
            einander die nächsten Verwandten.
          </li>
        </ul>
        <p>
          Verwandtschaft bedeutet nur eines: wie kurz es her ist, dass zwei Spitzen zuletzt einen
          gemeinsamen Vorfahren hatten. Der letzte gemeinsame Vorfahr von Forelle und Mensch lebte vor
          etwa 430 Millionen Jahren, der von Frosch und Mensch vor etwa 350 Millionen Jahren. Frösche
          sind also mit Menschen näher verwandt als
          mit Forellen, wie immer sie aussehen.
        </p>

        <h2>Drei Arten, einen Baum falsch zu lesen</h2>
        <div className="callout warn">
          <span className="co-title">Häufige Fehler</span>
          <p>
            <strong>An den Spitzen entlanglesen.</strong> Die Reihenfolge der Spitzen auf dem Blatt
            trägt keine Information. Jeder Knoten lässt sich drehen wie ein Mobile an der Decke, ohne
            dass sich der Baum ändert. Zwei nebeneinander gezeichnete Spitzen müssen keine nahen
            Verwandten sein. Es zählt allein das Verzweigungsmuster.
          </p>
          <p>
            <strong>Eine Stufenleiter des Fortschritts sehen.</strong> Keine lebende Art ist
            &bdquo;niedriger&ldquo; oder &bdquo;ursprünglicher&ldquo; als eine andere. Ein Neunauge ist
            kein Vorfahr der Forelle; beide sind lebende Arten mit genauso viel Evolution hinter sich
            wie du. Eine Linie, die früh abzweigte, hat seither nicht aufgehört, sich zu verändern.
          </p>
          <p>
            <strong>Eine Spitze für einen Vorfahren halten.</strong> Vorfahren sitzen an den Knoten,
            und sie sind meist unbekannt und ausgestorben. Der Mensch stammt nicht vom Schimpansen ab:
            Die beiden Spitzen teilen einen Knoten.
          </p>
        </div>

        <h2>Kladen</h2>
        <p>
          Eine <strong>Klade</strong> (ein Monophylum, eine geschlossene Abstammungsgemeinschaft) ist
          ein Vorfahr mit <em>allen</em> seinen Nachkommen: ein ganzer Ast, mit einem einzigen Schnitt
          vom Baum getrennt. Säugetiere sind eine Klade, ebenso Vögel und Insekten. Die moderne
          Systematik versucht, nur Kladen zu benennen.
        </p>
        <p>
          Manche vertraute Gruppe besteht die Probe nicht. Krokodile haben mit den Vögeln einen jüngeren
          gemeinsamen Vorfahren als mit den Eidechsen, also sind die &bdquo;Reptilien&ldquo; nur dann eine
          Klade, wenn man die Vögel dazuzählt. Ebenso ist ein Lungenfisch mit dir näher verwandt als
          mit einer Forelle, also sind die &bdquo;Fische&ldquo; keine Klade, solange nicht alle
          Landwirbeltiere dazugehören. Im Alltag bleiben solche Gruppen nützlich. Sie beschreiben eine
          Lebensweise, und einen Ast des Baums bezeichnen sie nicht.
        </p>

        <h2>Wie Stammbäume erstellt werden</h2>
        <p>
          Ähnlichkeit allein genügt nicht, denn sie hat zwei Quellen, die in die Irre führen.
          Konvergenz macht nicht verwandte Arten ähnlich, wie bei Hai und Delfin. Und Merkmale, die von
          weit zurück ererbt sind, teilen viele Gruppen, sodass sie nichts über die Verzweigung
          innerhalb der Gruppe sagen: Eine Wirbelsäule zu haben verrät nicht, ob die Maus der Eidechse oder dem
          Frosch nähersteht.
        </p>
        <p>
          Was zählt, sind <strong>gemeinsame abgeleitete Merkmale</strong>: Neuerungen, die bei einem
          Vorfahren entstanden und an alle seine Nachkommen weitergegeben wurden. Haare kennzeichnen
          die Säugetiere. Ein Ei mit Amnion, einer Hülle, mit der es sich an Land entwickeln kann,
          kennzeichnet die Gruppe aus Reptilien, Vögeln und Säugetieren. Um zu entscheiden, welcher
          Zustand eines Merkmals der neue ist, vergleicht man einen entfernteren Verwandten, die
          <strong> Außengruppe</strong>.
        </p>
        <p>
          Unter den möglichen Bäumen wird der bevorzugt, der die wenigsten evolutionären Änderungen
          braucht, um die Merkmale zu erklären. Das ist das <strong>Sparsamkeitsprinzip</strong>
          (Parsimonie). Ein Baum, auf dem Haare einmal entstehen, ist eine bessere Hypothese als einer,
          auf dem sie dreimal entstehen. Heute werden die meisten Bäume aus DNA-Sequenzen mit Tausenden
          Positionen und statistischen Modellen der Sequenzänderung berechnet, aber die Logik ist
          dieselbe.
        </p>

        <h2>Stammbäume sind Hypothesen, und manche haben sich geändert</h2>
        <p>
          Ein Baum wird überarbeitet, wenn bessere Daten kommen. In den 1990er-Jahren zeigte die DNA,
          dass die Wale zu den Paarhufern gehören und ihre nächsten lebenden Verwandten die Flusspferde
          sind, was kaum ein Anatom vermutet hatte. Fossilien früher Wale mit dem kennzeichnenden
          Sprungbein dieser Gruppe, 2001 in Pakistan gefunden, passten dann zu den Molekülen. Teile des
          Baums, in denen Verzweigungen rasch aufeinanderfolgten, sind noch umstritten. Der große Umriss
          ist seit Jahrzehnten stabil.
        </p>
        <div className="callout note">
          <span className="co-title">Baum oder Netz?</span>
          <p>
            Ein Baum setzt voraus, dass sich Linien spalten und nie vereinen. Für Tiere ist das eine
            gute Näherung. Bakterien reichen Gene oft direkt von einer Linie an eine andere weiter,
            Pflanzen bilden neue Arten durch Hybridisierung, und unser eigenes Genom enthält einige
            Prozent Neandertaler-DNA. In diesen Bereichen gleicht der Baum des Lebens eher einem Netz.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Einen Baum bauen, zwei vergleichen",
      intro: (
        <>
          <p>
            Zwei Aufgaben. In <em>Baum bauen</em> sind fünf Wirbeltiere als leiterförmiger Baum
            angeordnet, und eine Tabelle zeigt vier Merkmale. Tippe eine Art an (oder wähle sie in der
            Liste) und verschiebe sie auf einen früheren oder späteren Ast. Für jedes Merkmal zählt das
            Labor, wie viele Änderungen dein Baum braucht; der beste Baum braucht insgesamt die
            wenigsten. In <em>Gleicher Baum oder nicht?</em> siehst du zwei Zeichnungen und entscheidest,
            ob sie dieselbe Verwandtschaft zeigen. Manche unterscheiden sich nur durch gedrehte Knoten,
            andere in ihren Kladen.
          </p>
          <ul>
            <li>Mische den Baum und finde die Anordnung, die nur vier Änderungen braucht. Welches Merkmal kennzeichnet welche Klade?</li>
            <li>Setz die Maus auf den ersten Ast. Wie oft muss jedes Merkmal nun entstehen oder verloren gehen?</li>
            <li>Arbeite in der Vergleichsaufgabe zehn Paare durch. Welche Zeichnungen haben dich getäuscht, und warum?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wofür steht ein Knoten (Verzweigungspunkt) in einem Stammbaum?",
        choices: [
          "Für den letzten gemeinsamen Vorfahren der Linien, die von ihm abzweigen",
          "Für die am höchsten entwickelte unter den Arten, die im Baum auf ihn folgen",
          "Für eine lebende Art, von der die anderen abstammen",
          "Für die Stelle, an der zwei Arten zu einer verschmolzen",
        ],
        answer: 0,
        explain:
          "Ein Knoten markiert eine Population, die sich aufspaltete. Alles, was aus ihm herauswächst, geht auf diesen Vorfahren zurück, der meist ausgestorben und unbekannt ist.",
      },
      {
        q: "Zwei Zeichnungen eines Baums unterscheiden sich nur darin, dass einige Knoten gedreht wurden und die Spitzen in anderer Reihenfolge stehen. Was folgt?",
        choices: [
          "Die Zeichnungen zeigen verschiedene Verwandtschaft",
          "Die Zeichnung mit dem Menschen ganz oben ist die richtige",
          "Beide zeigen dieselbe Verwandtschaft; die Reihenfolge der Spitzen trägt keine Information",
          "Keine von beiden ist lesbar, bevor die Spitzen nicht in alphabetische Reihenfolge gebracht sind",
        ],
        answer: 2,
        explain:
          "Äste können sich um jeden Knoten drehen wie ein Mobile. Information steckt nur darin, wer mit wem welchen Knoten teilt.",
      },
      {
        q: "Welche dieser Gruppen ist eine Klade?",
        choices: [
          "Alle Tiere, die fliegen können",
          "Die Säugetiere: ein Vorfahr und alle seine Nachkommen",
          "Die Fische, jedoch ohne die Gesamtheit der Landwirbeltiere",
          "Die Reptilien, ohne die Vögel",
        ],
        answer: 1,
        explain:
          "Eine Klade umfasst jeden Nachkommen ihres Vorfahren. Flieger entstanden mehrfach; Fische ohne Landwirbeltiere und Reptilien ohne Vögel lassen jeweils einen Teil des Astes weg.",
      },
      {
        q: "Haie und Delfine haben eine ähnliche Körperform. Warum taugt das wenig als Hinweis auf ihre Verwandtschaft?",
        choices: [
          "Weil die Körperform nicht vererbt wird",
          "Weil es Haie schon sehr viel länger gibt, als es Delfine überhaupt gibt",
          "Weil Delfine von Haien abstammen",
          "Weil die Form bei beiden unabhängig entstand, durch Konvergenz",
        ],
        answer: 3,
        explain:
          "Schnelles Schwimmen selektiert auf dieselbe Stromlinienform. Gemeinsame abgeleitete Merkmale wie Haare, Milch und Lungen stellen die Delfine zu den Säugetieren.",
      },
      {
        q: "Was empfiehlt das Sparsamkeitsprinzip bei der Wahl zwischen Stammbäumen?",
        choices: [
          "Den Baum, auf dem der Mensch als allerletzte aller Arten abzweigt",
          "Den Baum, der die wenigsten evolutionären Änderungen braucht",
          "Den Baum mit den wenigsten Arten",
          "Den Baum, der zuerst vorgeschlagen wurde",
        ],
        answer: 1,
        explain:
          "Jede Änderung ist eine zusätzliche Annahme. Ein Baum, auf dem ein komplexes Merkmal wie Haare einmal entsteht, ist einem vorzuziehen, auf dem es mehrmals entstehen muss.",
      },
    ],
  },

  /* ================================================================ */
  coevolution: {
    Theory: () => (
      <>
        <h2>Wenn die Umwelt antwortet</h2>
        <p>
          Eine Pflanze, die sich an Trockenheit anpasst, verändert das Klima nicht. Eine Pflanze aber,
          die ein Gift gegen Raupen entwickelt, verändert die Bedingungen für die Raupen, die
          vielleicht eine Toleranz entwickeln, was wiederum die Bedingungen für die Pflanze ändert.
          Üben zwei Arten jeweils Selektion aufeinander aus, sodass die Evolution der einen teils eine
          Antwort auf die der anderen ist, spricht die Biologie von <strong>Koevolution</strong>.
        </p>

        <h2>Partner: Blüte und Bestäuber</h2>
        <p>
          1862 erhielt Charles Darwin eine Orchidee aus Madagaskar, <em>Angraecum sesquipedale</em>,
          deren Nektar am Grund eines etwa 30 cm langen Sporns liegt. Er sagte voraus, die Insel müsse
          einen Falter mit einem ebenso langen Rüssel haben, und wurde dafür verspottet. 1903 wurde
          aus Madagaskar ein Schwärmer mit einem solchen Rüssel beschrieben, und in den 1990er-Jahren
          wurde er endlich beim Besuch der Orchidee beobachtet.
        </p>
        <p>
          Die Überlegung hinter der Vorhersage ist koevolutiv. Eine Blüte, deren Sporn etwas länger ist
          als der Rüssel des Falters, zwingt den Falter, sich tief hineinzudrücken, sodass Pollen an
          ihm haftet. Ein Falter mit längerem Rüssel erreicht mehr Nektar. Jeder selektiert beim
          anderen auf größere Länge. Feigen und ihre Feigenwespen sind noch weiter gegangen: Jede der
          mehr als 750 Feigenarten wird von einer oder wenigen Wespenarten bestäubt, die sich nirgends
          sonst fortpflanzen können.
        </p>

        <h2>Gegner: das Wettrüsten</h2>
        <p>
          Zwischen Räuber und Beute oder Wirt und Parasit ist eine Verbesserung auf der einen Seite
          eine Verschlechterung für die andere, und die Selektion antwortet. Der Rauhäutige
          Gelbbauchmolch im Westen Nordamerikas trägt Tetrodotoxin in der Haut, in manchen
          Populationen genug, um mehrere erwachsene Menschen zu töten. Sein einziger bedeutender
          Fressfeind, die Gewöhnliche Strumpfbandnatter, hat durch Veränderungen an den
          Natriumkanälen ihrer Nerven eine Resistenz entwickelt. Wo die Molche am giftigsten sind,
          sind die Nattern am widerstandsfähigsten, und die resistenten Nattern bezahlen dafür, indem
          sie langsamer kriechen.
        </p>
        <p>
          Ein solcher Wettlauf muss keinen Sieger haben. Der Biologe Leigh Van Valen nannte das 1973
          den <strong>Rote-Königin-Effekt</strong>, nach der Königin in <em>Alice hinter den
          Spiegeln</em>, die Alice erklärt, man müsse so schnell rennen, wie man kann, um auf der
          Stelle zu bleiben.
        </p>
        <p>
          Wirt und Parasit können sich auch auf einen gemäßigten Zustand einpendeln. Das Myxomavirus,
          1950 in Australien zur Kaninchenbekämpfung freigesetzt, tötete anfangs mehr als 99 % der
          infizierten Tiere. Binnen weniger Jahre überwogen weniger tödliche Stämme, denn ein Virus,
          das seinen Wirt in Tagen tötet, hat weniger Zeit, von Stechmücken weitergetragen zu werden,
          und die Kaninchen waren widerstandsfähiger geworden. Beide Seiten hatten sich verändert.
        </p>

        <h2>Warnfarben</h2>
        <p>
          Tiere, die giftig sind, widerlich schmecken oder stechen können, sind oft auffällig: Wespen,
          Feuersalamander, Pfeilgiftfrösche. Die Färbung wirkt, weil Räuber lernen. Ein Vogel, der
          einmal eine Wespe im Schnabel hatte, meidet danach Gelb-Schwarz. Das Signal schützt nur,
          wenn genug Räuber die schlechte Erfahrung gemacht haben, und daraus ergeben sich zwei Arten
          von Mimikry.
        </p>
        <ul>
          <li>
            <strong>Bates&rsquo;sche Mimikry</strong>, 1862 von Henry Walter Bates an Schmetterlingen
            des Amazonas beschrieben: Eine harmlose Art ahmt das Warnmuster einer geschützten nach.
            Schwebfliegen sehen aus wie Wespen und haben keinen Stachel. Der Nachahmer profitiert auf
            Kosten des Vorbilds, denn jede harmlose Beute, die ein Vogel frisst, lehrt ihn, das Muster
            sei ungefährlich. Bates&rsquo;sche Mimikry wirkt deshalb am besten, solange Nachahmer im
            Vergleich zu den Vorbildern selten sind, und das Vorbild steht unter Selektion, sich von
            seinem Nachahmer zu unterscheiden.
          </li>
          <li>
            <strong>Müller&rsquo;sche Mimikry</strong>, 1878 von Fritz Müller erklärt: Mehrere
            geschützte Arten teilen ein Warnmuster. Jeder Vogel muss nur ein Muster lernen, also
            verteilt sich das Lehrgeld auf mehr Individuen, und alle profitieren. Die
            <em> Heliconius</em>-Falter Südamerikas bilden solche Ringe von Doppelgängern, ebenso viele
            Wespen und Bienen.
          </li>
        </ul>
        <p>
          Beides sind die Enden einer Skala. Der nordamerikanische Vizekönig-Falter galt ein
          Jahrhundert lang als Lehrbuchfall eines Bates&rsquo;schen Nachahmers des ungenießbaren
          Monarchfalters, bis 1991 veröffentlichte Fütterungsversuche zeigten, dass Vögel den Vizekönig
          selbst ungenießbar finden.
        </p>

        <h2>Betrüger</h2>
        <p>
          Der Kuckuck legt seine Eier in die Nester kleiner Singvögel. Wirte, die ein fremdes Ei
          erkennen und hinauswerfen, ziehen mehr eigene Junge auf, also gibt es Selektion auf
          Unterscheidungsvermögen; Kuckucke, deren Eier denen des Wirts besser gleichen, haben öfter
          Erfolg. Kuckucksweibchen gehören wirtsspezifischen Linien an, deren Eier die ihres Wirts
          nachahmen, braun gesprenkelt beim Wiesenpieper und einfarbig blau beim Gartenrotschwanz.
        </p>
        <div className="callout note">
          <span className="co-title">Nicht jede gute Passung ist Koevolution</span>
          <p>
            Koevolution setzt voraus, dass sich <em>beide</em> Partner als Antwort aufeinander
            verändert haben. Ein Vogel, der eine Frucht frisst, nutzt vielleicht einfach, was da war.
            Um Koevolution zu zeigen, sucht die Forschung nach Variation, die von Ort zu Ort
            zusammenpasst, wie bei Molchen und Nattern, oder nach Stammbäumen von Wirten und Parasiten,
            die sich parallel verzweigen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wer zahlt das Lehrgeld?",
      intro: (
        <>
          <p>
            Zwanzig Vögel begegnen dreimal am Tag einer Beute mit Warnmuster. Jeder Vogel hat seine
            eigene Angriffsneigung, die hoch beginnt, nach einer übel schmeckenden Mahlzeit sinkt, nach
            einer guten steigt und sich langsam erholt, während der Vogel vergisst. In der
            Bates&rsquo;schen Einstellung ist ein Teil der gemusterten Beute harmlos. In der
            Müller&rsquo;schen teilen zwei ungenießbare Arten das Muster, und das Labor vergleicht die
            Verluste pro Individuum mit denen einer Art, die die Vögel allein belehren muss. Die
            Lernraten sind erfunden; auf das Muster der Ergebnisse kommt es an.
          </p>
          <ul>
            <li>Wie gut schützt das Muster ohne Nachahmer nach vierzig Tagen?</li>
            <li>Erhöhe den Anteil der Nachahmer schrittweise. Bei welchem Anteil bricht der Schutz zusammen?</li>
            <li>Mach das Vorbild weniger ungenießbar. Wie viele Nachahmer verkraftet es nun?</li>
            <li>Wechsle zur Müller&rsquo;schen Mimikry. Was gewinnt eine seltene Art, wenn sie das Muster einer häufigen teilt, und was gewinnt die häufige?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wann spricht die Biologie von Koevolution?",
        choices: [
          "Wenn zwei Arten im selben Lebensraum leben",
          "Wenn sich eine Art an das Klima derjenigen Region anpasst, in der sie vorkommt",
          "Wenn zwei Arten sich zufällig ähnlich sehen",
          "Wenn zwei Arten jeweils evolutive Veränderungen bei der anderen bewirken",
        ],
        answer: 3,
        explain:
          "Die Veränderung muss wechselseitig sein. Jede Art ist Teil der Umwelt der anderen, und jede antwortet auf die Anpassungen der anderen.",
      },
      {
        q: "Darwin sagte allein aus einer Orchidee einen Falter mit etwa 30 cm langem Rüssel voraus. Wie überlegte er?",
        choices: [
          "Ein so langer Sporn bleibt nur erhalten, wenn es einen Bestäuber gibt, der den Nektar erreicht",
          "Die Orchideen Madagaskars werden vom Wind bestäubt",
          "Falter haben stets Rüssel von der Länge ihres Körpers",
          "Die Orchidee würde ihren Sporn verlängern, um alle Insekten fernzuhalten",
        ],
        answer: 0,
        explain:
          "Die Blüte ist auf einen Bestäuber angewiesen, und der Sporn enthält die Belohnung. Eine solche Struktur ergibt nur zusammen mit einem passenden Tier Sinn. Der Falter wurde Jahrzehnte später gefunden.",
      },
      {
        q: "Eine harmlose Schwebfliege sieht aus wie eine Wespe. Welche Art von Mimikry ist das?",
        choices: [
          "Müller'sche Mimikry",
          "Bates'sche Mimikry",
          "Tarnung",
          "Konvergenz ohne jeden Nutzen",
        ],
        answer: 1,
        explain:
          "Die Schwebfliege hat keine eigene Verteidigung und borgt sich den Ruf der Wespe. Das ist Bates'sche Mimikry.",
      },
      {
        q: "Warum wirkt Bates'sche Mimikry schlechter, wenn die Nachahmer sehr häufig werden?",
        choices: [
          "Weil die Nachahmer dann mit den Vorbildern um dieselbe Nahrung konkurrieren",
          "Weil häufige Arten immer mehr Räuber anlocken",
          "Weil Räuber das Muster dann oft als harmlos erleben und weiter angreifen",
          "Weil die Nachahmer bei hoher Dichte ihre Farben verlieren",
        ],
        answer: 2,
        explain:
          "Das Muster schützt durch schlechte Erfahrungen. Sind die meisten Mahlzeiten hinter dem Muster gut, lernen die Räuber das Gegenteil, und Vorbilder wie Nachahmer leiden.",
      },
      {
        q: "Wo Rauhäutige Gelbbauchmolche am giftigsten sind, sind Strumpfbandnattern am widerstandsfähigsten. Was legt das Muster nahe?",
        choices: [
          "Die Nattern stellen das Gift her und geben es an die Molche weiter",
          "Die beiden Arten gehen sich in diesen Regionen aus dem Weg",
          "Ein Wettrüsten: Jede Art hat sich als Antwort auf die andere verändert",
          "Das Klima dieser Regionen begünstigt beide Merkmale unabhängig voneinander",
        ],
        answer: 2,
        explain:
          "Variation, die von Ort zu Ort zusammenpasst, ist das Kennzeichen wechselseitiger Selektion. Mehr Gift begünstigt mehr Resistenz und umgekehrt.",
      },
    ],
  },

  /* ================================================================ */
  islands: {
    Theory: () => (
      <>
        <h2>Warum Inseln?</h2>
        <p>
          Darwins Gedanken nahmen auf den Galápagos-Inseln Gestalt an, die von Wallace im Malaiischen
          Archipel, und das ist kein Zufall. Eine Insel hat klare Ränder, ein bekanntes Alter, wenn
          sie vulkanisch ist, und eine überschaubare Liste von Bewohnern. Was auf einer ozeanischen
          Insel lebt, kam über das Meer oder stammt von etwas ab, das so kam. Das siebt die Tierwelt.
          Vögel, Fledermäuse, Insekten und Pflanzen mit schwimmenden oder vom Wind getragenen Samen
          sind gute Besiedler; Frösche, die kein Salzwasser vertragen, und große Landsäugetiere fehlen
          meist.
        </p>

        <h2>Wie Inseln ihre Bewohner verändern</h2>
        <ul>
          <li>
            <strong>Endemismus.</strong> Isolierte Populationen gehen eigene Wege, und viele Inselarten
            sind <em>endemisch</em>: Es gibt sie dort und nirgends sonst. Etwa neun Zehntel der
            Pflanzen- und Tierarten Madagaskars leben nur dort.
          </li>
          <li>
            <strong>Adaptive Radiation.</strong> Bei wenigen Konkurrenten können aus einem Besiedler
            viele Arten werden, wie bei den Darwinfinken oder den über fünfzig Arten hawaiianischer
            Kleidervögel, die von einem Finken abstammen.
          </li>
          <li>
            <strong>Größenänderungen.</strong> Große Tiere werden auf Inseln, wo die Nahrung begrenzt
            ist, oft kleiner, und kleine, wo Räuber fehlen, größer. Auf Sizilien und Malta lebten
            Zwergelefanten von etwa einem Meter Höhe, und Riesenschildkröten überleben auf Galápagos
            und Aldabra.
          </li>
          <li>
            <strong>Verlust der Abwehr.</strong> Wo es keine Bodenräuber gibt, verlieren Vögel oft die
            Flugfähigkeit, wie der Dodo von Mauritius, der Kiwi und viele Inselrallen.
          </li>
        </ul>

        <h2>Die Gleichgewichtstheorie</h2>
        <p>
          In den 1960er-Jahren stellten Robert MacArthur und Edward O. Wilson eine einfachere Frage:
          Was bestimmt die <em>Zahl</em> der Arten auf einer Insel? Ihre Antwort behandelt diese Zahl
          als Gleichgewicht zweier Raten.
        </p>
        <ul>
          <li>
            <strong>Einwanderung.</strong> Neue Arten kommen vom Festland. Je mehr Arten die Insel
            schon hat, desto weniger der Ankömmlinge sind neu, also sinkt die Rate, während sich die
            Insel füllt. Bei fernen Inseln ist sie niedriger als bei nahen.
          </li>
          <li>
            <strong>Aussterben.</strong> Je mehr Arten es gibt, desto mehr können aussterben, also
            steigt die Rate mit ihrer Zahl. Auf kleinen Inseln ist sie höher, denn dort sind die
            Populationen klein, und ein schlechtes Jahr kann sie auslöschen.
          </li>
        </ul>
        <p>
          Wo beide Raten gleich sind, bleibt die Artenzahl konstant. Dieses Gleichgewicht ist
          <em> dynamisch</em>: Es kommen weiter Arten an und sterben aus, und die Liste ändert sich,
          während ihre Länge gleich bleibt. Die Theorie macht zwei Vorhersagen: Große Inseln
          beherbergen mehr Arten als kleine, nahe mehr als ferne.
        </p>
        <p>
          Daniel Simberloff und Wilson prüften sie 1966 an winzigen Mangroveninseln der Florida Keys.
          Sie erfassten jede Insekten- und Spinnenart, ließen die Inselchen begasen, um die Tiere zu
          entfernen, und beobachteten die Rückkehr. Nach etwa einem Jahr lag jedes Inselchen wieder
          nahe bei seiner früheren Artenzahl, die nächstgelegenen zuerst, und vielfach mit anderen
          Arten als zuvor.
        </p>

        <h2>Die Arten-Areal-Beziehung</h2>
        <p>
          Eine der ältesten Regelmäßigkeiten der Ökologie besagt, dass die Artenzahl auf vorhersagbare
          Weise mit der Fläche steigt:
        </p>
        <div className="formula">
          S = c · A<sup>z</sup> &nbsp;&nbsp; oder &nbsp;&nbsp; log S = log c + z · log A
          <span className="note">S: Artenzahl, A: Fläche, c: eine Konstante für Gruppe und Region, z: die Steigung auf logarithmischen Achsen, bei Inseln meist zwischen 0,2 und 0,35</span>
        </div>
        <p>
          Mit <em>z</em> = 0,3 hat eine zehnmal größere Insel etwa doppelt so viele Arten
          (10<sup>0,3</sup> ≈ 2). Andersherum gelesen: Ein Lebensraum, der auf ein Zehntel seiner Fläche
          schrumpft, verliert auf lange Sicht voraussichtlich etwa die Hälfte seiner Arten, wenn auch
          nicht sofort. Der Verlust, der nach dem Schrumpfen noch aussteht, heißt
          <strong> Aussterbeschuld</strong>.
        </p>

        <h2>Inseln auf dem Festland</h2>
        <p>
          Ein Wald zwischen Äckern, ein Teich, ein Berggipfel und ein Naturschutzgebiet in der
          Agrarlandschaft sind Inseln für die Arten, die das Dazwischen nicht überwinden können. Die
          Theorie wurde deshalb zu einer Grundlage der Naturschutzplanung. Große Schutzgebiete halten
          mehr Arten als kleine, und Korridore oder Trittsteine zwischen Schutzgebieten erhöhen die
          Einwanderung und erlauben, dass Flächen wiederbesiedelt werden, auf denen eine Art
          ausgestorben ist.
        </p>
        <div className="callout note">
          <span className="co-title">Wo die einfache Theorie endet</span>
          <p>
            Die Theorie zählt Arten, als wären sie austauschbar. Sie übersieht, dass manche gute
            Besiedler sind und andere nicht, dass die Vielfalt der Lebensräume oft mehr erklärt als die
            Fläche allein und dass auf alten, abgelegenen Inseln neue Arten schneller an Ort und Stelle
            entstehen, als sie ankommen. Ackerland ist außerdem nicht so feindlich wie Meer, und viele
            Arten nutzen es. Ob ein großes Schutzgebiet mehr schützt als mehrere kleine gleicher
            Gesamtfläche, hängt von den Arten ab, und die Ökologie stritt darüber jahrelang ohne
            allgemeine Antwort.
          </p>
        </div>
        <p>
          Inselarten sind zugleich die am stärksten bedrohten. Ohne Raubsäuger entstanden, sind viele
          den Ratten, Katzen und Ziegen hilflos ausgeliefert, die der Mensch mitbringt. Die große
          Mehrheit der Vogelarten, deren Aussterben seit 1500 bekannt ist, lebte auf Inseln.
        </p>
      </>
    ),
    lab: {
      title: "Ankünfte und Aussterben",
      intro: (
        <>
          <p>
            Das linke Diagramm zeigt die beiden Raten der Gleichgewichtstheorie gegen die Zahl der
            Arten, die schon auf der Insel leben: Ankünfte fallend, Aussterben steigend. Sie kreuzen
            sich bei der Gleichgewichtszahl S*. Die Fläche senkt die Aussterbelinie; die Entfernung
            senkt die Ankunftslinie. Das rechte Diagramm wiederholt die Rechnung für Inseln von 1 bis
            10.000 km² in der gewählten Entfernung, auf logarithmischen Achsen, und passt das
            Potenzgesetz S = c·A^z an die Punkte an. Der Artenvorrat des Festlands beträgt 200 Arten,
            und die Ratenkonstanten sind Beispielwerte.
          </p>
          <ul>
            <li>Vergleiche eine nahe große Insel mit einer fernen kleinen. Welche Rate unterscheidet sich jeweils?</li>
            <li>Zwei Inseln können dasselbe S* und verschiedenen Artenumsatz haben. Finde ein solches Paar.</li>
            <li>Welchen Exponenten z liefert die Anpassung in 100 km Entfernung vom Festland, welchen in 1.000 km?</li>
            <li>Halbiere die Fläche einer Insel von 100 km². Welcher Anteil ihrer Arten geht verloren, und wie lange braucht die Insel, um sich dem neuen Gleichgewicht zu nähern?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Für die Landvögel eines Archipels gilt S = c · A^z mit c = 5 und z = 0,3 (A in km²). Wie viele Arten erwartest du auf einer Insel von 1.000 km²?",
        answer: 39.7,
        unit: "Arten",
        tolerancePct: 2,
        hint: "1000^0,3 = 10^0,9. Rechne es mit der Potenztaste des Taschenrechners aus.",
        explain: "1000^0,3 = 10^0,9 ≈ 7,94, und 5 × 7,94 ≈ 39,7, also etwa 40 Arten.",
      },
      {
        prompt:
          "Ein Wald wird auf 10 % seiner ursprünglichen Fläche verkleinert. Wie viel Prozent seiner Arten gehen mit z = 0,25 auf lange Sicht voraussichtlich verloren?",
        answer: 43.8,
        unit: "%",
        tolerancePct: 2,
        hint: "Der Anteil der Arten, der bleibt, ist (0,1)^0,25. Der Verlust ist 100 % minus das.",
        explain: "0,1^0,25 ≈ 0,562, also bleiben etwa 56,2 % der Arten, und 43,8 % gehen verloren: neun Zehntel der Fläche, aber weniger als die Hälfte der Arten.",
      },
      {
        prompt:
          "In einer Inselgruppe hat eine Insel mit zehnfacher Fläche doppelt so viele Arten. Wie groß ist der Exponent z der Arten-Areal-Beziehung?",
        answer: 0.301,
        unit: "",
        tolerancePct: 2,
        hint: "10^z = 2. Bilde auf beiden Seiten den Zehnerlogarithmus.",
        explain: "z = log 2 ÷ log 10 = 0,301. Daher stammt die Faustregel „zehnfache Fläche, doppelte Artenzahl“.",
      },
    ],
    quiz: [
      {
        q: "Warum haben abgelegene ozeanische Inseln meist keine einheimischen Frösche oder großen Landsäugetiere?",
        choices: [
          "Das Inselklima ist für sie ungeeignet",
          "Sie können weite Meeresstrecken nicht überwinden und kamen deshalb nie an",
          "Die ersten menschlichen Siedler rotteten sie alle aus",
          "Inseln sind alle zu jung, als dass solche Tiere dort hätten entstehen können",
        ],
        answer: 1,
        explain:
          "Das Leben auf Inseln ist nach Ausbreitungsfähigkeit gesiebt. Frösche überleben kein Salzwasser, und große Säuger können weder fliegen noch weit driften. Eingeführt gedeihen viele von ihnen gut.",
      },
      {
        q: "Welche Insel beherbergt nach der Gleichgewichtstheorie die wenigsten Arten?",
        choices: [
          "Eine große Insel nahe am Festland",
          "Eine kleine Insel nahe am Festland",
          "Eine kleine Insel fern vom Festland",
          "Eine große Insel fern vom Festland",
        ],
        answer: 2,
        explain:
          "Klein bedeutet hohe Aussterberate, fern bedeutet geringe Einwanderung. Beides drückt den Gleichgewichtspunkt nach unten.",
      },
      {
        q: "Was bedeutet es, dass das Gleichgewicht „dynamisch“ ist?",
        choices: [
          "Die Artenzahl bleibt etwa gleich, während die Arten selbst wechseln",
          "Die Artenzahl steigt mit der Zeit unbegrenzt",
          "Ist das Gleichgewicht erreicht, kommt keine Art mehr an und stirbt keine mehr aus",
          "Die Insel selbst ändert ständig ihre Fläche",
        ],
        answer: 0,
        explain:
          "Ankünfte und Aussterben gehen mit gleicher Rate weiter. Die begasten Mangroveninseln kehrten zu ihren alten Artenzahlen zurück, oft mit anderer Besetzung.",
      },
      {
        q: "Wie ändert sich mit z = 0,3 die Artenzahl, wenn die Fläche zehnmal größer ist?",
        choices: [
          "Sie bleibt gleich",
          "Sie steigt auf das Zehnfache",
          "Sie steigt um 30 %",
          "Sie verdoppelt sich ungefähr",
        ],
        answer: 3,
        explain: "10^0,3 ≈ 2. Die Artenzahl steigt mit der Fläche, aber viel langsamer als die Fläche selbst.",
      },
      {
        q: "Warum ist die Inselbiogeografie für Schutzgebiete auf dem Festland von Bedeutung?",
        choices: [
          "Schutzgebiete sind Lebensrauminseln für Arten, die das Land dazwischen nicht überwinden können",
          "Schutzgebiete werden meist auf ehemaligen Inseln eingerichtet",
          "Alle Festlandsarten stammen von Inselarten ab",
          "Die Theorie zeigt, dass die Größe eines Schutzgebiets keine Rolle spielt",
        ],
        answer: 0,
        explain:
          "Für einen Waldkäfer kann ein Weizenfeld so unüberwindlich sein wie Meer. Fläche und Isolation wirken dann auf Schutzgebiete wie auf Inseln.",
      },
    ],
  },
};

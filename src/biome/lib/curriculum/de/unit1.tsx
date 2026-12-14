import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "population-growth": {
    Theory: () => (
      <>
        <h2>Vier Wege, auf denen sich eine Population ändert</h2>
        <p>
          Die Zahl der Individuen einer Population ändert sich nur auf vier Wegen: Geburten und
          Zuwanderung fügen hinzu, Todesfälle und Abwanderung nehmen weg. In einer geschlossenen
          Population ohne Wanderung kommt es auf die Differenz zwischen Geburten- und Sterberate pro
          Individuum an. Diese Differenz ist die <strong>Wachstumsrate</strong> <em>r</em>.
        </p>

        <h2>Wachstum ohne Grenzen</h2>
        <p>
          Trägt jedes Individuum jedes Jahr denselben kleinen Überschuss bei, ist der Zuwachs der
          Population proportional zu ihrer Größe. Mehr Individuen bringen mehr Geburten, die mehr
          Individuen bringen. Das ist <strong>exponentielles Wachstum</strong>:
        </p>
        <div className="formula">
          dN/dt = r · N &nbsp;&nbsp; also &nbsp;&nbsp; N(t) = N₀ · e<sup>rt</sup>
          <span className="note">N: Populationsgröße, N₀: Größe zu Beginn, r: Wachstumsrate pro Individuum und Jahr, t: Zeit in Jahren</span>
        </div>
        <p>
          Exponentielles Wachstum hat eine konstante <strong>Verdopplungszeit</strong>, die nur von
          <em> r</em> abhängt:
        </p>
        <div className="formula">
          t<sub>doppelt</sub> = ln 2 / r ≈ 0,693 / r
          <span className="note">mit r = 0,07 pro Jahr, also etwa 7 % jährlich, verdoppelt sich die Population alle zehn Jahre</span>
        </div>
        <p>
          Ein einzelnes Bakterium, das sich alle zwanzig Minuten teilt, wöge theoretisch nach etwa zwei
          Tagen mehr als die Erde. Das geschieht nie, und daran sieht man, dass exponentielles Wachstum
          immer endet. Solange es anhält, ist es aber real: Bakterien in frischer Nährlösung, Algen im
          gedüngten See im Frühjahr und Arten, die an einen Ort mit Nahrung und ohne Feinde gelangen,
          wachsen eine Zeit lang so.
        </p>

        <h2>Wachstum mit Deckel</h2>
        <p>
          Wird es in einer Population eng, sinkt die Nahrung pro Kopf, Abfallstoffe sammeln sich an,
          Krankheiten breiten sich leichter aus, und Nistplätze werden knapp. Die Geburten gehen
          zurück, die Todesfälle nehmen zu. Die größte Population, die eine Umwelt auf Dauer tragen
          kann, ist ihre <strong>Kapazitätsgrenze</strong> <em>K</em>. Das einfachste Modell mit Deckel
          lässt die Wachstumsrate geradlinig sinken, je näher <em>N</em> an <em>K</em> herankommt. Der
          belgische Mathematiker Pierre-François Verhulst veröffentlichte es 1838:
        </p>
        <div className="formula">
          dN/dt = r · N · (1 − N/K)
          <span className="note">die logistische Gleichung: Die Klammer ist nahe 1, wenn N klein ist, und 0, wenn N = K</span>
        </div>
        <p>
          Das Ergebnis ist eine S-förmige Kurve. Anfangs ist das Wachstum fast exponentiell, am
          schnellsten ist es bei <em>N = K/2</em> (dort gewinnt die Population <em>rK/4</em> pro Jahr),
          und dann wird es langsamer, während sich die Population <em>K</em> nähert. Eine Population,
          die über <em>K</em> startet, schrumpft darauf zu.
        </p>

        <h2>Dichteabhängige und dichteunabhängige Faktoren</h2>
        <p>
          Faktoren, die umso stärker drücken, je dichter eine Population ist, heißen
          <strong> dichteabhängig</strong>: Konkurrenz um Nahrung, Infektionskrankheiten, Parasiten,
          Räuber, die sich dort sammeln, wo Beute häufig ist. Das sind die Faktoren, die eine
          Population in der Nähe einer Obergrenze halten können. Andere treffen unabhängig von der
          Dichte: ein strenger Frost, ein Hochwasser, ein Feuer. Solche
          <strong> dichteunabhängigen</strong> Faktoren können eine Population drastisch verkleinern,
          lenken sie aber auf keine bestimmte Größe hin.
        </p>

        <h2>Überschießen und Zusammenbruch</h2>
        <p>
          Die logistische Kurve setzt voraus, dass die Population ihre eigene Dichte sofort spürt.
          Echte Populationen reagieren verspätet: Die Geburten dieses Jahres spiegeln die Nahrung des
          letzten. Mit einer Verzögerung kann eine schnell wachsende Population über <em>K</em>
          hinausschießen, ihre eigene Nahrungsgrundlage schädigen und zusammenbrechen. 1944 wurden 29
          Rentiere auf der St.-Matthew-Insel im Beringmeer ausgesetzt, auf der es dicke Flechtenpolster
          und keine Raubtiere gab. 1963 waren es etwa 6.000. Sie hatten die Flechten abgeweidet, und
          nach dem strengen Winter 1963/64 fand man nur noch 42 lebende Tiere. Lemminge und Wühlmäuse
          des hohen Nordens durchlaufen alle drei bis fünf Jahre einen Massenwechsel; verzögerte
          Wirkungen dieser Art sind ein Teil der Erklärung.
        </p>

        <h2>Zwei Arten, sein Auskommen zu finden</h2>
        <p>
          Arten unterscheiden sich darin, wie sie ihre Fortpflanzung einsetzen. Manche erzeugen riesige
          Mengen kleiner Nachkommen, investieren wenig in jeden einzelnen und wachsen schnell, wenn die
          Bedingungen es erlauben: Mäuse, Blattläuse, einjährige Ackerwildkräuter, Dorsche. Man nennt
          sie oft <strong>r-Strategen</strong>. Andere haben wenige Nachkommen, betreuen sie lange und
          leben in Dichten nahe der Kapazitätsgrenze: Elefanten, Wale, Menschenaffen, Albatrosse. Das
          sind <strong>K-Strategen</strong>. Beides sind die Enden einer Skala, und viele Arten passen
          in keines gut, aber die Idee erklärt, warum sich Elefanten von der Bejagung über Jahrzehnte
          erholen und Mäuse von einem harten Winter binnen eines Sommers.
        </p>

        <div className="callout note">
          <span className="co-title">Was das logistische Modell weglässt</span>
          <p>
            Es behandelt alle Individuen als gleich, unabhängig von Alter und Geschlecht. Es nimmt ein
            festes <em>K</em> an, obwohl sich die Kapazität mit Wetter und Jahreszeit ändert. Es
            übersieht, dass es sehr kleinen Populationen oft schlechter statt besser geht, weil Partner
            schwer zu finden sind oder die gemeinsame Verteidigung versagt (Allee-Effekt). Nimm es als
            erste Skizze davon, wie Enge das Wachstum begrenzt, nicht als Prognose.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Exponentiell, logistisch, Überschießen",
      intro: (
        <>
          <p>
            Die grüne Kurve folgt über sechzig Jahre der logistischen Gleichung; die graue zeigt dieselbe
            Population ohne Grenze. Das kleine Diagramm rechts zeigt den jährlichen Zuwachs gegen die
            Populationsgröße, einen Buckel mit dem Gipfel bei K/2. Mit der Verzögerung reagiert die
            Population auf ihre Dichte von vor einigen Jahren, und mehr braucht es nicht für Überschießen
            und dauerhafte Massenwechsel.
          </p>
          <ul>
            <li>Ändere ohne Verzögerung die Anfangsgröße. Ändert das, wo die Population landet?</li>
            <li>Starte oberhalb von K. Was geschieht?</li>
            <li>Verdopple r. Was wird aus der Verdopplungszeit und aus der Zeit bis K/2?</li>
            <li>Stell r = 1 ein und erhöhe die Verzögerung schrittweise. Ab welcher Verzögerung beginnt das Überschießen, und wann klingen die Schwingungen nicht mehr ab?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Eine Population wächst exponentiell mit r = 0,035 pro Jahr. Wie groß ist ihre Verdopplungszeit in Jahren?",
        answer: 19.8,
        unit: "Jahre",
        tolerancePct: 1,
        hint: "Verdopplungszeit = ln 2 ÷ r, und ln 2 ≈ 0,693.",
        explain: "0,693 ÷ 0,035 = 19,8 Jahre. Bei 3,5 % jährlich verdoppelt sich eine Population in rund zwanzig Jahren.",
      },
      {
        prompt:
          "Fünfzig Kaninchen gelangen auf eine Insel mit reichlich Nahrung und ohne Räuber und wachsen exponentiell mit r = 0,4 pro Jahr. Wie viele Kaninchen sind es nach 5 Jahren?",
        answer: 369,
        unit: "Kaninchen",
        tolerancePct: 1,
        hint: "N(t) = N₀ · e^(rt). Hier ist rt = 0,4 × 5 = 2.",
        explain: "50 × e² = 50 × 7,389 ≈ 369 Kaninchen: eine Versiebenfachung in fünf Jahren.",
      },
      {
        prompt:
          "Eine Fischpopulation folgt der logistischen Gleichung mit r = 0,5 pro Jahr und K = 600. Wie schnell wächst sie, in Fischen pro Jahr, bei N = 300?",
        answer: 75,
        unit: "Fische/a",
        tolerancePct: 1,
        hint: "dN/dt = r · N · (1 − N/K). Mit N = 300 und K = 600 ist die Klammer 0,5.",
        explain:
          "0,5 × 300 × 0,5 = 75 Fische pro Jahr. Bei N = K/2 wächst eine logistische Population am schnellsten, das ist also rK/4, der größte Zuwachs, den diese Population schafft.",
      },
    ],
    quiz: [
      {
        q: "Wofür steht die Kapazitätsgrenze K einer Umwelt?",
        choices: [
          "Für die höchste Zahl von Nachkommen, die ein Weibchen haben kann",
          "Für die Zahl der Individuen bei der ersten Zählung der Population",
          "Für die Geschwindigkeit, mit der eine noch kleine Population wächst",
          "Für die größte Population, die die Umwelt auf Dauer tragen kann",
        ],
        answer: 3,
        explain:
          "K ist die Populationsgröße, bei der sich Geburten und Todesfälle die Waage halten, weil die Ressourcen ausgeschöpft sind. Kurzzeitig kann eine Population darüber liegen, aber nicht bleiben.",
      },
      {
        q: "Bei welcher Populationsgröße gewinnt eine logistische Population die meisten Individuen pro Jahr?",
        choices: [
          "Wenn sie so klein wie möglich ist",
          "Bei der halben Kapazitätsgrenze",
          "Genau an der Kapazitätsgrenze",
          "Bei der doppelten Kapazitätsgrenze",
        ],
        answer: 1,
        explain:
          "Der Zuwachs ist r·N·(1 − N/K). Kleine Populationen haben wenige Eltern, dichte wenig Überschuss pro Kopf; das Produkt ist bei N = K/2 am größten.",
      },
      {
        q: "Was davon ist ein dichteabhängiger Faktor?",
        choices: [
          "Ein Spätfrost, der in einer ganzen Region die Blüten der Obstbäume erfrieren lässt",
          "Ein Vulkanausbruch, der ein Tal unter Asche begräbt",
          "Eine Infektionskrankheit, die sich in dichten Kolonien schneller ausbreitet",
          "Eine Dürre, die jeden Tümpel eines Landstrichs austrocknet",
        ],
        answer: 2,
        explain:
          "Krankheiten breiten sich umso leichter aus, je enger die Individuen zusammenleben, und drücken deshalb stärker auf dichte Populationen. Frost, Asche und Dürre treffen bei jeder Dichte.",
      },
      {
        q: "Die Rentiere der St.-Matthew-Insel nahmen von 29 auf etwa 6.000 zu und brachen dann auf 42 zusammen. Was zeigt der Fall?",
        choices: [
          "Eine Population kann über ihre Kapazitätsgrenze hinausschießen und ihre eigene Nahrungsgrundlage zerstören",
          "Exponentielles Wachstum ist bei großen Säugetieren unmöglich",
          "Populationen ohne Räuber pendeln sich stets sanft bei K ein",
          "Dichteunabhängige Faktoren wirken auf Inselpopulationen nie",
        ],
        answer: 0,
        explain:
          "Ohne Räuber und mit einer langsam nachwachsenden Nahrung, den Flechten, wuchs die Herde weit über das hinaus, was die Insel ernähren konnte. Die Reaktion kam zu spät, und ein harter Winter vollendete, was die Überweidung begonnen hatte.",
      },
      {
        q: "Welche Art steht dem K-Strategen-Ende der Skala am nächsten?",
        choices: [
          "Eine Feldmaus mit mehreren Würfen im Jahr",
          "Ein Albatros, der alle zwei Jahre ein Küken aufzieht",
          "Eine Blattlaus, die sich den ganzen Sommer ohne Paarung vermehrt",
          "Ein Dorsch, der Millionen Eier ins freie Wasser abgibt",
        ],
        answer: 1,
        explain:
          "Wenige Nachkommen, lange Brutpflege und ein langes Leben kennzeichnen den K-Strategen. Mäuse, Blattläuse und Dorsche setzen stattdessen auf Masse.",
      },
    ],
  },

  /* ================================================================ */
  "predator-prey": {
    Theory: () => (
      <>
        <h2>Eine Schleife mit Verzögerung</h2>
        <p>
          Eine Räuberpopulation ist auf ihre Beute als Nahrung angewiesen, und die Beutepopulation
          verliert Mitglieder an den Räuber. Daraus entsteht eine Rückkopplungsschleife: Reichlich Beute
          lässt die Räuber zunehmen; viele Räuber dezimieren die Beute; bei wenig Beute verhungern die
          Räuber oder ziehen keine Jungen auf; bei wenigen Räubern erholt sich die Beute. Weil jede
          Reaktion Zeit braucht, kann die Schleife schwingen, statt zur Ruhe zu kommen.
        </p>

        <h2>Das Lotka-Volterra-Modell</h2>
        <p>
          In den 1920er-Jahren schrieben der Amerikaner Alfred Lotka und der Italiener Vito Volterra
          die Schleife unabhängig voneinander als zwei Gleichungen auf. Volterras Interesse ging auf
          seinen Schwiegersohn zurück, den Meeresbiologen Umberto D&rsquo;Ancona. Dem war aufgefallen,
          dass Haie und andere Raubfische einen größeren Anteil am Fang der Adria ausmachten, nachdem
          die Fischerei im Ersten Weltkrieg fast geruht hatte.
        </p>
        <div className="formula">
          dN/dt = a·N − b·N·P &nbsp;&nbsp;&nbsp;&nbsp; dP/dt = c·b·N·P − d·P
          <span className="note">N: Beute, P: Räuber; a: Wachstumsrate der Beute, b: Fangrate, c: Umsetzung von Beute in neue Räuber, d: Sterberate der Räuber</span>
        </div>
        <p>
          Die Beute wächst für sich allein exponentiell und geht mit einer Rate verloren, die davon
          abhängt, wie oft Beute und Räuber aufeinandertreffen, und das ist proportional zu
          <em> N·P</em>. Die Räuber sterben für sich allein aus und nehmen mit jeder gefressenen Beute
          zu. Das Modell hat einen Gleichgewichtspunkt bei <em>N = d/(c·b)</em> und <em>P = a/b</em>.
          Überall sonst schwingen beide Populationen endlos, und die Räuberkurve läuft der Beutekurve
          um ein Viertel der Periode hinterher. Daraus folgen die drei Aussagen, die oft
          <strong> Lotka-Volterra-Regeln</strong> heißen:
        </p>
        <ol>
          <li>Die Zahlen von Räuber und Beute schwanken periodisch, wobei die Maxima des Räubers denen der Beute folgen.</li>
          <li>Über viele Perioden bleibt der Mittelwert jeder Population gleich, unabhängig von den Anfangszahlen.</li>
          <li>Werden beide um den gleichen Anteil vermindert, erholt sich die Beute schneller, und der Räuber bleibt länger zurück.</li>
        </ol>
        <p>
          Die dritte Regel erklärt D&rsquo;Anconas Fische, rückwärts gelesen: Fischerei tötet beide, das
          begünstigt die Beute; hört die Fischerei auf, gewinnen die Räuber. Sie erklärt auch eine
          bittere Erfahrung der Schädlingsbekämpfung. Auf ein Breitbandinsektizid, das Blattläuse und
          Marienkäfer gleichermaßen tötet, können mehr Blattläuse folgen als zuvor, weil sich die
          Blattläuse zuerst erholen.
        </p>

        <h2>Luchs und Hase</h2>
        <p>
          Die Hudson&rsquo;s Bay Company führte fast ein Jahrhundert lang Buch über die Felle, die
          Fallensteller in ganz Kanada ablieferten. Die Zahlen der Felle von Schneeschuhhase und
          Kanadaluchs steigen und fallen gemeinsam etwa alle zehn Jahre, der Luchs ein bis zwei Jahre
          hinter dem Hasen. Es ist die meistgedruckte Grafik der Ökologie, und sie sieht aus wie das
          Modell. Drei Einschränkungen gehören dazu.
        </p>
        <ul>
          <li>
            Die Bücher zählen <em>verkaufte Felle</em>, nicht Tiere. Sie hängen auch davon ab, wie viele
            Fallensteller unterwegs waren, wie die Pelzpreise standen und wo die Handelsposten lagen.
          </li>
          <li>
            Die Hasen werden nicht vom Luchs allein gesteuert. In Freilandversuchen im Yukon in den
            1980er- und 1990er-Jahren unter Leitung von Charles Krebs wurden von manchen Flächen
            Räuber ferngehalten, auf anderen wurde zugefüttert, auf einer dritten Gruppe beides. Die
            Hasenzahl stieg mit weniger Räubern etwa auf das Doppelte, mit Zusatzfutter etwa auf das
            Dreifache und mit beidem etwa auf das Elffache. Nahrung und Räuber wirken zusammen, und
            außer dem Luchs schlagen mehrere Räuber Hasen (Kojoten, Habichte, Virginia-Uhus).
          </li>
          <li>
            Der Luchs dagegen hängt tatsächlich vom Hasen ab: Sein Zyklus folgt seiner Nahrung, statt
            den Hasenzyklus im Alleingang zu verursachen.
          </li>
        </ul>

        <h2>Was das Modell weglässt</h2>
        <p>
          Das Grundmodell ist eine Idealisierung, und eine empfindliche. Seine Schwingungen klingen
          weder ab noch schaukeln sie sich auf, und ihre Größe hängt für immer davon ab, wo die
          Populationen zufällig gestartet sind. So verhalten sich wirkliche Systeme nicht. Außerdem
          lässt das Modell die Beute ohne Räuber grenzenlos wachsen, nimmt an, dass ein Räuber nie satt
          wird, und gibt der Beute kein Versteck. Als der russische Biologe Georgi Gause die Idee in
          den 1930er-Jahren mit dem einzelligen Räuber <em>Didinium</em> und seiner Beute
          <em> Paramecium</em> im Glasröhrchen prüfte, gab es überhaupt keine dauerhaften Zyklen: Der
          Räuber fraß die letzte Beute und verhungerte dann. Die Beute überlebte nur, wenn Gause ihr ein
          Versteck bot oder von Zeit zu Zeit neue Tiere zusetzte.
        </p>
        <p>
          Eine Kapazitätsgrenze für die Beute macht aus den endlosen Schleifen eine Spirale hin zu
          einem stabilen Gleichgewicht. Ein Rückzugsraum hält ein Minimum an Beute am Leben. Für echte
          Zyklen braucht es mehr, etwa Zeitverzögerungen, einen Räuber, der satt wird, oder eine
          Landschaft aus vielen Teilflächen. Der bleibende Wert des Modells liegt in der Einsicht, dass
          die Wechselwirkung <em>selbst</em> Schwankungen erzeugen kann, ganz ohne Änderung des
          Wetters.
        </p>
      </>
    ),
    lab: {
      title: "Luchs und Hase in Gleichungen",
      intro: (
        <>
          <p>
            Das linke Diagramm zeigt Beute und Räuber über sechzig Jahre, berechnet aus den
            Lotka-Volterra-Gleichungen; das rechte trägt die Räuber gegen die Beute auf, sodass ein
            Zyklus zu einer geschlossenen Schleife um den Gleichgewichtspunkt wird. Zieh den Startpunkt
            im rechten Diagramm oder nimm die Schieberegler. Die beiden Schalter ergänzen, was dem
            Grundmodell fehlt: eine Kapazitätsgrenze für die Beute und einen Rückzugsraum, in dem
            fünfzehn Beutetiere sicher sind. Die Anzeige &bdquo;Integrationsfehler&ldquo; zeigt, wie gut
            die Rechnung eine Größe erhält, die die Grundgleichungen exakt bewahren; sie prüft die
            Arithmetik, nicht die Natur.
          </p>
          <ul>
            <li>Setz den Startpunkt auf den Gleichgewichtspunkt. Was geschieht? Verschiebe ihn dann ein wenig und dann weit.</li>
            <li>Lies ab, um wie viele Jahre das Räubermaximum dem Beutemaximum folgt, und vergleiche mit der Periodenlänge.</li>
            <li>Erhöhe die Wachstumsrate der Beute. Wessen Gleichgewichtswert ändert sich, der der Beute oder der des Räubers?</li>
            <li>Schalte die Kapazitätsgrenze der Beute ein. Was wird aus der Schleife?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie verhalten sich die beiden Kurven im Lotka-Volterra-Modell zueinander?",
        choices: [
          "Beide erreichen ihr Maximum im selben Jahr",
          "Die Maxima des Räubers folgen denen der Beute mit Verzögerung",
          "Die Maxima der Beute folgen denen des Räubers mit kurzer Verzögerung",
          "Die Räuberkurve ist flach, während die Beutekurve schwingt",
        ],
        answer: 1,
        explain:
          "Räuber vermehren sich erst, nachdem Beute reichlich geworden ist, also kommt ihr Maximum später: im Grundmodell eine Viertelperiode später.",
      },
      {
        q: "Ein Breitbandinsektizid tötet 80 % der Blattläuse und 80 % der Marienkäfer, die sie fressen. Was sagt die dritte Lotka-Volterra-Regel voraus?",
        choices: [
          "Die Blattläuse erholen sich zuerst und können häufiger werden als zuvor",
          "Die Marienkäfer erholen sich zuerst und vernichten die restlichen Blattläuse",
          "Beide erholen sich gleich schnell und kehren gemeinsam zum alten Gleichgewicht zurück",
          "Keine der beiden Populationen kann sich von so hohen Verlusten erholen",
        ],
        answer: 0,
        explain:
          "Die Beute erholt sich rasch, sobald ihre Räuber selten sind, während die Räuber auf Nahrung warten müssen. Gleiche Verluste für beide begünstigen die Beute.",
      },
      {
        q: "Was hat die Hudson's Bay Company tatsächlich aufgezeichnet?",
        choices: [
          "Die Zahl lebender Luchse und Hasen aus jährlichen Zählungen",
          "Die Zahl der Hasen, die jeder Luchs pro Saison fraß",
          "Die von Luchsen besiedelte Waldfläche in ganz Kanada",
          "Die Zahl der Felle, die Fallensteller zum Verkauf brachten",
        ],
        answer: 3,
        explain:
          "Die berühmten Kurven sind Pelzeingänge. Sie bilden die Tierbestände einigermaßen ab, aber auch den Aufwand der Fallensteller und den Pelzmarkt.",
      },
      {
        q: "Was zeigten die Freilandversuche im Yukon über den Zyklus des Schneeschuhhasen?",
        choices: [
          "Allein der Luchs treibt ihn an; das Nahrungsangebot hat keine messbare Wirkung",
          "Allein die Nahrung treibt ihn an; Räuber haben keine messbare Wirkung",
          "Nahrung und Räuber wirken zusammen, und ihre gemeinsame Wirkung ist die größte",
          "Den Zyklus erzeugen die Fallensteller selbst; in der unberührten Natur gibt es ihn nicht",
        ],
        answer: 2,
        explain:
          "Ohne Räuber verdoppelte sich die Hasenzahl etwa, mit Zusatzfutter verdreifachte sie sich, und beides zusammen ließ sie auf rund das Elffache steigen: mehr als jedes für sich.",
      },
      {
        q: "Gauses Didinium fraß alle Paramecien und verhungerte dann. Auf welche Lücke des einfachen Modells weist das hin?",
        choices: [
          "Echte Beute braucht Verstecke oder Zuwanderung, um bei kleinen Zahlen zu überleben",
          "Echte Räuber wachsen auch ohne jede Nahrung exponentiell",
          "Echte Beutepopulationen haben unter natürlichen Bedingungen nie eine eigene Kapazitätsgrenze",
          "Echte Zyklen werden immer von den Jahreszeiten verursacht",
        ],
        answer: 0,
        explain:
          "Im kleinen, gleichförmigen Röhrchen konnte sich die Beute nirgends verstecken. Mit einem Rückzugsraum oder mit Neuankömmlingen von außen konnten Räuber und Beute fortbestehen.",
      },
    ],
  },

  /* ================================================================ */
  "living-together": {
    Theory: () => (
      <>
        <h2>Konkurrenz</h2>
        <p>
          Wo immer eine Ressource knapp ist, konkurrieren die, die sie brauchen.
          <strong> Intraspezifische</strong> Konkurrenz, zwischen Artgenossen, ist die härteste, denn
          sie brauchen genau dasselbe; sie ist es, die exponentielles Wachstum zur logistischen Kurve
          biegt. <strong>Interspezifische</strong> Konkurrenz herrscht zwischen Arten, die einen Teil
          ihrer Ansprüche teilen: Buchen- und Eichenkeimlinge um Licht, Schleiereule und Turmfalke um
          Wühlmäuse.
        </p>

        <h2>Gause und das Konkurrenzausschlussprinzip</h2>
        <p>
          1934 züchtete Georgi Gause zwei Arten des einzelligen Pantoffeltierchens <em>Paramecium</em>
          in Röhrchen mit einer festen Tagesration Bakterien. Allein wuchs jede Art logistisch bis zu
          einem stabilen Wert. Gemeinsam nahm <em>P. aurelia</em> stets zu, und <em>P. caudatum</em>
          starb stets aus. Aus diesem und ähnlichen Versuchen stammt das
          <strong> Konkurrenzausschlussprinzip</strong>: Zwei Arten, die auf dieselbe begrenzende
          Ressource in derselben Weise angewiesen sind, können nicht auf Dauer nebeneinander bestehen;
          die Art, die sie etwas besser nutzt, verdrängt die andere (Konkurrenzausschluss).
        </p>
        <p>
          Als Gause <em>P. caudatum</em> mit <em>P. bursaria</em> zusammenbrachte, überlebten beide. Die
          eine Art fraß Bakterien, die in der Flüssigkeit schwebten, die andere vor allem Hefe am Boden
          des Röhrchens. Sie hatten den Lebensraum aufgeteilt.
        </p>

        <h2>Die ökologische Nische</h2>
        <p>
          Die <strong>ökologische Nische</strong> einer Art ist die Gesamtheit der Bedingungen, die sie
          erträgt, und der Ressourcen, die sie nutzt: was sie frisst, wann sie aktiv ist, wo sie
          nistet, welche Temperaturen sie aushält. Die Nische ist kein Ort. Sie gleicht eher einem
          Beruf als einer Adresse. Das Konkurrenzausschlussprinzip lautet dann: Keine zwei Arten können
          am selben Ort auf Dauer genau dieselbe Nische besetzen.
        </p>
        <p>
          Der Bereich, den eine Art allein nutzen könnte, ist ihre <strong>Fundamentalnische</strong>;
          der Teil, den sie zwischen Konkurrenten und Feinden tatsächlich besetzt, ihre
          <strong> Realnische</strong>. Joseph Connell zeigte den Unterschied um 1960 an der
          schottischen Küste. Die kleine Seepocke <em>Chthamalus</em> lebt in einem Band hoch oben am
          Fels, die größere <em>Semibalanus</em> darunter. Als Connell <em>Semibalanus</em> entfernte,
          breitete sich <em>Chthamalus</em> nach unten aus und überlebte dort gut. Auf den oberen
          Streifen beschränkt hatte sie ihr Konkurrent, der sie erdrückte oder unterwuchs.
          <em> Semibalanus</em> konnte nicht nach oben ausweichen, weil sie dort austrocknet.
        </p>

        <h2>Teilen durch Aufteilen</h2>
        <p>
          Ähnliche Arten, die dennoch zusammenleben, unterscheiden sich bei genauem Hinsehen meist in
          irgendeiner Hinsicht. Robert MacArthur beobachtete in den 1950er-Jahren fünf
          Waldsängerarten, die in denselben Fichten Nahrung suchten, und fand, dass jede die meiste
          Zeit in einem anderen Teil des Baumes verbrachte: eine im Wipfel, eine nahe am Stamm, eine an
          den Spitzen der unteren Äste. Das ist <strong>Ressourcenaufteilung</strong>. Über viele
          Generationen kann Konkurrenz sogar die Arten selbst verschieben. Wo zwei von Darwins
          Grundfinken auf derselben Galápagos-Insel leben, unterscheiden sich ihre Schnabelgrößen
          stärker als dort, wo jede allein lebt, ein Muster, das <strong>Merkmalsverschiebung</strong>
          (Kontrastbetonung) heißt.
        </p>
        <p>
          Das Lotka-Volterra-Konkurrenzmodell fasst das in eine Zahl. Der
          <strong> Konkurrenzkoeffizient</strong> α gibt an, wie stark ein Individuum der anderen Art
          auf dich drückt, verglichen mit einem der eigenen. Bei α = 1 sind beide gleichwertig, und nur
          eine Art bleibt. Je weniger sich die Nahrungsspektren überlappen, desto kleiner wird α und
          desto leichter fällt die Koexistenz. Die Regel lautet: Jede Art muss sich selbst stärker
          begrenzen als die andere.
        </p>

        <h2>Von-, mit- und füreinander leben</h2>
        <table>
          <thead>
            <tr>
              <th>Beziehung</th>
              <th>Wirkung auf die beiden Partner</th>
              <th>Beispiel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Konkurrenz</td><td>− / −</td><td>Buchen- und Eichenkeimlinge im Schatten</td></tr>
            <tr><td>Räuber-Beute-Beziehung, Pflanzenfraß</td><td>+ / −</td><td>Fuchs und Wühlmaus; Raupe und Eichenblatt</td></tr>
            <tr><td>Parasitismus</td><td>+ / −</td><td>Zecke am Reh; Mistel am Apfelbaum</td></tr>
            <tr><td>Mutualismus</td><td>+ / +</td><td>Biene und Blüte; Baum und Mykorrhizapilz</td></tr>
            <tr><td>Kommensalismus</td><td>+ / 0</td><td>Seepocken, die auf einem Wal mitreisen</td></tr>
          </tbody>
        </table>
        <p>
          Im Englischen heißt jedes enge, dauerhafte Zusammenleben zweier Arten <em>symbiosis</em>, ob
          es beiden nützt oder nicht. Deutsche Schulbücher verwenden <strong>Symbiose</strong> meist
          enger, nur für den Fall des beiderseitigen Nutzens. Solche Partnerschaften halten einen
          großen Teil der belebten Welt zusammen. Etwa neun von zehn Landpflanzenarten haben
          <strong> Mykorrhiza</strong>: Pilzfäden in und an den Wurzeln, die Wasser und Phosphat
          liefern und Zucker erhalten. Eine Flechte ist ein Pilz, der Algen oder Cyanobakterien
          beherbergt. Riffkorallen sind auf Algen in ihren Zellen angewiesen, Rinder auf die Mikroben
          im Pansen, die für sie Zellulose verdauen.
        </p>
        <div className="callout note">
          <span className="co-title">Die Kategorien sind nicht starr</span>
          <p>
            Dasselbe Paar kann auf der Skala wandern. Ein Mykorrhizapilz, der einem Baum auf armem
            Boden hilft, kann ihn auf gedüngtem Boden mehr kosten, als er einbringt. Putzerfische
            entfernen Parasiten von größeren Fischen, beißen aber auch in gesunde Haut, wenn sie
            können. Die Tabelle beschreibt die Nettowirkung unter bestimmten Bedingungen, nicht den
            Charakter einer Art.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wie verschieden ist verschieden genug?",
      intro: (
        <>
          <p>
            Zwei Arten fressen entlang einer Achse der Nahrungsgröße; jedes Nahrungsspektrum ist eine
            Glockenkurve gleicher Breite. Der erste Schieberegler rückt die Spektren auseinander, und
            das Labor berechnet aus ihrer Überlappung den Konkurrenzkoeffizienten α. Der zweite stellt
            die Kapazitätsgrenze von Art 2 ein (Art 1 hat 100). Darunter rechnet das Modell beide,
            beginnend mit je zehn Individuen. Manche Einstellungen pendeln sich in wenigen Jahren ein,
            andere brauchen Jahrhunderte; deshalb passt das Zeitdiagramm seine Spanne an die Zeit an,
            die die beiden brauchen, und eine Anzeige nennt diese Zeit in Jahren. Rechts hat jede Art
            eine Linie, auf der ihr Wachstum null ist. Ob und wo sich die Linien kreuzen, entscheidet
            über den Ausgang.
          </p>
          <ul>
            <li>Leg beide Spektren an dieselbe Stelle und gib Art 2 eine Kapazität von 110. Wer gewinnt, und wie lange dauert es?</li>
            <li>Rück die Spektren nun auseinander, bis beide bestehen bleiben. Wie groß ist α an diesem Punkt?</li>
            <li>Wie ungleich dürfen die Kapazitäten sein, wenn die Spektren zwei Nischenbreiten auseinanderliegen, ehe eine Art ausgeschlossen wird?</li>
            <li>Stell gleiche Spektren und gleiche Kapazitäten ein. Warum kann das Modell keinen Sieger nennen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was besagt das Konkurrenzausschlussprinzip?",
        choices: [
          "Räuber schließen ihre Beute stets von den besten Lebensräumen aus",
          "Artgenossen konkurrieren niemals miteinander",
          "Zwei Arten, die dieselbe Ressource in derselben Weise begrenzt, können nicht auf Dauer koexistieren",
          "Zwei beliebige Arten eines Lebensraums rotten einander aus",
        ],
        answer: 2,
        explain:
          "Ausschluss ist nur zu erwarten, wenn die Nischen übereinstimmen. Arten, die sich in ihrer Nutzung genug unterscheiden, können nebeneinander leben.",
      },
      {
        q: "Welche Aussage beschreibt eine ökologische Nische am besten?",
        choices: [
          "Die genaue Stelle, an der ein Tier sein Nest baut und seine Jungen aufzieht",
          "Das Verbreitungsgebiet einer Art auf der Landkarte",
          "Die Trophieebene, auf der eine Art frisst",
          "Die Gesamtheit der Bedingungen und Ressourcen, die eine Art nutzt",
        ],
        answer: 3,
        explain:
          "Die Nische ist die Art und Weise, wie eine Art ihr Auskommen findet: Nahrung, Zeiten, Raum, ertragene Bedingungen. Sie ist eine Rolle, kein Ort.",
      },
      {
        q: "Als Connell die Seepocke Semibalanus vom unteren Fels entfernte, breitete sich Chthamalus nach unten aus. Was zeigt das?",
        choices: [
          "Die Realnische von Chthamalus ist kleiner als ihre Fundamentalnische",
          "Chthamalus kann unterhalb der Hochwasserlinie gar nicht überleben",
          "Die beiden Seepocken leben in einem Mutualismus",
          "Semibalanus verträgt Austrocknung bei Ebbe deutlich besser als Chthamalus",
        ],
        answer: 0,
        explain:
          "Chthamalus könnte weiter unten leben; die Konkurrenz hielt sie fern. Was eine Art allein besetzen könnte, ist ihre Fundamentalnische, was sie in Gesellschaft besetzt, ihre Realnische.",
      },
      {
        q: "Fünf Waldsängerarten suchen in denselben Fichten Nahrung, jede vor allem in einem anderen Teil der Krone. Das ist ein Beispiel für …",
        choices: [
          "Konkurrenzausschluss",
          "Ressourcenaufteilung",
          "Kommensalismus",
          "Merkmalsverschiebung",
        ],
        answer: 1,
        explain:
          "Indem sie verschiedene Teile des Baumes nutzen, überschneiden sich die Waldsänger weniger in dem, was sie nehmen, und das ermöglicht ihnen die Koexistenz.",
      },
      {
        q: "Ein Baum liefert einem Pilz an seinen Wurzeln Zucker, und der Pilz liefert dem Baum Wasser und Phosphat. Was für eine Beziehung ist das?",
        choices: [
          "Parasitismus, weil der Pilz am Baum lebt",
          "Kommensalismus, weil nur ein Partner gewinnt",
          "Konkurrenz, weil beide Phosphat brauchen",
          "Mutualismus, weil beide Partner gewinnen",
        ],
        answer: 3,
        explain:
          "Mykorrhiza nützt unter normalen Bedingungen beiden Seiten und ist damit ein Mutualismus (im deutschen Schulbuch: eine Symbiose). Die meisten Landpflanzen haben sie.",
      },
    ],
  },
};

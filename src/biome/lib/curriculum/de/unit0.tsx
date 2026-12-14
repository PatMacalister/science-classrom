import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  ecosystems: {
    Theory: () => (
      <>
        <h2>Ebenen der belebten Welt</h2>
        <p>
          Ökologie ist die Wissenschaft davon, wie Lebewesen mit ihrer Umgebung und miteinander
          zurechtkommen. Sie arbeitet auf mehreren Maßstabsebenen zugleich, und es lohnt sich, die Begriffe
          auseinanderzuhalten:
        </p>
        <table>
          <thead>
            <tr>
              <th>Ebene</th>
              <th>Was sie ist</th>
              <th>Beispiel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Organismus</td><td>ein einzelnes Lebewesen</td><td>eine Buche</td></tr>
            <tr><td>Population</td><td>alle Individuen einer Art in einem Gebiet</td><td>die Buchen eines Waldes</td></tr>
            <tr><td>Lebensgemeinschaft (Biozönose)</td><td>alle Populationen, die dort zusammenleben</td><td>Buchen, Pilze, Rehe, Spechte, Käfer …</td></tr>
            <tr><td>Ökosystem</td><td>die Lebensgemeinschaft samt ihrer unbelebten Umwelt (Biotop)</td><td>der Wald mit Boden, Wasser, Luft und Licht</td></tr>
            <tr><td>Biom</td><td>ein Großraum mit einheitlichem Vegetationstyp und Klima</td><td>der sommergrüne Laubwald</td></tr>
            <tr><td>Biosphäre</td><td>alle Orte der Erde, an denen Leben vorkommt</td><td>von Tiefseequellen bis in die hohe Atmosphäre</td></tr>
          </tbody>
        </table>
        <p>
          Ein Ökosystem hat keine feste Größe. Ein morscher Baumstamm, ein Teich und die ganze Ostsee
          sind Ökosysteme; die Grenze ziehst du dort, wo sie dir hilft, deine Frage zu beantworten.
        </p>

        <h2>Abiotische und biotische Faktoren</h2>
        <p>
          Alles, was von außen auf ein Lebewesen einwirkt, ist ein <strong>Umweltfaktor</strong>.
          <strong> Abiotische</strong> Faktoren sind die unbelebten: Temperatur, Licht, Wasser, Wind,
          Säuregrad und Mineralstoffgehalt des Bodens, Salz, Sauerstoff. <strong>Biotische</strong>
          Faktoren gehen von anderen Lebewesen aus: Nahrung, Konkurrenten, Fressfeinde, Parasiten,
          Partner und Artgenossen.
        </p>

        <h2>Toleranz: Wie viel ist zu viel?</h2>
        <p>
          Für jeden abiotischen Faktor hat eine Art einen <strong>Toleranzbereich</strong>. Trägt man
          auf, wie gut es ihr geht (Wachstum, Überleben, Nachkommen), ergibt sich meist ein Buckel:
        </p>
        <ul>
          <li>in der Mitte das <strong>Optimum</strong>, wo es ihr am besten geht;</li>
          <li>beiderseits ein <strong>Pessimum</strong>, in dem sie überlebt, aber schlecht wächst und sich kaum fortpflanzt;</li>
          <li>jenseits von <strong>Minimum</strong> und <strong>Maximum</strong> kein Überleben mehr.</li>
        </ul>
        <p>
          Dass sowohl zu wenig <em>als auch</em> zu viel eine Grenze setzt, heißt Shelfords
          Toleranzgesetz. Arten mit schmaler Kurve sind <strong>Spezialisten</strong> (stenök): Die
          Bachforelle braucht kaltes, sauerstoffreiches Wasser und stirbt im warmen Tümpel. Arten mit
          breiter Kurve sind <strong>Generalisten</strong> (euryök): Ein Karpfen kommt mit fast jedem
          Wasser zurecht. Keines von beiden ist besser. Der Spezialist gewinnt meist in seinem engen
          Bereich; der Generalist kann an viel mehr Orten leben.
        </p>

        <h2>Der begrenzende Faktor</h2>
        <p>
          Ein Lebewesen ist allen Faktoren zugleich ausgesetzt, und derjenige, der am weitesten vom
          Optimum entfernt ist, bremst es. Ein Weizenfeld mit reichlich Wasser, Licht und Kalium, aber
          zu wenig Stickstoff bringt den Ertrag, den der Stickstoff zulässt; mehr Wasser ändert nichts.
          Das ist das <strong>Minimumgesetz</strong>, das der Chemiker Justus von Liebig in den
          1840er-Jahren bekannt machte. Man stellt es sich als Fass vor, das Wasser nur bis zur
          kürzesten Daube hält.
        </p>
        <div className="formula">
          Leistung ≈ die niedrigste der Leistungen, die jeder Faktor für sich allein zuließe
          <span className="note">eine Faustregel: In Wirklichkeit wirken Faktoren auch zusammen, Hitze ist zum Beispiel bei Wassermangel schwerer zu ertragen</span>
        </div>

        <h2>Wo eine Art leben könnte und wo sie lebt</h2>
        <p>
          Eine Toleranzkurve aus dem Gewächshaus zeigt das <strong>physiologische Optimum</strong>: wo
          die Art allein am besten wächst. Draußen hat sie Nachbarn. Die Waldkiefer ist in Mitteleuropa
          das Lehrbuchbeispiel. Allein gedeiht sie am besten auf gewöhnlichen, mäßig feuchten Böden. Im
          Wald gehören diese Standorte der Rotbuche, in deren Schatten kein Kiefernkeimling aufkommt.
          Kiefern herrschen deshalb auf trockenem Sand und an nassen Moorrändern vor, also dort, wo die
          Buche nicht mehr mithält. Wo eine Art tatsächlich vorkommt, ihr <strong>ökologisches
          Optimum</strong>, bestimmen abiotische Toleranz <em>und</em> biotische Faktoren gemeinsam.
        </p>
        <div className="callout note">
          <span className="co-title">Lebewesen als Messgeräte</span>
          <p>
            Weil Spezialisten nur unter eng umrissenen Bedingungen vorkommen, verrät ihre Anwesenheit
            etwas über den Ort. Brennnesseln zeigen stickstoffreichen Boden an; bestimmte Flechten
            verschwinden, wo die Luft mit Schwefeldioxid belastet ist; Steinfliegenlarven im Bach
            stehen für sauberes, sauerstoffreiches Wasser. Solche Arten heißen
            <strong> Zeigerarten</strong> (Bioindikatoren).
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zwei Arten auf einem Gradienten",
      intro: (
        <>
          <p>
            Art A ist ein Spezialist mit engem Toleranzbereich für Temperatur und Feuchte; Art B ist ein
            Generalist mit breiten Kurven und anderen Optima. Zieh die grüne Marke am Gradienten entlang
            oder nimm die Schieberegler. Rechts zeigt je eine Probefläche, wie viele Pflanzen die
            Bedingungen tragen, und zwei Balken zeigen, wie gut jeder Faktor zur Art passt; der
            niedrigere Balken ist der begrenzende Faktor und rot gezeichnet. Die Leistung je Faktor ist
            eine Glockenkurve, das Gesamtergebnis der niedrigere der beiden Werte, wie in Liebigs Regel.
          </p>
          <ul>
            <li>Finde die Temperatur, bei der es beiden Arten gleich gut geht. Wer gewinnt links und rechts davon?</li>
            <li>Stell 12 °C ein, das Optimum von A, und trockne dann den Boden aus. Was begrenzt A jetzt?</li>
            <li>Wie breit ist der Temperaturbereich, in dem A überhaupt vorkommt, verglichen mit B?</li>
            <li>Finde Bedingungen, unter denen keine der beiden Arten leben kann.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Fische, Pflanzen, Schnecken und Bakterien eines Teichs bilden zusammen mit seinem Wasser, Schlamm und Sonnenlicht …",
        choices: ["eine Population", "ein Ökosystem", "eine Lebensgemeinschaft", "ein Biom"],
        answer: 1,
        explain:
          "Die Lebewesen allein sind eine Lebensgemeinschaft. Nimmt man die unbelebte Umwelt hinzu, mit der sie Stoffe und Energie austauschen, hat man ein Ökosystem.",
      },
      {
        q: "Was davon ist für einen Eichenkeimling ein biotischer Faktor?",
        choices: [
          "Der Säuregrad des Bodens, in dem er wächst",
          "Die Lichtmenge, die den Waldboden erreicht",
          "Die Zahl der Frostnächte im Frühjahr",
          "Rehe, die seine Triebe verbeißen",
        ],
        answer: 3,
        explain:
          "Biotische Faktoren gehen von anderen Lebewesen aus. Bodensäure, Licht und Frost sind abiotisch, auch wenn andere Organismen (die schattenden Bäume) sie verändern können.",
      },
      {
        q: "Eine Art hat eine sehr schmale Toleranzkurve für die Temperatur. Was folgt daraus?",
        choices: [
          "Sie ist ein Spezialist: Nur in einem kleinen Temperaturbereich geht es ihr gut",
          "Sie ist ein Generalist und kann fast überall auf der Erde leben",
          "Die Temperatur kann für sie in keinem Lebensraum der begrenzende Faktor sein, wo immer sie lebt",
          "Sie muss überall, wo sie vorkommt, ein schwacher Konkurrent sein",
        ],
        answer: 0,
        explain:
          "Eine schmale Kurve heißt Spezialist. In seinem Bereich verdrängt er oft Generalisten; außerhalb kann er nicht überleben.",
      },
      {
        q: "Ein Acker hat reichlich Wasser, Licht und Kalium, aber zu wenig Stickstoff. Was steigert nach dem Minimumgesetz den Ertrag?",
        choices: [
          "Mehr Wasser, denn von allen Faktoren wird Wasser in der größten Menge gebraucht",
          "Von jedem Faktor gleichzeitig etwas mehr, zu gleichen Teilen",
          "Mehr Stickstoff, denn er ist der Faktor im Minimum",
          "Nichts, denn die Pflanze ist bereits in ihrem Optimum",
        ],
        answer: 2,
        explain:
          "Der Faktor, der am weitesten vom Optimum entfernt ist, setzt die Grenze. Alles andere zu erhöhen hieße, die langen Dauben von Liebigs Fass zu verlängern.",
      },
      {
        q: "Waldkiefern wachsen allein am besten auf mäßig feuchtem Boden, herrschen in mitteleuropäischen Wäldern aber auf trockenem Sand und an Moorrändern vor. Warum?",
        choices: [
          "Kiefern brauchen Sand, um ihre Wurzeln zu verankern, und wachsen auf keinem anderen Boden",
          "Ihr physiologisches Optimum verschiebt sich mit dem Alter des Baumes",
          "Konkurrenz, vor allem der Schatten der Buche, drängt sie an den Rand",
          "Feuchte Böden sind für die Keimung von Nadelbäumen stets zu kalt",
        ],
        answer: 2,
        explain:
          "Physiologisches Optimum (allein) und ökologisches Optimum (mit Konkurrenten) fallen auseinander. Der Buchenschatten schließt Kiefernkeimlinge von den besten Standorten aus.",
      },
    ],
  },

  /* ================================================================ */
  "energy-pyramids": {
    Theory: () => (
      <>
        <h2>Drei Arten, den Lebensunterhalt zu verdienen</h2>
        <p>
          <strong>Produzenten</strong> (Pflanzen, Algen, manche Bakterien) bauen mit der Energie des
          Sonnenlichts aus Kohlenstoffdioxid und Wasser Zucker auf. <strong>Konsumenten</strong> fressen
          andere Lebewesen: Pflanzenfresser fressen Produzenten, Fleischfresser fressen Tiere.
          <strong> Destruenten</strong>, vor allem Pilze und Bakterien, zersetzen alles, was stirbt oder
          ausgeschieden wird, und geben die Mineralstoffe an den Boden zurück. Jede Ernährungsstufe ist
          eine <strong>Trophieebene</strong>: Produzenten sind Ebene 1, Pflanzenfresser
          (Primärkonsumenten) Ebene 2, deren Räuber (Sekundärkonsumenten) Ebene 3 und so weiter.
        </p>

        <h2>Brutto- und Nettoproduktion</h2>
        <p>
          Vom Sonnenlicht, das ein Blatt erreicht, landet nur rund ein Prozent als Energie im Zucker.
          Die gesamte gebundene Menge ist die <strong>Bruttoprimärproduktion</strong> (BPP). Etwa die
          Hälfte davon veratmen die Pflanzen selbst. Was bleibt, die
          <strong> Nettoprimärproduktion</strong> (NPP), ist neue Pflanzenmasse — und das gesamte Budget
          für jedes Tier, jeden Pilz und jede Mikrobe im Ökosystem.
        </p>
        <div className="formula">
          NPP = BPP − Atmung der Produzenten
          <span className="note">ein Laubwald der gemäßigten Zone bindet netto rund 20.000 kJ pro Quadratmeter und Jahr; eine Wüste ein Zehntel davon oder weniger</span>
        </div>

        <h2>Wohin die Energie bei jedem Schritt geht</h2>
        <p>Verfolge die Energie im Gras einer Wiese, von der eine Wühlmauspopulation lebt:</p>
        <ul>
          <li>das meiste Gras wird von den Mäusen <strong>nie gefressen</strong>; es stirbt ab und geht an die Destruenten;</li>
          <li>ein Teil des Gefressenen wird <strong>nicht verdaut</strong> und als Kot ausgeschieden;</li>
          <li>das meiste Verdaute wird <strong>veratmet</strong>: Es treibt das Tier an und geht als Wärme verloren;</li>
          <li>nur der kleine Rest wird <strong>neue Maus</strong>: Wachstum und Nachwuchs. Nur davon kann ein Fuchs leben.</li>
        </ul>
        <p>
          Der Anteil der Produktion einer Ebene, der zur Produktion der nächsten wird, ist die
          <strong> trophische Transfereffizienz</strong>. Im Mittel über viele Ökosysteme liegt sie bei
          etwa 10 %, daher die &bdquo;Zehn-Prozent-Regel&ldquo;. Nimm sie als groben Mittelwert. Gemessene
          Werte reichen von etwa 2 % bis über 20 %. Gleichwarme Tiere verbrauchen den größten Teil ihrer
          Nahrung fürs Warmhalten und geben wenig weiter; wechselwarme Tiere und die Plankton-Nahrungsketten
          des Meeres sind effizienter.
        </p>
        <div className="formula">
          Energie auf Ebene n ≈ NPP × (Effizienz)ⁿ⁻¹
          <span className="note">mit 10 %: Ebene 2 bekommt ein Zehntel der NPP, Ebene 3 ein Hundertstel, Ebene 4 ein Tausendstel</span>
        </div>

        <h2>Drei Arten von Pyramiden</h2>
        <p>
          Stapelt man die Ebenen als Balken, entsteht eine ökologische Pyramide. Es kommt darauf an,
          welche Größe man aufträgt:
        </p>
        <ul>
          <li>
            Eine <strong>Energiepyramide</strong> zeigt die Energie, die pro Jahr durch jede Ebene fließt.
            Sie wird nach oben immer schmaler, denn bei jedem Schritt geht Energie verloren und keine
            entsteht neu.
          </li>
          <li>
            Eine <strong>Biomassepyramide</strong> zeigt die Masse, die in einem Augenblick lebt. Sie kann
            auf dem Kopf stehen: Im freien Wasser kann eine kleine Masse sich schnell teilender Algen
            eine größere Masse langsam wachsenden Zooplanktons ernähren, weil die Algen binnen Tagen
            gefressen und ersetzt werden.
          </li>
          <li>
            Eine <strong>Zahlenpyramide</strong> zählt Individuen und steht immer dann kopf, wenn die
            Produzenten groß sind: Eine Eiche ernährt Tausende Raupen.
          </li>
        </ul>

        <h2>Warum große Raubtiere selten sind</h2>
        <p>
          Die Rechnung erklärt mehrere Tatsachen auf einmal. Nahrungsketten haben selten mehr als vier
          oder fünf Ebenen, weil für eine Population auf der sechsten zu wenig Energie übrig bleibt.
          Spitzenräuber sind wenige und brauchen riesige Reviere: Ein Wolfsrudel in Mitteleuropa nutzt
          150 bis 350 Quadratkilometer. Und ein großer Räuber kann nur dort leben, wo unter ihm genug
          Land oder Meer intakt geblieben ist — deshalb verschwinden solche Tiere als Erste, wenn der
          Lebensraum schrumpft.
        </p>
        <div className="callout note">
          <span className="co-title">Was nicht dünner wird: langlebige Gifte</span>
          <p>
            Energie geht bei jedem Schritt verloren, aber ein Stoff, den ein Tier weder abbauen noch
            ausscheiden kann, bleibt. Jeder Räuber frisst viele Beutetiere, also steigt die Konzentration
            von Ebene zu Ebene. Das Insektizid DDT erreichte fischfressende Vögel in Konzentrationen, die
            um ein Vielfaches über denen im Wasser lagen, machte ihre Eierschalen dünn und rottete
            Fischadler und Wanderfalken in Teilen Europas und Nordamerikas beinahe aus, ehe es in den
            1970er-Jahren für die Landwirtschaft verboten wurde.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wie viele Räuber ernährt das Land?",
      intro: (
        <>
          <p>
            Wähle die Vegetation (sie legt die Nettoprimärproduktion fest), die Transfereffizienz und die
            Zahl der Trophieebenen. Die Pyramide zeigt die Energie, die pro Quadratmeter und Jahr durch
            jede Ebene fließt; ihre Balken sind logarithmisch gezeichnet, sonst wären die oberen Ebenen
            dünner als ein Haar. Wähle dann die Größe der Landschaft und einen Spitzenräuber. Das Labor
            teilt die Energie, die auf der obersten Ebene ankommt, durch den Jahresbedarf eines Tieres.
            Das ist eine Obergrenze: Kein Räuber erwischt alles, was seine Ebene hervorbringt. Die
            Produktionswerte und Energiebedarfe sind gerundete Schätzwerte; die Bedarfe gelten für
            erwachsene Tiere.
          </p>
          <ul>
            <li>Wie viele Füchse ernähren 100 km² Wald mit den Voreinstellungen auf Ebene 4? Wie viele auf Ebene 3?</li>
            <li>Ändere die Effizienz von 10 % auf 5 %. Um welchen Faktor sinkt die Zahl auf Ebene 4?</li>
            <li>Wie viel Land braucht ein Wolf als Tertiärkonsument im Grasland?</li>
            <li>Kann eine Wüste von 1.000 km² auf Ebene 5 überhaupt Wölfe ernähren?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Ein Wald hat eine Nettoprimärproduktion von 20.000 kJ pro m² und Jahr. Wie viel Energie fließt bei einer Transfereffizienz von 10 % je Schritt durch die Sekundärkonsumenten (Trophieebene 3), in kJ pro m² und Jahr?",
        answer: 200,
        unit: "kJ/m²/a",
        tolerancePct: 1,
        hint: "Ebene 2 bekommt 10 % der NPP; Ebene 3 bekommt 10 % davon.",
        explain: "20.000 × 0,1 × 0,1 = 200 kJ pro m² und Jahr: ein Hundertstel dessen, was die Pflanzen erzeugt haben.",
      },
      {
        prompt:
          "Algen in einem See haben eine Bruttoprimärproduktion von 2.400 g Trockenmasse pro m² und Jahr und verbrauchen 55 % davon in ihrer eigenen Atmung. Wie groß ist die Nettoprimärproduktion, in g pro m² und Jahr?",
        answer: 1080,
        unit: "g/m²/a",
        tolerancePct: 1,
        hint: "NPP = BPP − Atmung. Werden 55 % veratmet, bleiben 45 %.",
        explain: "2.400 × 0,45 = 1.080 g pro m² und Jahr. Nur das steht allem zur Verfügung, was Algen frisst.",
      },
      {
        prompt:
          "Auf einem Grasland erreichen 100 kJ pro m² und Jahr die Ebene der Füchse. Ein Fuchs braucht etwa 900.000 kJ pro Jahr. Wie groß ist die kleinste Fläche, die einen Fuchs ernähren könnte, in m²?",
        answer: 9000,
        unit: "m²",
        tolerancePct: 1,
        hint: "Fläche = benötigte Energie ÷ verfügbare Energie pro Quadratmeter.",
        explain:
          "900.000 ÷ 100 = 9.000 m², knapp ein Hektar — wenn der Fuchs alles erwischte, was nie der Fall ist. Echte Fuchsreviere messen Dutzende bis Hunderte Hektar.",
      },
    ],
    quiz: [
      {
        q: "Was ist die Nettoprimärproduktion?",
        choices: [
          "Die Energie, die Produzenten nach Abzug ihrer eigenen Atmung speichern",
          "Das gesamte Sonnenlicht, das in einem Jahr auf ein Ökosystem fällt",
          "Die Energie, die Pflanzenfresser im Lauf eines Jahres mit ihrer Nahrung aufnehmen",
          "Die gesamte durch Fotosynthese gebundene Energie vor allen Verlusten",
        ],
        answer: 0,
        explain:
          "Die Bruttoproduktion ist alles, was die Fotosynthese bindet. Etwa die Hälfte veratmen die Pflanzen; vom Rest, der Nettoproduktion, lebt das übrige Ökosystem.",
      },
      {
        q: "Warum steht so wenig von der Energie in der Nahrung eines Pflanzenfressers seinen Räubern zur Verfügung?",
        choices: [
          "Räuber können nur einen winzigen Teil des Fleisches verdauen, das sie verschlingen",
          "Pflanzenfresser speichern die meiste Energie in Knochen und Fell",
          "Das meiste wird veratmet und geht als Wärme verloren oder bleibt unverdaut",
          "Energie wird vernichtet, sobald ein Tier ein anderes frisst",
        ],
        answer: 2,
        explain:
          "Energie wird nie vernichtet, aber das meiste Gefressene treibt das eigene Leben an und geht als Wärme verloren oder wird unverdaut ausgeschieden. Nur Wachstum und Nachwuchs sind fressbar.",
      },
      {
        q: "Die „Zehn-Prozent-Regel“ beschreibt man am besten als …",
        choices: [
          "ein exaktes Gesetz, das zwischen zwei beliebigen Trophieebenen gilt",
          "den Anteil des Sonnenlichts, den Pflanzen in Zucker umwandeln",
          "eine Regel für Landökosysteme, die im Meer nie zutrifft",
          "einen groben Mittelwert; gemessene Effizienzen streuen stark",
        ],
        answer: 3,
        explain:
          "Gemessene Transfereffizienzen reichen je nach Organismen von etwa 2 % bis über 20 %. Zehn Prozent sind ein bequemer Mittelwert, kein Gesetz.",
      },
      {
        q: "Welche Pyramide kann niemals auf dem Kopf stehen?",
        choices: [
          "Die Zahlenpyramide",
          "Die Energiepyramide",
          "Die Biomassepyramide",
          "Alle drei können kopfstehen",
        ],
        answer: 1,
        explain:
          "Der Energiefluss pro Jahr muss bei jedem Schritt schrumpfen. Biomasse und Zahlen sind Momentaufnahmen und können oben größer sein, wenn die Ebene darunter schnell ersetzt wird oder aus großen Individuen besteht.",
      },
      {
        q: "Ein langlebiges Gift wie DDT reichert sich auf höheren Trophieebenen an, weil …",
        choices: [
          "Spitzenräuber das Gift zur Verteidigung gegen Rivalen selbst herstellen",
          "das Gift entsteht, wenn Energie als Wärme verloren geht",
          "Pflanzen mehr davon aufnehmen, als ein Tier je könnte",
          "es im Körper bleibt, während die Masse der Nahrung veratmet wird",
        ],
        answer: 3,
        explain:
          "Ein Räuber frisst im Lauf seines Lebens ein Vielfaches seines Gewichts an Beute. Die Nahrung wird veratmet, aber ein Stoff, der weder abgebaut noch ausgeschieden wird, bleibt und sammelt sich an.",
      },
    ],
  },

  /* ================================================================ */
  "food-webs": {
    Theory: () => (
      <>
        <h2>Von Ketten zu Netzen</h2>
        <p>
          Eine <strong>Nahrungskette</strong> ist ein einzelner Fresspfad: Gras → Wühlmaus → Fuchs. Sie
          ist eine nützliche Skizze und im Detail fast immer falsch, denn kaum ein Tier frisst nur eine
          Sache oder hat nur einen Feind. Ein Fuchs frisst Wühlmäuse, Hasen, Vögel, Käfer, Regenwürmer
          und Beeren. Er ist ein <strong>Allesfresser</strong> (Omnivor), der auf mehreren Trophieebenen
          zugleich frisst. Zeichnet man alle Fressbeziehungen einer Lebensgemeinschaft, entsteht ein
          <strong> Nahrungsnetz</strong>.
        </p>
        <p>
          Neben den Weideketten läuft die <strong>Detrituskette</strong>. Im Wald werden weit über neun
          Zehntel der Pflanzenproduktion nie lebend gefressen. Sie fallen als Streu und ernähren Pilze,
          Bakterien, Regenwürmer und Asseln, von denen wiederum Spitzmäuse, Käfer und Vögel leben.
        </p>

        <h2>Direkte und indirekte Wirkungen</h2>
        <p>
          In einem Netz erreicht die Änderung einer Population auch Arten, die ihr nie begegnen. Werden
          Füchse seltener, nehmen die Wühlmäuse zu (eine <strong>direkte</strong> Wirkung), das Gras, das
          die Mäuse fressen, nimmt ab, und den Habichten, die ebenfalls Mäuse jagen, geht es besser (zwei
          <strong> indirekte</strong> Wirkungen). Zwei Faustregeln helfen, das Vorzeichen vorherzusagen:
        </p>
        <ul>
          <li>entlang einer Kette wechselt die Wirkung eines Räubers: schlecht für seine Beute, gut für deren Nahrung;</li>
          <li>zwei Räuber mit gemeinsamer Beute konkurrieren, also nützt der Schaden des einen dem anderen.</li>
        </ul>

        <h2>Trophische Kaskaden</h2>
        <p>
          Läuft die Wirkung eines Spitzenräubers über mehrere Ebenen nach unten, sprechen Ökologen von
          einer <strong>trophischen Kaskade</strong>. Der klarste Fall stammt aus dem Nordpazifik.
          Seeotter fressen Seeigel, und Seeigel weiden Tang ab. An Aleuteninseln, an denen der
          Pelzhandel die Otter ausgerottet hatte, fanden James Estes und John Palmisano in den
          1970er-Jahren von Seeigeln kahl gefressene Meeresböden; an Inseln, an denen sich die Otter
          erholt hatten, standen dichte Tangwälder mit ihren Fischen und Wirbellosen.
        </p>
        <p>
          Gemeinschaften, die so vor allem von oben geformt werden, stehen unter
          <strong> Top-down-Kontrolle</strong>. Andere stehen unter <strong>Bottom-up-Kontrolle</strong>:
          Wie viele Pflanzenfresser und Räuber es gibt, hängt davon ab, wie viel die Pflanzen erzeugen,
          und das hängt von Nährstoffen, Wasser und Licht ab. Die meisten wirklichen Systeme zeigen
          beides zugleich, in Anteilen, die mit Ort und Jahreszeit wechseln.
        </p>

        <h2>Schlüsselarten</h2>
        <p>
          In den 1960er-Jahren entfernte Robert Paine eine einzige Seesternart, <em>Pisaster
          ochraceus</em>, von einem Stück Felsküste im US-Bundesstaat Washington, und zwar über Jahre
          immer wieder. Der Seestern frisst Miesmuscheln. Ohne ihn breiteten sich die Muscheln über den
          Fels aus und verdrängten Seepocken, Napfschnecken und Algen; die Artenzahl auf dem Fels sank
          etwa auf die Hälfte, nach Paines Zählung von fünfzehn auf acht. Paine nannte eine solche Art eine <strong>Schlüsselart</strong>: eine
          Art, deren Wirkung auf die Gemeinschaft weit größer ist, als ihre Zahl oder Masse vermuten
          lässt. Biber, die Teiche schaffen, und Feigenbäume, die tropische Tiere ernähren, wenn sonst
          nichts fruchtet, sind weitere Beispiele.
        </p>

        <div className="callout warn">
          <span className="co-title">Die Wölfe von Yellowstone: eine gute Geschichte, zu gut erzählt</span>
          <p>
            1995 und 1996 wurden im Yellowstone-Nationalpark wieder Wölfe angesiedelt. Die Zahl der
            Wapitis im Norden des Parks sank in den Folgejahren, und Weiden und Zitterpappeln erholten
            sich mancherorts. Populäre Filme folgern daraus, die Wölfe hätten &bdquo;die Flüsse
            verändert&ldquo;. So stark sind die Belege nicht. Die Wapitis wurden auch von Jägern
            außerhalb des Parks, von Bären und Pumas sowie von Dürre und strengen Wintern dezimiert. Die
            Erholung der Bäume ist lückenhaft, und wo die Biber nicht zurückgekehrt sind, haben sich
            viele Bäche nicht verändert. Die Forschung ist sich bis heute uneins, wie groß der Anteil
            der Wölfe ist. Der Umriss stimmt; die saubere Ursachenkette ist nicht belegt.
          </p>
        </div>

        <h2>Was ein Netzmodell sagen kann und was nicht</h2>
        <p>
          Das Labor unten behandelt zehn Arten als gekoppelte Gleichungen: Jede Art wächst oder
          schrumpft je nachdem, wie viel Nahrung sie findet und wie viele Feinde sie fressen. Ein
          solches Modell zeigt die <em>Logik</em> indirekter Wirkungen zuverlässig. Wirkliche Zahlen
          sagt es nicht vorher: Echte Tiere wechseln die Beute, wandern ab, lernen und pflanzen sich
          saisonal fort, und echte Netze haben Hunderte Arten. Ein Modell dieser Art ist ein Werkzeug
          für die Frage &bdquo;Was könnte folgen?&ldquo;; was tatsächlich folgte, klärt die
          Freilandstudie.
        </p>
      </>
    ),
    lab: {
      title: "Eine Art entfernen",
      intro: (
        <>
          <p>
            Zehn Arten auf vier Ebenen: Gras und Sträucher, vier Pflanzenfresser, Singvögel, die
            Heuschrecken fressen, und drei Räuber. Tippe eine Art an (oder wähle sie in der Liste) und
            entferne sie. Das Modell rechnet dann vierzig Jahre voraus. Die Kreisgrößen zeigen die
            Bestände am Ende, das Diagramm zeigt jede Art im Zeitverlauf in Prozent ihres Bestands im
            vollständigen Netz, und größter Gewinner und Verlierer sind grün und rot hervorgehoben.
            Entfernst du eine zweite Art, rechnet das Modell vom jetzigen Stand des Netzes weiter; eine
            entfernte Art lässt sich mit 5 % ihres üblichen Bestands zurückbringen.
          </p>
          <ul>
            <li>Entferne die Wölfe. Was geschieht mit den Hirschen und dann mit den Sträuchern?</li>
            <li>Entferne die Singvögel. Welche Pflanze leidet, obwohl kein Vogel sie je berührt hat?</li>
            <li>Entferne die Füchse. Warum gewinnen die Habichte?</li>
            <li>Entferne die Sträucher. Welche Art stirbt mit ihnen aus, und welchen Grund nennt die Anzeige?</li>
            <li>Setz zurück und entferne dann die Hirsche, die Hauptbeute der Wölfe. Warum geht der Bestand der Wölfe stark zurück, ohne dass sie aussterben?</li>
            <li>Bring die Wölfe nach dem Entfernen zurück. Kehrt das Netz zum alten Zustand zurück?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum beschreibt ein Nahrungsnetz eine Lebensgemeinschaft besser als eine Nahrungskette?",
        choices: [
          "Netze zeigen die als Wärme verlorene Energie, die Ketten grundsätzlich weglassen",
          "Ketten lassen sich nur für Ökosysteme im Meer zeichnen",
          "Die meisten Arten fressen mehrere andere und werden von mehreren gefressen",
          "Netze zeigen Destruenten, und Destruenten sind die Spitzenräuber",
        ],
        answer: 2,
        explain:
          "Eine Kette ist ein einzelner Pfad. Echte Konsumenten haben mehrere Nahrungsquellen und mehrere Feinde, und viele fressen auf mehr als einer Trophieebene.",
      },
      {
        q: "Seeotter fressen Seeigel; Seeigel fressen Tang. Was fand man dort, wo die Otter ausgerottet waren?",
        choices: [
          "Viele Seeigel und wenig Tang",
          "Wenige Seeigel und dichten Tang",
          "Weder Seeigel noch Tang",
          "Mehr Tang und mehr Seeigel",
        ],
        answer: 0,
        explain:
          "Ohne ihren Räuber vermehrten sich die Seeigel und weideten den Tang ab. Wo die Otter zurückkehrten, wurden Seeigel selten, und der Tangwald erholte sich.",
      },
      {
        q: "Was macht eine Art zur Schlüsselart?",
        choices: [
          "Sie ist die häufigste Art ihrer Lebensgemeinschaft",
          "Ihre Wirkung auf die Gemeinschaft ist groß im Vergleich zu ihrer Häufigkeit",
          "Sie steht auf der untersten Trophieebene und ernährt alle anderen Arten des Netzes",
          "Sie ist das größte Tier, das im Ökosystem lebt",
        ],
        answer: 1,
        explain:
          "Paines Seestern war weder häufig noch groß, und doch halbierte sein Entfernen beinahe die Artenzahl auf dem Fels.",
      },
      {
        q: "Der Fischbestand eines Sees steigt und fällt mit der Phosphormenge, die von Äckern eingeschwemmt wird. Das ist ein Beispiel für …",
        choices: [
          "Top-down-Kontrolle",
          "einen Schlüsselräuber",
          "Konkurrenzausschluss",
          "Bottom-up-Kontrolle",
        ],
        answer: 3,
        explain:
          "Das Nährstoffangebot begrenzt die Algen, die Algen begrenzen das Zooplankton und so weiter aufwärts: Kontrolle von der Basis des Netzes her.",
      },
      {
        q: "Was fasst die Belege zu den Wölfen von Yellowstone am treffendsten zusammen?",
        choices: [
          "Die Wapitis nahmen ab und manche Vegetation erholte sich, doch mehrere Ursachen wirkten mit",
          "Die Wölfe allein haben die Flüsse wiederhergestellt, wie sorgfältige Experimente inzwischen beweisen",
          "Die Wölfe hatten auf keine andere Art im Park eine messbare Wirkung",
          "Die Zahl der Wapitis stieg nach der Rückkehr der Wölfe wider Erwarten an",
        ],
        answer: 0,
        explain:
          "Der Rückgang der Wapitis und die teilweise Erholung von Weiden und Zitterpappeln sind real, aber Jagd, andere Räuber und das Wetter wirkten mit, und über den Anteil der Wölfe herrscht Uneinigkeit.",
      },
    ],
  },
};

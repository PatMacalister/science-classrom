import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "measuring-biodiversity": {
    Theory: () => (
      <>
        <h2>Drei Ebenen der Vielfalt</h2>
        <p>
          <strong>Biodiversität</strong> ist die Vielfalt des Lebens, und man beschreibt sie meist auf
          drei Ebenen: die <strong>genetische Vielfalt</strong> innerhalb einer Art (das Rohmaterial,
          das du bei Drift und Selektion kennengelernt hast), die <strong>Artenvielfalt</strong>
          innerhalb einer Lebensgemeinschaft und die <strong>Vielfalt der Ökosysteme</strong> einer
          Landschaft. Diese Lektion behandelt vor allem die mittlere, weil sie am häufigsten gemessen
          wird.
        </p>
        <p>
          Etwa zwei Millionen Arten sind beschrieben und benannt. Wie viele es gibt, weiß man nicht.
          Eine viel zitierte Schätzung von 2011 nennt für die Arten mit Zellkern rund 8,7 Millionen,
          mit einer Unsicherheit von mehr als einer Million nach oben und unten, und andere Methoden
          liefern ganz andere Zahlen. Für Bakterien hat niemand eine verlässliche Zahl. Die meisten
          Arten der Erde wurden nie beschrieben.
        </p>

        <h2>Stichproben</h2>
        <p>
          Da eine vollständige Zählung unmöglich ist, zählt man eine Stichprobe und schließt von ihr
          auf das Ganze. Das gelingt nur, wenn die Stichprobe so gewählt wird, dass die Vorlieben der
          Sammelnden nicht hineinspielen.
        </p>
        <ul>
          <li>
            <strong>Zählrahmen</strong> (Quadrate) sind Rahmen fester Größe, oft 1 m², die an zufälligen
            Stellen ausgelegt werden (nach Zufallszahlen, nicht &bdquo;wo es interessant
            aussieht&ldquo;). Alles darin wird bestimmt und gezählt. Sie eignen sich für Pflanzen und
            für Tiere, die an Ort und Stelle bleiben.
          </li>
          <li>
            <strong>Transekte</strong> sind Linien, entlang derer man in festen Abständen aufnimmt. Sie
            eignen sich für Gradienten: ein Ufer hinauf, vom Wald in die Wiese.
          </li>
          <li>
            Für bewegliche Tiere gibt es Fallen, Kescher, Zeitzählungen nach Sicht oder Gehör,
            Kamerafallen und zunehmend DNA-Spuren, die aus Wasser oder Boden gefiltert werden.
          </li>
          <li>
            Die <strong>Fang-Wiederfang-Methode</strong> schätzt die Größe einer Tierpopulation. Fange
            und markiere <em>M</em> Tiere und lass sie frei; fange später <em>C</em> Tiere, von denen
            <em> R</em> eine Markierung tragen. Haben sich die markierten gleichmäßig verteilt, dann
            ist <em>R/C</em> gleich <em>M/N</em>, also <em>N ≈ M · C / R</em>.
          </li>
        </ul>
        <p>
          Je mehr man sammelt, desto mehr Arten findet man, anfangs rasch und dann immer langsamer. Ein
          Diagramm der gefundenen Arten gegen den Aufwand, die <strong>Artensättigungskurve</strong>
          (Artenakkumulationskurve), zeigt, ob man dem Vorhandenen nahegekommen ist: Steigt sie noch
          steil, ist die Liste bei Weitem nicht vollständig. Daraus folgt auch, dass man Artenzahlen
          aus verschieden großen Stichproben nie direkt vergleichen darf.
        </p>

        <h2>Artenreichtum und Gleichverteilung</h2>
        <p>
          Der <strong>Artenreichtum</strong> <em>S</em> ist die Zahl der Arten. Er ist das einfachste
          Maß, und für Häufigkeiten ist er blind. Eine Wiese mit 91 Pflanzen eines Grases und je einer
          Pflanze von neun weiteren Arten hat denselben Artenreichtum wie eine Wiese mit je zehn
          Pflanzen, doch die zweite ist eindeutig die vielfältigere. Wie gleichmäßig sich die
          Individuen auf die Arten verteilen, ist die <strong>Gleichverteilung</strong> (Evenness).
          Diversitätsindizes verbinden beides.
        </p>
        <p>
          Den <strong>Simpson-Index der Diversität</strong> kennst du aus dem ersten Abschlussprojekt.
          Er ist die Wahrscheinlichkeit, dass zwei zufällig gezogene Individuen zu verschiedenen Arten
          gehören:
        </p>
        <div className="formula">
          1 − D = 1 − Σ n(n − 1) / (N(N − 1))
          <span className="note">n: Individuen einer Art, N: alle Individuen</span>
        </div>
        <p>
          Der <strong>Shannon-Index</strong> stammt aus der Informationstheorie und misst, wie unsicher
          du über die Art des nächsten Individuums bist, das du herausgreifst:
        </p>
        <div className="formula">
          H′ = − Σ pᵢ · ln pᵢ
          <span className="note">pᵢ: Anteil der Art i an allen Individuen (n/N); ln: natürlicher Logarithmus. Für S gleich häufige Arten ist H′ = ln S</span>
        </div>
        <p>
          Teilt man durch den höchsten Wert, der für die gefundene Artenzahl möglich ist, erhält man
          die Gleichverteilung auf einer Skala von 0 bis 1:
        </p>
        <div className="formula">
          J′ = H′ / ln S
        </div>
        <p>
          Der Simpson-Index reagiert vor allem auf die häufigen Arten, der Shannon-Index ist für
          seltene empfindlicher. Keiner ist der richtige. Eine sorgfältige Untersuchung nennt den
          Artenreichtum und mindestens einen Index und sagt, wie die Stichprobe gewonnen wurde.
        </p>

        <h2>Vielfalt auf verschiedenen Maßstabsebenen</h2>
        <p>
          Die Vielfalt eines Standorts heißt <strong>Alpha-Diversität</strong>, die Gesamtvielfalt
          einer ganzen Region <strong>Gamma-Diversität</strong>. Der Unterschied in der
          Artenzusammensetzung zwischen Standorten ist die <strong>Beta-Diversität</strong>. Zehn Teiche
          mit je denselben zwanzig Arten und zehn Teiche mit je zwanzig verschiedenen Arten haben
          dieselbe Alpha-Diversität, aber die zweite Region hat die zehnfache Gamma-Diversität. Für den
          Naturschutz ist die Unterscheidung wichtig: Wo die Beta-Diversität hoch ist, rettet der Schutz
          eines einzelnen Standorts wenig.
        </p>

        <h2>Wo sich Vielfalt ballt</h2>
        <p>
          Arten sind sehr ungleich verteilt. Bei den meisten Gruppen steigt ihre Zahl von den Polen zu
          den Tropen; ein einziger Hektar Amazonas-Regenwald kann mehr Baumarten tragen als ganz Europa
          nördlich der Alpen. Im Jahr 2000 definierten Norman Myers und Kollegen
          <strong> Biodiversitäts-Hotspots</strong> als Regionen mit mindestens 1.500 endemischen
          Gefäßpflanzenarten, die mindestens 70 % ihrer ursprünglichen Vegetation verloren haben. Die 36
          heute anerkannten Regionen bedecken etwa 2,5 % der Landfläche und beherbergen etwa die Hälfte
          aller Pflanzenarten der Erde als Endemiten.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Index ist kein Urteil</span>
          <p>
            Ein höherer Index bedeutet keinen wertvolleren Standort. Ein Hochmoor ist von Natur aus
            artenarm, und die Arten, die es hat, leben fast nirgends sonst; düngt man es, steigt die
            Artenzahl, während alles Besondere verloren geht. Indizes behandeln außerdem ein häufiges
            Unkraut und die letzte Population einer Orchidee gleich. Sie sind Werkzeuge, um Gleiches
            mit Gleichem zu vergleichen, etwa einen Lebensraum im Lauf der Zeit oder ähnliche
            Lebensräume bei unterschiedlicher Pflege.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zählrahmen werfen",
      intro: (
        <>
          <p>
            Zwei Wiesen von 20 m mal 15 m, jede mit denselben acht Pflanzenarten und etwa gleich vielen
            Pflanzen, in unterschiedlichen Anteilen. Wirf mit den Schaltflächen Zählrahmen an zufällige
            Stellen oder tippe in die Wiese, um einen von Hand zu setzen. Das Labor fasst die Zählungen
            aller deiner Rahmen zusammen und berechnet Artenreichtum, Simpson-Index, Shannon-Index und
            Gleichverteilung; die letzte Anzeige nennt die Werte der ganzen Wiese, die du im Gelände
            nie kennen würdest. Das untere Diagramm zeigt die gefundenen Arten gegen die Zahl der
            Rahmen, für beide Standorte.
          </p>
          <ul>
            <li>Wirf an Standort A einen Rahmen, dann fünf, dann zwanzig. Wie ändern sich die Indizes, und wann beruhigen sie sich?</li>
            <li>Wie viele Rahmen braucht es, um an Standort A alle acht Arten zu finden? Und an Standort B?</li>
            <li>Welcher Standort hat den höheren Artenreichtum, welcher die höhere Diversität? Woran liegt der Unterschied?</li>
            <li>Setz zehn Rahmen von Hand, &bdquo;wo es interessant aussieht&ldquo;, und vergleiche mit zehn zufälligen.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Eine Bodenfalle enthält 11 Laufkäfer, 6 Spinnen und 3 Asseln. Berechne den Simpson-Index der Diversität, 1 − Σ n(n − 1) / (N(N − 1)).",
        answer: 0.616,
        unit: "",
        tolerancePct: 2,
        hint: "N = 20. Addiere n(n − 1) für die drei Gruppen: 110 + 30 + 6. Teile durch N(N − 1) = 380 und zieh das Ergebnis von 1 ab.",
        explain: "Σ n(n − 1) = 146; 146 ÷ 380 = 0,384; 1 − 0,384 = 0,616. Zwei zufällig gezogene Tiere gehören in etwa 62 % der Fälle zu verschiedenen Gruppen.",
      },
      {
        prompt:
          "Eine Stichprobe enthält vier Arten in genau gleicher Zahl. Wie groß ist der Shannon-Index H′ (mit natürlichem Logarithmus)?",
        answer: 1.386,
        unit: "",
        tolerancePct: 1,
        hint: "Jedes pᵢ ist 0,25. Für S gleich häufige Arten ist H′ = ln S.",
        explain: "H′ = −4 × 0,25 × ln 0,25 = ln 4 = 1,386, der höchste Wert, den vier Arten ergeben können.",
      },
      {
        prompt:
          "Eine Stichprobe mit fünf Arten hat einen Shannon-Index von H′ = 1,04. Wie groß ist ihre Gleichverteilung J′?",
        answer: 0.646,
        unit: "",
        tolerancePct: 2,
        hint: "J′ = H′ ÷ ln S, und ln 5 ≈ 1,609.",
        explain: "1,04 ÷ 1,609 = 0,646. Die Stichprobe erreicht etwa 65 % der Diversität, die fünf Arten haben könnten; eine oder zwei von ihnen herrschen vor.",
      },
    ],
    quiz: [
      {
        q: "Zwei Wiesen haben je zehn Pflanzenarten. In der ersten stellt eine Art 91 % der Pflanzen; in der zweiten sind alle zehn gleich häufig. Wie stehen die Wiesen zueinander?",
        choices: [
          "Die erste hat von beiden sowohl den höheren Artenreichtum als auch die höhere Diversität",
          "Beide haben denselben Artenreichtum und dieselbe Diversität",
          "Beide haben denselben Artenreichtum, aber die zweite hat die höhere Diversität",
          "Die zweite hat den höheren Artenreichtum, aber dieselbe Diversität",
        ],
        answer: 2,
        explain:
          "Der Artenreichtum zählt nur Arten: zehn in jeder. Diversitätsindizes gewichten auch die Gleichverteilung, und die ist in der zweiten Wiese weit höher.",
      },
      {
        q: "Warum sollten Zählrahmen an zufälligen Stellen ausgelegt werden?",
        choices: [
          "Weil zufällige Stellen im Gelände schneller wiederzufinden sind als ausgewählte",
          "Damit die Vorlieben der Aufnehmenden die Stichprobe nicht verzerren",
          "Weil auch Pflanzen an zufälligen Stellen wachsen",
          "Damit jeder Rahmen gleich viele Arten enthält",
        ],
        answer: 1,
        explain:
          "Menschen zieht es zu auffälligen oder blütenreichen Stellen. Die Zufallsauswahl macht die Stichprobe repräsentativ für die ganze Fläche, und erst das erlaubt den Schluss von der Stichprobe auf den Standort.",
      },
      {
        q: "Du markierst 40 Schnecken und lässt sie frei. Eine Woche später fängst du 50 Schnecken, 10 davon markiert. Wie groß ist die geschätzte Population?",
        choices: ["90", "100", "400", "200"],
        answer: 3,
        explain:
          "N ≈ M · C / R = 40 × 50 / 10 = 200. Ein Fünftel des zweiten Fangs war markiert, also sind die 40 markierten Schnecken etwa ein Fünftel der Population.",
      },
      {
        q: "Eine Artensättigungskurve steigt nach deiner letzten Probe noch steil an. Was sagt dir das?",
        choices: [
          "Viele Arten des Standorts sind noch nicht gefunden",
          "Der Standort ist vollständig erfasst und braucht keine Probe mehr",
          "Der Standort hat eine sehr geringe Diversität",
          "Die Proben wurden nicht zufällig genommen",
        ],
        answer: 0,
        explain:
          "Solange jede neue Probe Arten hinzufügt, ist die Liste unvollständig. Erst wenn die Kurve abflacht, bist du dem wahren Artenreichtum nahe.",
      },
      {
        q: "Ein artenarmes Hochmoor wird gedüngt, und seine Artenzahl steigt. Warum ist das kein Gewinn für den Naturschutz?",
        choices: [
          "Weil der Shannon-Index stets sinkt, wenn der Artenreichtum steigt",
          "Weil Dünger die Zahl der Individuen verringert",
          "Weil sich Artenzahlen nicht über die Zeit vergleichen lassen",
          "Weil die spezialisierten Moorarten durch häufige Allerweltsarten ersetzt werden",
        ],
        answer: 3,
        explain:
          "Ein Index weiß nicht, welche Arten er zählt. Die wenigen Spezialisten des Moors sind unersetzlich; die Neuankömmlinge wachsen in jedem Graben.",
      },
    ],
  },

  /* ================================================================ */
  conservation: {
    Theory: () => (
      <>
        <h2>Wie schnell gehen Arten verloren?</h2>
        <p>
          Aussterben gehört zur Evolution: Die meisten Arten, die je gelebt haben, sind verschwunden.
          Es kommt auf die Rate an. Aus dem Fossilbericht schätzt man die normale Hintergrundrate auf
          ungefähr ein Aussterben pro Million Arten und Jahr. Die Raten, die für gut bekannte Gruppen
          wie Vögel, Säugetiere und Amphibien aus den letzten Jahrhunderten belegt sind, liegen um das
          Zehn- bis Hundertfache höher, und sie steigen.
        </p>
        <p>
          Die Rote Liste der Weltnaturschutzunion (IUCN) hatte bis 2024 etwa 166.000 Arten bewertet und
          über 46.000 davon als bedroht eingestuft. Bewertet ist nur ein kleiner Bruchteil aller Arten,
          überwiegend Wirbeltiere und Pflanzen. Die viel zitierte Zahl von etwa einer Million vom
          Aussterben bedrohter Arten aus dem Bericht des Weltbiodiversitätsrats IPBES von 2019 ist eine
          Hochrechnung von den bewerteten Gruppen auf alle anderen. Sie ist eine begründete Schätzung,
          keine Zählung.
        </p>

        <h2>Die fünf Hauptursachen</h2>
        <ol>
          <li>
            <strong>Verlust und Zerschneidung von Lebensraum</strong>: Umwandlung in Ackerland,
            Siedlungen und Straßen. An Land ist das die mit Abstand wichtigste Ursache, und die
            Arten-Areal-Beziehung sagt dir, was davon zu erwarten ist.
          </li>
          <li>
            <strong>Direkte Nutzung</strong>: Fischerei, Jagd, Holzeinschlag. Im Meer ist das die
            wichtigste Ursache.
          </li>
          <li>
            <strong>Klimawandel</strong>: Zonen verschieben sich schneller, als viele Arten folgen
            können; Korallenriffe bleichen in Hitzewellen aus.
          </li>
          <li>
            <strong>Verschmutzung</strong>: Nährstoffe aus Dünger, Pestizide, Plastik.
          </li>
          <li>
            <strong>Invasive Arten</strong>: Lebewesen, die der Mensch an Orte bringt, an denen sie
            keine Feinde haben. Die Braune Nachtbaumnatter, die um 1950 mit Militärfracht auf die Insel
            Guam gelangte, rottete zehn der zwölf einheimischen Waldvogelarten der Insel aus.
          </li>
        </ol>

        <h2>Wie viel darf man entnehmen? Die Idee des nachhaltigen Ertrags</h2>
        <p>
          Eine Population wächst am schnellsten bei der halben Kapazitätsgrenze; das hast du in der
          Lektion zum Populationswachstum ausgerechnet. Daraus ergibt sich eine Ernteregel: Halte den
          Bestand bei <em>K/2</em> und entnimm genau das, was jedes Jahr zuwächst. Diese größte Ernte,
          die sich theoretisch auf Dauer entnehmen ließe, ist der <strong>maximale Dauerertrag</strong>
          (englisch <em>maximum sustainable yield</em>, MSY):
        </p>
        <div className="formula">
          MSY = r · K / 4
          <span className="note">für einen Bestand, der logistisch wächst; erreicht wird er bei einer Bestandsgröße von K/2</span>
        </div>
        <p>
          Nach dieser Idee wurden Fischereien jahrzehntelang bewirtschaftet, und sie hat einen
          gefährlichen Fehler. Eine feste Fangquote in Höhe des MSY steht auf Messers Schneide. Fällt
          der Bestand nach einem schlechten Jahr ein wenig unter <em>K/2</em>, wächst er nun um
          <em> weniger</em> als die Quote. Die Quote entnimmt dann mehr als den Zuwachs, der Bestand
          fällt weiter, wächst noch weniger und bricht zusammen. Dazu kommt: <em>r</em> und <em>K</em>
          sind nie genau bekannt, Bestandsgrößen sind Schätzungen mit breiten Fehlerspannen, und unter
          wirtschaftlichem Druck werden Quoten eher am optimistischen Ende festgesetzt.
        </p>
        <p>
          Der Kabeljau der Grand Banks vor Neufundland war fast fünfhundert Jahre lang befischt worden.
          In den 1960er-Jahren steigerten Fabrikschiffe den Fang auf etwa 800.000 Tonnen im Jahr. Der
          Bestand ging zurück, die Quoten blieben zu hoch, und 1992, als der Laicherbestand bei etwa
          einem Prozent seines früheren Werts lag, schloss Kanada die Fischerei. Mehr als 35.000 Menschen
          verloren ihre Arbeit. Drei Jahrzehnte später hat sich der Bestand erst teilweise erholt.
        </p>
        <p>
          Sicherere Regeln entnehmen einen festen <em>Anteil</em> des Bestands statt einer festen
          Tonnage, sodass der Fang von selbst sinkt, wenn der Bestand sinkt; sie zielen unter den MSY,
          um einen Puffer zu lassen; und sie enthalten eine Schwelle, unter der die Fischerei ruht.
          Meeresschutzgebiete ohne Fischerei kommen als Rückzugsraum hinzu, wie im
          Räuber-Beute-Labor.
        </p>

        <h2>Die Tragik der Allmende und ihre Grenzen</h2>
        <p>
          Eine Ressource, die jeder nutzen darf und die niemandem gehört, lädt zur Übernutzung ein:
          Jeder Fischer hat den vollen Gewinn von einem weiteren Netz, während sich der Schaden auf
          alle verteilt. Garrett Hardin nannte das 1968 die <strong>Tragik der Allmende</strong>. Die
          Politikwissenschaftlerin Elinor Ostrom dokumentierte später viele Gemeinschaften, von
          Schweizer Alpweiden bis zu Hummerfischern in Maine, die gemeinsame Ressourcen über
          Generationen nachhaltig bewirtschaftet haben, mit vor Ort vereinbarten Regeln, gegenseitiger
          Kontrolle und Strafen. Die Tragik droht dort, wo solche Regeln fehlen, und sie lässt sich
          vermeiden.
        </p>

        <h2>Was wirkt</h2>
        <ul>
          <li>
            <strong>Schutzgebiete</strong>, wenn sie groß genug und vernetzt sind und ihr Schutz
            tatsächlich durchgesetzt wird. 2022 vereinbarten die Vertragsstaaten des UN-Übereinkommens über die biologische
            Vielfalt, bis 2030 30 % der Land- und Meeresfläche unter Schutz zu stellen.
          </li>
          <li>
            <strong>Gesetzlicher Schutz und ein Ende der Verfolgung.</strong> Seeadler, Biber, Wolf und
            Kegelrobbe sind in weite Teile Mitteleuropas zurückgekehrt, nachdem die Jagd und das
            Pestizid DDT verboten worden waren.
          </li>
          <li>
            <strong>Erhaltungszucht und Wiederansiedlung</strong> als letztes Mittel. Vom
            Kalifornischen Kondor gab es 1987 nur noch 27 Vögel, die damals alle in menschliche Obhut
            genommen wurden; heute sind es mehr als 500, über die Hälfte davon frei fliegend. Er
            bleibt auf ständige Betreuung angewiesen.
          </li>
          <li>
            <strong>Lebensräume wiederherstellen</strong>: entwässerte Moore wiedervernässen, Wehre aus
            Flüssen entfernen, Wälder alt werden lassen.
          </li>
          <li>
            <strong>Invasive Arten von Inseln entfernen.</strong> Die Ausrottung von Ratten hat auf
            Hunderten von Inseln die Erholung von Seevogelkolonien ermöglicht.
          </li>
        </ul>
        <div className="callout note">
          <span className="co-title">Wozu das Ganze? Zwei Arten von Gründen</span>
          <p>
            Ein Argument ist praktisch. Ökosysteme liefern, was die Ökonomie
            <em> Ökosystemleistungen</em> nennt: Bestäubung von Nutzpflanzen, sauberes Wasser,
            fruchtbaren Boden, Hochwasserschutz, Kohlenstoffspeicherung, Fisch und Holz. Das andere
            ist ethisch: Viele Menschen meinen, andere Arten hätten einen eigenen Wert und es sei
            falsch, eine Linie zu beenden, die Millionen Jahre alt ist. Die Wissenschaft kann sagen,
            welche Folgen eine Entscheidung haben wird. Welche davon eine Gesellschaft hinnimmt, ist
            eine Frage der Werte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Führe eine Fischerei durch ein Jahrhundert",
      intro: (
        <>
          <p>
            Ein Fischbestand mit einer Kapazitätsgrenze von 1.000 Kilotonnen, der logistisch wächst;
            sein maximaler Dauerertrag liegt bei 100 kt pro Jahr. Wähle eine Ernteregel: eine feste
            Quote in Tonnen oder einen festen Aufwand, der einen bestimmten Anteil des jeweils
            vorhandenen Bestands entnimmt. Das linke Diagramm zeigt Bestand und Fang über hundert
            Jahre. Das rechte zeigt die Zuwachskurve des Bestands mit dem eingezeichneten Fang. Füge
            dann gute und schlechte Jahre hinzu: Der Zuwachs schwankt zufällig von Jahr zu Jahr, und
            das Labor meldet, in wie vielen von zwanzig weiteren Läufen der Bestand zusammenbricht.
          </p>
          <ul>
            <li>Vergleiche ohne Schwankungen Quoten von 90, 100 und 110 kt. Was geschieht jeweils?</li>
            <li>Stell die Quote auf 90 kt und die Schwankung auf ± 30 %. Wie viele der zwanzig Läufe brechen zusammen?</li>
            <li>Finde den Aufwand, der denselben mittleren Fang bringt wie diese Quote. Wie viele Läufe brechen jetzt zusammen?</li>
            <li>Welcher Aufwand bringt den höchsten mittleren Fang, und bei welcher Bestandsgröße hält er den Bestand?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist an Land die wichtigste Ursache des gegenwärtigen Artenverlusts?",
        choices: [
          "Verlust und Zerschneidung von Lebensraum",
          "Das Sammeln von Tieren für Zoos",
          "Natürliche Klimazyklen",
          "Konkurrenz zwischen den einheimischen Arten",
        ],
        answer: 0,
        explain:
          "Die Umwandlung von Wald, Grasland und Feuchtgebieten in Acker- und Siedlungsfläche nimmt den Arten den Raum. Im Meer steht die direkte Nutzung an erster Stelle.",
      },
      {
        q: "Bei welcher Bestandsgröße liefert eine logistisch wachsende Population die größte nachhaltige Ernte?",
        choices: [
          "An der Kapazitätsgrenze K, wo der Bestand am größten ist",
          "So nahe an null wie möglich, wo das Wachstum pro Kopf am allerschnellsten ist",
          "Bei einem Viertel der Kapazitätsgrenze",
          "Bei der halben Kapazitätsgrenze, wo der jährliche Zuwachs am größten ist",
        ],
        answer: 3,
        explain:
          "Der jährliche Zuwachs r·N·(1 − N/K) erreicht bei N = K/2 sein Maximum, mit dem Wert rK/4. Dieses Maximum ist der maximale Dauerertrag.",
      },
      {
        q: "Warum ist eine feste Quote in Höhe des maximalen Dauerertrags riskant?",
        choices: [
          "Weil sie zu viele Fische übrig lässt, die dann verhungern",
          "Weil Fischbestände zu keiner Zeit logistisch wachsen",
          "Weil der Bestand nach jedem Absinken unter K/2 um weniger als die Quote wächst und weiter fällt",
          "Weil der Bestand dann über seine Kapazitätsgrenze steigt",
        ],
        answer: 2,
        explain:
          "Die Quote entspricht dem Zuwachs nur ganz oben auf der Kurve. Darunter ist der Zuwachs kleiner als der Fang, und die Lücke wächst, während der Bestand schrumpft.",
      },
      {
        q: "Welchen Vorteil hat es, einen festen Anteil des Bestands statt einer festen Tonnage zu entnehmen?",
        choices: [
          "Der Fang ist jedes Jahr gleich, was die Planung erleichtert",
          "Der Fang sinkt von selbst, wenn der Bestand sinkt, und lässt ihm Raum zur Erholung",
          "Man braucht keine Schätzung der Bestandsgröße",
          "Der Bestand bleibt an seiner Kapazitätsgrenze",
        ],
        answer: 1,
        explain:
          "Ein gleichbleibender Anteil bedeutet einen kleinen Fang aus einem kleinen Bestand. Die Regel korrigiert sich selbst, um den Preis von Fängen, die von Jahr zu Jahr schwanken.",
      },
      {
        q: "Was zeigten Elinor Ostroms Untersuchungen gemeinsam genutzter Ressourcen?",
        choices: [
          "Dass gemeinsam genutzte Ressourcen stets zerstört werden",
          "Dass Gemeinschaften sie mit vereinbarten Regeln, Kontrolle und Strafen nachhaltig bewirtschaften können",
          "Dass nur Privateigentum Übernutzung verhindern kann",
          "Dass Übernutzung von selbst aufhört, sobald eine Ressource knapp wird",
        ],
        answer: 1,
        explain:
          "Hardins Tragik beschreibt eine Allmende ohne Regeln. Ostrom fand viele langlebige Allmenden, die funktionieren, und arbeitete heraus, was sie gemeinsam haben.",
      },
    ],
  },

  /* ================================================================ */
  "selection-experiment": {
    Theory: () => (
      <>
        <h2>Die Idee</h2>
        <p>
          Selektion hast du in einer Simulation gesehen. In diesem Abschlussprojekt erzeugst du sie
          selbst, mit Daten, die du erhebst, und trennst sie mit einer Kontrolle von der Gendrift. Die
          Beute sind Papierpunkte in vier Farben auf einem gemusterten Tuch. Der Räuber ist ein Mensch,
          der so schnell wie möglich Punkte aufsammelt. Die Punkte, die nicht aufgesammelt werden,
          &bdquo;pflanzen sich fort&ldquo;. Nach fünf Generationen vergleichst du die verbliebenen
          Farben mit den anfänglichen.
        </p>
        <p>
          Du brauchst: ein Stück gemusterten Stoff oder Geschenkpapier von etwa 1 m × 1 m, am besten
          mit unruhigem Muster, in dem ein oder zwei Farben vorherrschen; Papier in vier Farben, von
          denen eine gut zum Tuch passt und eine stark absticht; einen Locher; vier Becher; eine
          Stoppuhr; und einen oder mehrere Helfer als Räuber. Rechne mit etwa anderthalb Stunden.
        </p>

        <div className="callout warn">
          <span className="co-title">Sicherheit und Ordnung</span>
          <ul>
            <li>Arbeite drinnen auf einem Tisch oder auf dem Fußboden. Draußen verstreute Papierpunkte sind Müll und werden von Tieren gefressen.</li>
            <li>Wenn du die Variante im Freien vorziehst (farbige Wollfäden von 3 cm Länge auf einem Rasen), nimm eine abgezählte Menge, hol die Erlaubnis der Eigentümer ein und sammle am Ende jedes Stück wieder auf: Zähl nach.</li>
            <li>Draußen gelten die üblichen Regeln: danach auf Zecken absuchen, Hände waschen, keine Pilze oder unbekannten Pflanzen anfassen und keine Nester stören.</li>
            <li>Halte Locher, Schere und Papierpunkte von kleinen Kindern und Haustieren fern.</li>
          </ul>
        </div>

        <h2>Schritt 1: eine Hypothese</h2>
        <p>
          Schreib vor dem Start auf, welche Farbe deiner Erwartung nach zunimmt und welche abnimmt, und
          warum. Schreib auch auf, was du in der Kontrolle erwartest, in der der Räuber nichts sieht.
          Eine nachträglich notierte Hypothese ist nichts wert.
        </p>

        <h2>Schritt 2: die Ausgangspopulation</h2>
        <p>
          Stanze von jeder Farbe 100 Punkte aus und bewahre sie in getrennten Bechern auf; das ist dein
          Vorrat. Zähl von jeder Farbe 25 ab, zusammen 100, und verstreue sie gleichmäßig über das
          Tuch, während der Räuber wegsieht.
        </p>

        <h2>Schritt 3: der Räuber frisst</h2>
        <p>
          Der Räuber dreht sich um und sammelt Punkte einzeln mit einer Hand auf, immer den ersten, den
          er bemerkt, bis genau 50 entnommen sind. Auf das Tempo kommt es an: Ein Räuber, der in Ruhe
          sucht, findet jede Farbe. Lass eine zweite Person laut mitzählen. Fünfzig Punkte überleben.
        </p>

        <h2>Schritt 4: Fortpflanzung</h2>
        <p>
          Sammle die 50 Überlebenden ein und zähl sie nach Farben. Jeder Überlebende hat einen
          Nachkommen seiner eigenen Farbe: Leg für jeden überlebenden Punkt einen gleichfarbigen aus
          dem Vorrat dazu. Du hast wieder 100 Punkte, in neuen Anteilen. Trag die Zahlen in eine
          Tabelle ein und verstreue die neue Generation.
        </p>

        <h2>Schritt 5: fünf Generationen</h2>
        <p>
          Wiederhole die Schritte 3 und 4, bis du die Zahlen für die Generationen 0 bis 5 hast. Wechsle
          wenn möglich den Räuber, denn ein Räuber lernt, wo er suchen muss.
        </p>

        <h2>Schritt 6: die Kontrolle</h2>
        <p>
          Beginne noch einmal mit 25 von jeder Farbe, aber nun hat der Räuber die Augen verbunden oder
          zieht die 50 Punkte mit geschlossenen Augen aus einem Beutel, in den du die Generation
          gegeben hast. Sonst ändert sich nichts. Jede Farbverschiebung hier geht allein auf den Zufall
          zurück: Das ist Gendrift, in einer Population von fünfzig Eltern. Führe wie zuvor fünf
          Generationen durch.
        </p>

        <h2>Schritt 7: auswerten</h2>
        <p>
          Zeichne beide Durchgänge als Diagramm: die Generation nach rechts, die Zahl der Punkte nach
          oben, eine Linie je Farbe. Beantworte dann schriftlich:
        </p>
        <ul>
          <li>Welche Farben nahmen im Selektionsdurchgang zu, welche ab? Passt das zu deiner Hypothese?</li>
          <li>Wie groß waren die Änderungen in der Kontrolle? Ist die Änderung im Selektionsdurchgang deutlich größer?</li>
          <li>Ist eine Farbe verschwunden? Könnte sie zurückkommen? Was müsste es dafür in einer wirklichen Population geben?</li>
          <li>
            Worin unterscheidet sich das Modell von der Natur? Einige Punkte zum Nachdenken: Nachkommen
            sind hier exakte Kopien; es gibt keine Mutation; das &bdquo;Merkmal&ldquo; ist eine Farbe
            ohne Abstufung; der Räuber hat nur eine Jagdmethode.
          </li>
        </ul>
        <p>
          Wenn du Zeit hast, wiederhole den Selektionsdurchgang auf einem Tuch anderer Farbe. Dieselbe
          Population sollte sich unter anderen Bedingungen in eine andere Richtung entwickeln. Besser
          lässt sich nicht zeigen, dass die Selektion kein eigenes Ziel hat und die Umwelt die Richtung
          vorgibt.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Durchgang ist ein Durchgang</span>
          <p>
            Bei 100 Punkten spielt der Zufall auch im Selektionsdurchgang eine echte Rolle.
            Wissenschaftlerinnen und Wissenschaftler würden beide Varianten mehrmals wiederholen und
            die Streuung der Ergebnisse vergleichen. Leg deine Daten wenn möglich mit denen anderer
            zusammen, die den Versuch gemacht haben, oder führe jede Variante zweimal durch.
            Berichte ehrlich, was geschah, auch ein Ergebnis, das deiner Hypothese widerspricht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Trockenübung für das Tarnspiel",
      intro: (
        <>
          <p>
            Eine simulierte Fassung des Versuchs, die dir zeigt, wie die Daten aussehen können, bevor
            du deine eigenen erhebst. Hundert Punkte in vier Farben liegen auf dem Tuch; der Räuber
            entnimmt fünfzig und nimmt jeden mit einer Chance, die damit wächst, wie stark seine Farbe
            absticht; jeder Überlebende hinterlässt zwei Punkte seiner Farbe. Geh mit dem Regler durch
            die fünf Generationen. Beim Räuber mit verbundenen Augen wird jeder Punkt gleich
            wahrscheinlich genommen. Jeder Lauf hat eine Nummer, und dieselbe Nummer spielt stets
            denselben Lauf ab.
          </p>
          <ul>
            <li>Welche Farbe gewinnt auf dem grünen Tuch, und nach wie vielen Generationen stellt sie die Mehrheit?</li>
            <li>Wechsle mit derselben Laufnummer zum braunen Tuch. Was ist anders?</li>
            <li>Verbinde dem Räuber die Augen und zieh fünf neue Läufe. Wie weit wandern die Farben allein durch Zufall?</li>
            <li>Stirbt in den Läufen mit verbundenen Augen je eine Farbe aus? Was sagt dir das über kleine Populationen?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "materials", text: "Bereite ein gemustertes Tuch von etwa 1 m × 1 m und einen Vorrat von je 100 Papierpunkten in vier Farben vor, von denen eine zum Tuch passt und eine davon absticht." },
      { id: "safety", text: "Arbeite drinnen und halte Punkte und Werkzeug von kleinen Kindern und Haustieren fern; hol für die Variante im Freien die Erlaubnis ein, zähl jedes Stück wieder ein, such dich auf Zecken ab und wasch dir die Hände." },
      { id: "hypothesis", text: "Schreib vor der ersten Runde auf, welche Farben bei einem sehenden Räuber deiner Erwartung nach zu- und abnehmen und was du in der Kontrolle erwartest." },
      { id: "selection-run", text: "Führe fünf Generationen mit einem sehenden Räuber durch: 100 Punkte verstreuen, genau 50 entnehmen, die Überlebenden verdoppeln und in jeder Generation die Zahl jeder Farbe festhalten." },
      { id: "control-run", text: "Führe fünf Generationen der Kontrolle durch, mit einem Räuber mit verbundenen Augen oder blindem Ziehen aus einem Beutel, und halte die Zahlen ebenso fest." },
      { id: "chart", text: "Zeichne ein Diagramm beider Durchgänge mit den Generationen 0 bis 5 nach rechts und einer Linie je Farbe." },
      { id: "evaluation", text: "Schreib eine Auswertung: Vergleiche den Selektionsdurchgang mit der Kontrolle, beurteile deine Hypothese und nenne mindestens drei Punkte, in denen sich das Modell von einer wirklichen Population unterscheidet." },
      { id: "second-cloth", text: "Wiederhole den Selektionsdurchgang auf einem Tuch anderer Farbe oder leg deine Ergebnisse mit denen einer anderen Person zusammen und beschreibe, was sich ändert." },
      { id: "tidy-up", text: "Sammle und zähl am Ende alle Punkte und verlass den Ort, wie du ihn vorgefunden hast." },
    ],
  },
};

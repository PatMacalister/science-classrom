import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "igneous-rocks": {
    Theory: () => (
      <>
        <h2>Magma und Lava</h2>
        <p>
          Gestein schmilzt dort, wo der Mantel oder die tiefe Kruste heiß genug wird — meist nicht,
          weil es stärker erhitzt wird, sondern weil etwas seinen Schmelzpunkt senkt. Heißer
          Mantel, der unter einem Mittelozeanischen Rücken oder einem Hotspot aufsteigt, schmilzt,
          weil der Druck auf ihm nachlässt (<em>Druckentlastungsschmelzen</em>); Wasser, das eine
          abtauchende Platte abgibt, senkt den Schmelzpunkt des Mantels darüber (
          <em>fluidinduziertes Schmelzen</em>). Geschmolzenes Gestein im Untergrund heißt{" "}
          <strong>Magma</strong>; sobald es die Oberfläche erreicht, heißt es <strong>Lava</strong>.
          Beide sind etwa 700 bis 1.200 °C heiß.
        </p>
        <p>
          Gestein, das aus einer Schmelze kristallisiert, heißt <strong>magmatisch</strong> (englisch
          <em>igneous</em>, vom lateinischen <em>ignis</em>, Feuer). Der gesamte
          Ozeanboden ist magmatisch, ebenso der größte Teil der tiefen kontinentalen Kruste.
        </p>

        <h2>Die Abkühlgeschwindigkeit bestimmt die Korngröße</h2>
        <p>
          Kühlt eine Schmelze ab, bilden sich Kristall<em>keime</em> — winzige Saatkörner —, die
          dann durch Anlagern von Atomen wachsen, genau wie im Kristallzüchter der letzten Einheit.
          Zwei Raten konkurrieren: wie schnell neue Keime entstehen und wie schnell vorhandene
          Kristalle wachsen. Langsam abgekühlt, bildet eine Schmelze wenige Keime und lässt jedem
          Zeit zu wachsen: wenige große Kristalle. Schnell abgekühlt, bildet sie viele Keime, die
          bald aneinanderstoßen: viele winzige Kristalle.
        </p>
        <ul>
          <li>
            <strong>Plutonite</strong> (Tiefengesteine) kristallisieren im Untergrund, isoliert
            von Kilometern Gestein. Ein großer Granitkörper kann Hunderttausende Jahre zum Erstarren
            brauchen; seine Kristalle sind Millimeter bis Zentimeter groß — <em>grobkörnig</em>.
          </li>
          <li>
            <strong>Vulkanite</strong> (Ergussgesteine) kühlen an der Oberfläche in Tagen oder
            Wochen ab. Ihre Kristalle sind ohne Lupe nicht zu sehen — <em>feinkörnig</em>.
          </li>
          <li>
            Lava, die zu schnell abkühlt, um überhaupt zu kristallisieren, erstarrt mit
            ungeordneten Atomen zu <strong>Glas</strong>. So entsteht Obsidian aus zäher Lava,
            deren Atome zu träge sind, um sich rechtzeitig zu ordnen.
          </li>
        </ul>
        <p>
          Zwei Gefüge erzählen eine Geschichte in zwei Stufen. Ein <strong>porphyrisches</strong>{" "}
          Gestein hat große Kristalle (<em>Einsprenglinge</em>) in einer feinkörnigen oder glasigen
          Grundmasse: Das Magma lag lange genug in einer Kammer, um ein paar große Kristalle wachsen
          zu lassen, brach dann aus und erstarrte um sie herum. Ein <strong>blasiges</strong>{" "}
          Gestein ist voller Löcher, die Gasblasen hinterlassen haben — Bims ist so schaumig, dass
          er auf Wasser schwimmt; Schlacke ist sein dunkler, schwererer Verwandter.
        </p>

        <h2>Von felsisch bis mafisch</h2>
        <p>
          Die zweite Achse ist die Chemie, vor allem der Gehalt an Kieselsäure (SiO₂).
          Kieselsäurereiche Schmelzen sind kühler, zäher und bilden helle Gesteine voller Quarz und
          Feldspat; man nennt sie <strong>felsisch</strong> (von <em>Fel</em>dspat und{" "}
          <em>Si</em>likat). Kieselsäurearme Schmelzen sind heißer, dünnflüssiger und reich an
          Magnesium und Eisen; sie bilden dunkle Gesteine und heißen <strong>mafisch</strong> (
          <em>Ma</em>gnesium und <em>F</em>errum, Eisen).
        </p>
        <div className="formula">
          felsisch ≈ 70 % SiO₂ · intermediär ≈ 60 % · mafisch ≈ 50 % · ultramafisch &lt; 45 %
          <span className="note">Zusammensetzung und Korngröße zusammen benennen fast jedes magmatische Gestein</span>
        </div>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>grob (Plutonit)</th>
              <th>fein (Vulkanit)</th>
              <th>Hauptminerale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>felsisch</td>
              <td>Granit</td>
              <td>Rhyolith</td>
              <td>Quarz, Kalifeldspat, Plagioklas, etwas Glimmer</td>
            </tr>
            <tr>
              <td>intermediär</td>
              <td>Diorit</td>
              <td>Andesit</td>
              <td>Plagioklas, Hornblende</td>
            </tr>
            <tr>
              <td>mafisch</td>
              <td>Gabbro</td>
              <td>Basalt</td>
              <td>Plagioklas, Pyroxen, Olivin</td>
            </tr>
            <tr>
              <td>ultramafisch</td>
              <td>Peridotit</td>
              <td>(sehr selten)</td>
              <td>Olivin, Pyroxen</td>
            </tr>
          </tbody>
        </table>
        <p>
          Granit und Rhyolith sind dieselbe Schmelze, verschieden schnell abgekühlt; ebenso Gabbro
          und Basalt. Gestein, das in einer dünnen Platte erstarrt — einem <em>Gang</em>, der
          Schichten durchschneidet, oder einem <em>Lagergang</em> zwischen ihnen —, kühlt mittelschnell
          ab und ist mittelkörnig: Dolerit (Diabas) ist ein mittelkörniger Basalt.
        </p>

        <div className="callout note">
          <span className="co-title">Welcher Kristall zuerst kommt</span>
          <p>
            Nicht alle Minerale kristallisieren gleichzeitig. In einer abkühlenden basaltischen
            Schmelze bildet sich zuerst Olivin, um 1.200 °C; dann Pyroxen und calciumreicher
            Plagioklas; Quarz und Kalifeldspat kommen zuletzt, unter etwa 800 °C. Diese Reihenfolge,
            in den 1920er-Jahren von Norman Bowen ermittelt, erklärt, warum Olivin und Quarz fast nie
            zusammen vorkommen — und warum die frühesten Kristalle eines Porphyrs oft Olivin oder
            Feldspat sind.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die abkühlende Schmelze",
      intro: (
        <>
          <p>Ein Ausschnitt einer Schmelze unter der Lupe. Kristalle entstehen zufällig und wachsen, bis sie auf ihre Nachbarn treffen. Du wählst, wo die Schmelze abkühlt — und damit, wie viel Zeit sie hat. (Zweidimensional und vereinfacht. Die schnelleren Einstellungen sind stärker vergrößert: Echte Basaltkörner sind rund hundertmal kleiner als Granitkörner, zu klein, um sie im selben Maßstab zu zeichnen.)</p>
          <ul>
            <li>Kühle eine felsische Schmelze als tiefen Pluton ab, dann als Lavastrom. Vergleiche die Zahl der Kristalle im Bild und den Gesteinsnamen.</li>
            <li>Schütte die Lava ins Wasser. Was bleibt zwischen den wenigen Kristallen übrig?</li>
            <li>Schalte die Geschichte in zwei Stufen ein und kühle als Lavastrom ab. Du hast einen Porphyr gemacht — was verrät dir jede Kristallgröße?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Ein Gestein hat verzahnte Kristalle von 5–10 mm, überwiegend rosa Feldspat und glasigen Quarz. Wo ist es entstanden?",
        choices: [
          "An der Oberfläche, aus schnell abkühlender Lava",
          "Tief im Untergrund, aus langsam abkühlendem Magma",
          "Am Grund eines Sees, aus absinkendem Schlamm",
          "Wo Lava ins Meer floss und abgeschreckt wurde",
        ],
        answer: 1,
        explain:
          "Große Kristalle brauchen lange zum Wachsen, und diese Zeit bekommt eine Schmelze nur, wenn sie tief im Untergrund isoliert ist. Quarz plus rosa Feldspat macht es zu einem Granit.",
      },
      {
        q: "Warum enthält Obsidian keine Kristalle?",
        choices: [
          "Er ist zu hart, als dass sich Kristalle darin bilden könnten",
          "Er enthält kein Silicium",
          "Er entstand tief im Untergrund unter hohem Druck",
          "Die Lava kühlte so schnell ab, dass ihre Atome erstarrten, bevor sie sich zu einem Gitter ordnen konnten",
        ],
        answer: 3,
        explain:
          "Obsidian ist felsische, sehr zähe Lava, die rasch abkühlte. Ihren trägen Atomen blieb keine Zeit für Keimbildung und Kristallwachstum, also wurde die ungeordnete Schmelze einfach steif — zu Glas.",
      },
      {
        q: "Basalt und Gabbro haben dieselbe chemische Zusammensetzung. Worin unterscheiden sie sich?",
        choices: [
          "Basalt kühlte schnell an der Oberfläche ab und ist feinkörnig; Gabbro kühlte langsam in der Tiefe ab und ist grobkörnig",
          "Gabbro enthält Quarz, Basalt nicht",
          "Basalt ist ein metamorphes Gestein",
          "Gabbro ist viel heller",
        ],
        answer: 0,
        explain:
          "Dieselbe mafische Schmelze, verschiedene Abkühlgeschichten. Die Oberflächenvariante ist Basalt; die Tiefenvariante mit sichtbaren Kristallen ist Gabbro.",
      },
      {
        q: "Ein Gestein hat einige große Kristalle in einer sehr feinkörnigen Grundmasse. Was verrät dieses porphyrische Gefüge?",
        choices: [
          "Das Gestein wurde nach seiner Entstehung verwittert",
          "Das Gestein enthält Fossilien",
          "Die Schmelze kühlte in zwei Stufen ab: erst langsam, dann schnell",
          "Das Gestein wurde erneut erhitzt, ohne zu schmelzen",
        ],
        answer: 2,
        explain:
          "Die großen Kristalle wuchsen langsam, während das Magma im Untergrund wartete; der Ausbruch ließ dann die restliche Schmelze zu einer feinen Grundmasse um sie herum erstarren.",
      },
      {
        q: "Verglichen mit einem mafischen Magma ist ein felsisches Magma…",
        choices: [
          "ärmer an Kieselsäure, heißer und dünnflüssiger",
          "reicher an Kieselsäure, kühler und zäher, und es bildet helle Gesteine",
          "reicher an Eisen und Magnesium",
          "nur am Ozeanboden zu finden",
        ],
        answer: 1,
        explain:
          "Felsische Schmelzen enthalten rund 70 % Kieselsäure, die sich zu langen Ketten verbindet und sie zäh macht. Sie kristallisieren zu hellem Quarz und Feldspat.",
      },
    ],
  },

  /* ================================================================ */
  "sedimentary-rocks": {
    Theory: () => (
      <>
        <h2>Vom Gebirge zum Sandstein</h2>
        <p>Sedimentgestein ist wiederverwertetes Gestein. Es entsteht in vier Schritten:</p>
        <ol>
          <li>
            <strong>Verwitterung</strong> zerlegt Gestein an Ort und Stelle — Frost sprengt es,
            Wurzeln hebeln es auf, und leicht saurer Regen löst manche Minerale und zersetzt andere
            zu Ton.
          </li>
          <li>
            <strong>Abtragung und Transport</strong> tragen die Stücke fort, vor allem Flüsse, aber
            auch Wind, Eis, Wellen und die Schwerkraft.
          </li>
          <li>
            <strong>Ablagerung</strong> lässt sie fallen, wenn das Transportmittel langsamer wird:
            auf einer Kiesbank im Fluss, an einem Strand, in einem Delta, auf einem Seegrund oder in der
            Tiefsee.
          </li>
          <li>
            <strong>Diagenese</strong> macht aus lockerem Sediment Gestein. Jüngere Schichten
            begraben ältere; ihr Gewicht presst die Körner zusammen und das Wasser heraus (
            <em>Kompaktion</em>), und Minerale, die aus dem Porenwasser ausfallen — Calcit,
            Kieselsäure oder Eisenoxid —, kitten die Körner zusammen (<em>Zementation</em>).
          </li>
        </ol>
        <p>
          Sedimentgesteine machen nur wenige Prozent des Krustenvolumens aus, bedecken aber als
          dünne Haut rund drei Viertel der Landoberfläche — und sie enthalten fast alle Fossilien.
        </p>

        <h2>Die Korngröße speichert die Energie</h2>
        <p>
          Klastische Gesteine (griechisch <em>klastos</em>, zerbrochen) bestehen aus Bruchstücken
          und werden nach deren Größe benannt:
        </p>
        <table>
          <thead>
            <tr>
              <th>Sediment</th>
              <th>Korngröße</th>
              <th>Gestein</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kies (Kiesel, Gerölle, Blöcke)</td>
              <td>über 2 mm</td>
              <td>Konglomerat (gerundet) oder Brekzie (kantig)</td>
            </tr>
            <tr>
              <td>Sand</td>
              <td>1/16 – 2 mm</td>
              <td>Sandstein</td>
            </tr>
            <tr>
              <td>Schluff</td>
              <td>1/256 – 1/16 mm</td>
              <td>Siltstein</td>
            </tr>
            <tr>
              <td>Ton</td>
              <td>unter 1/256 mm</td>
              <td>Tonstein, oder Schieferton, wenn er in dünne Blätter spaltet</td>
            </tr>
          </tbody>
        </table>
        <p>
          Schnelles Wasser kann große Körner anheben und tragen; langsames trägt nur feine. 1935
          trug der schwedische Geograph Filip Hjulström auf, bei welchen Fließgeschwindigkeiten
          Körner jeder Größe <em>erodiert</em> (vom Bett gehoben), <em>transportiert</em> und{" "}
          <em>abgelagert</em> werden. In seinem Diagramm stecken zwei Überraschungen. Erstens: Ein
          Korn, das einmal in Bewegung ist, bleibt es bis zu einer niedrigeren Geschwindigkeit, als
          nötig war, um es anzuheben. Zweitens: Ton ist schwerer zu erodieren als Sand, obwohl
          seine Teilchen kleiner sind — Tonplättchen haften aneinander und bilden ein glattes,
          bindiges Bett, an dem die Strömung nicht angreifen kann. Einmal aufgewirbelt, setzt sich
          Ton aber nur in fast stehendem Wasser ab — darum sind Tiefseeboden und stille Seen mit
          Schlamm bedeckt.
        </p>
        <p>
          Transport <em>sortiert</em> die Körner auch nach Größe und <em>rundet</em> ihre Kanten.
          Eine kantige, schlecht sortierte Brekzie wurde nahe ihrem Ursprung abgekippt — von einem
          Felssturz oder einer Sturzflut. Ein gut sortierter, gut gerundeter Quarzsandstein ist weit
          gereist, vielleicht durch mehrere Kreisläufe.
        </p>

        <h2>Gesteine aus Lösung und aus Leben</h2>
        <ul>
          <li>
            <strong>Kalkstein</strong> (Calcit, CaCO₃) wird überwiegend von Lebewesen aufgebaut:
            Schalen, Korallen und Kalkschlamm. <strong>Kreide</strong> ist ein Kalkstein aus den
            mikroskopischen Plättchen schwebender Algen, den Coccolithen.
          </li>
          <li>
            <strong>Evaporite</strong> — Steinsalz (Halit) und Gips — fallen aus, wo Meerwasser oder
            ein Salzsee verdunstet.
          </li>
          <li>
            <strong>Kohle</strong> ist zusammengepresstes Pflanzenmaterial aus Sümpfen, begraben,
            bevor es verrotten konnte.
          </li>
        </ul>

        <h2>Hinweise in den Schichten</h2>
        <p>
          Sediment wird in <strong>Schichten</strong> abgelagert, und jede Schicht speichert die
          Bedingungen ihrer Zeit. <em>Rippelmarken</em> und <em>Schrägschichtung</em> verraten
          Strömungen und ihre Richtung; <em>Trockenrisse</em> eine Oberfläche, die in der Sonne
          austrocknete; <em>gradierte Schichtung</em> — unten grob, nach oben feiner werdend — eine
          abklingende Flut, die ihre größten Körner zuerst fallen ließ. So gelesen ist eine Wand aus
          Sedimentgestein ein Geschichtsbuch: eine Schicht, eine Seite.
        </p>
      </>
    ),
    lab: {
      title: "Das Flussbett",
      intro: (
        <>
          <p>Ein etwa einen Meter tiefer Flusslauf, sein Bett eine Mischung aus Ton, Schluff, Sand, Kies und Geröllen. Du stellst die Fließgeschwindigkeit ein; das Diagramm rechts ist das von Hjulström und zeigt, welche Korngrößen angehoben, getragen oder abgelegt werden. (Die Schwellen folgen dem klassischen Diagramm; in echten Flüssen verschieben sie sich mit Tiefe, Kornform und Dichte.)</p>
          <ul>
            <li>Erhöhe die Geschwindigkeit Schritt für Schritt. In welcher Reihenfolge werden die Korngrößen aufgenommen? Welche fällt aus dem Muster?</li>
            <li>Bring Sand in Bewegung und senke die Geschwindigkeit dann unter die, die ihn angehoben hat. Setzt er sich sofort ab?</li>
            <li>Drück den Flut-Knopf und sieh zu, wie die Ablagerung wächst. Welche Korngröße liegt am Ende oben — und wie heißt diese Schichtung?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "In welcher Reihenfolge entsteht ein Sedimentgestein?",
        choices: [
          "Diagenese, Verwitterung, Abtragung, Ablagerung",
          "Ablagerung, Abtragung, Verwitterung, Diagenese",
          "Abtragung, Diagenese, Verwitterung, Ablagerung",
          "Verwitterung, Abtragung und Transport, Ablagerung, Diagenese",
        ],
        answer: 3,
        explain:
          "Gestein wird zerlegt, fortgetragen, abgelegt, wenn das Transportmittel langsamer wird, und schließlich zu neuem Gestein verdichtet und verkittet.",
      },
      {
        q: "Ein Gestein besteht aus gerundeten Kieseln in verkittetem Sand. Was ist es, und was verrät es?",
        choices: [
          "Konglomerat — die Kiesel wurden von schnell fließendem Wasser getragen und gerundet",
          "Brekzie — sie entstand in einem stillen See",
          "Schieferton — er entstand am Tiefseeboden",
          "Granit — er kühlte langsam im Untergrund ab",
        ],
        answer: 0,
        explain:
          "Kiesel brauchen schnelles Wasser, um sich zu bewegen, und Rundung braucht Transport. Kantige Bruchstücke ergäben eine Brekzie; feiner Schlamm aus stillem Wasser ergäbe Schieferton.",
      },
      {
        q: "Ein Fluss wird langsamer, wo er in einen See mündet. Welches Sediment wird zuerst abgelagert, nahe der Mündung?",
        choices: [
          "Ton, weil seine Teilchen am leichtesten sind",
          "Alles setzt sich gleichzeitig ab",
          "Die gröbsten Körner — Kies, dann Sand —, während Ton weit in den See hinaustreibt",
          "Nichts setzt sich ab, bis das Wasser völlig stillsteht",
        ],
        answer: 2,
        explain:
          "Sinkt die Geschwindigkeit, fällt jede Korngröße aus, sobald die Strömung sie nicht mehr tragen kann — die größte zuerst. Ton bleibt in Schwebe, bis das Wasser fast stillsteht.",
      },
      {
        q: "Warum braucht man eine schnellere Strömung, um Ton zu erodieren als feinen Sand, obwohl Tonteilchen kleiner sind?",
        choices: [
          "Ton ist dichter als Quarz",
          "Tonteilchen haften aneinander zu einem glatten, bindigen Bett, an dem die Strömung nicht angreifen kann",
          "Ton liegt immer unter Sand begraben",
          "Ton besteht aus Quarz",
        ],
        answer: 1,
        explain:
          "Nicht das Gewicht, sondern die Haftung hält Ton an seinem Platz. Das ist die Delle links in Hjulströms Erosionskurve.",
      },
      {
        q: "Welches dieser Gesteine ist ein Sedimentgestein, das hauptsächlich von Lebewesen aufgebaut wurde?",
        choices: ["Kalkstein aus Schalen und Kalkschlamm", "Sandstein", "Konglomerat", "Siltstein"],
        answer: 0,
        explain:
          "Schalen, Korallen und die Plättchen schwebender Algen bestehen aus Calcit. Aufgehäuft und verkittet ergeben sie Kalkstein und Kreide. Die anderen bestehen aus zerbrochenen Gesteinsbruchstücken.",
      },
    ],
  },

  /* ================================================================ */
  "metamorphic-rocks": {
    Theory: () => (
      <>
        <h2>Wandel im festen Zustand</h2>
        <p>
          <strong>Metamorphose</strong> (griechisch: Umgestaltung) ist die Umwandlung der Minerale
          und des Gefüges eines Gesteins durch Hitze, Druck und heiße Fluide — <em>ohne</em> dass
          es schmilzt. Atome wandern zwischen den Körnern; alte Minerale, die nicht mehr stabil sind,
          zerfallen, und neue, unter den neuen Bedingungen stabile, wachsen an ihrer Stelle. Das
          Ausgangsgestein heißt <strong>Edukt</strong> (oder Protolith). Metamorphose beginnt bei
          etwa 200 °C, wo die Diagenese endet, und hört dort auf, wo das Gestein zu schmelzen beginnt
          — um 650–750 °C bei einem wasserhaltigen, granitähnlichen Gestein.
        </p>

        <h2>Die drei Faktoren</h2>
        <ul>
          <li>
            <strong>Temperatur.</strong> In gewöhnlicher kontinentaler Kruste steigt die Temperatur
            um etwa 25 °C pro Kilometer Tiefe — der <em>geothermische Gradient</em>. In der Nähe
            eines Magmakörpers steigt sie weit schneller.
          </li>
          <li>
            <strong>Druck.</strong> Jeder Kilometer Gestein darüber fügt etwa 27 Megapascal hinzu: 1
            Gigapascal (10.000 Atmosphären) wird in rund 36 km Tiefe erreicht. Allseitiger Druck
            begünstigt dichte Minerale. Druck, der in einer Richtung stärker ist — <em>gerichteter
            Druck</em>, wie wenn Kontinente kollidieren —, verändert auch das Gefüge des Gesteins.
          </li>
          <li>
            <strong>Fluide.</strong> Heißes Wasser, das durch das Gestein wandert, trägt gelöste
            Ionen und beschleunigt Reaktionen enorm.
          </li>
        </ul>

        <h2>Schieferung: Gesteine mit Maserung</h2>
        <p>
          Unter gerichtetem Druck wachsen plättchenförmige Minerale wie Glimmer quer zur
          Druckrichtung ausgerichtet, und das Gestein erhält ein flächiges Gefüge, die{" "}
          <strong>Schieferung</strong>. Ein Tonstein zeigt bei steigender Temperatur die ganze
          Abfolge:
        </p>
        <ol>
          <li><strong>Tonschiefer</strong> — mikroskopische Glimmer geben ihm seine <em>Schieferung</em>: Er spaltet in dünne, ebene Platten, oft schräg zur ursprünglichen Schichtung. Dachschiefer und alte Schiefertafeln.</li>
          <li><strong>Phyllit</strong> — etwas größere Glimmer geben einen seidigen Glanz und eine wellige Oberfläche.</li>
          <li><strong>Glimmerschiefer</strong> — Glimmer, groß genug, um auf jeder Fläche zu glitzern; oft wachsen Granate darin.</li>
          <li><strong>Gneis</strong> — die Minerale trennen sich in helle und dunkle Lagen.</li>
        </ol>
        <p>
          Gesteine aus einem einzigen, gleichmäßig geformten Mineral haben nichts, was sich
          ausrichten könnte, und bleiben <strong>ungeschiefert</strong>: Kalkstein rekristallisiert
          zu <strong>Marmor</strong>, Quarzsandstein zu <strong>Quarzit</strong> (der durch seine
          Körner hindurch bricht, nicht um sie herum). Ein Tonstein, der ohne Pressung von einer
          Magmaintrusion gebacken wird, wird zu einem harten, feinkörnigen{" "}
          <strong>Hornfels</strong>.
        </p>

        <h2>Indexminerale: ein Thermometer im Gestein</h2>
        <p>
          In den 1890er-Jahren kartierte George Barrow die Schottischen Highlands und bemerkte, dass
          die metamorphen Tonsteine neue Minerale in fester Reihenfolge über das Land enthielten:
          Chlorit, dann Biotit, Granat, Staurolith, Disthen und Sillimanit. Jedes{" "}
          <strong>Indexmineral</strong> erscheint bei höherer Temperatur — höherem{" "}
          <strong>Metamorphosegrad</strong> — als das vorige. Zieht man eine Linie dort, wo jedes
          zuerst auftaucht, wird aus einer geologischen Karte eine Karte vergangener Temperaturen.
        </p>
        <p>
          Zwei dieser Minerale, Disthen und Sillimanit, und ein drittes, Andalusit, sind dieselbe
          Verbindung, Al₂SiO₅, in verschiedenen Gittern: Andalusit ist bei niedrigem Druck stabil, Disthen (Kyanit) bei hohem Druck, Sillimanit bei
          hoher Temperatur. Ihre drei Felder treffen sich an einem Tripelpunkt bei etwa 500 °C und
          0,4 GPa. Ein Schiefer mit Disthen lag einst tiefer als einer mit Andalusit.
        </p>

        <h2>Schauplätze</h2>
        <ul>
          <li><strong>Regionalmetamorphose</strong> — über ganze Gebirgsgürtel, wo Kruste verdickt, versenkt und gepresst wird. Geschieferte Gesteine; die Alpen und die Schottischen Highlands.</li>
          <li><strong>Kontaktmetamorphose</strong> — eine gebackene Zone, Meter bis einen Kilometer breit, um eine Intrusion. Hornfels und Marmor.</li>
          <li><strong>Hochdruck-Niedrigtemperatur-Metamorphose</strong> — in Subduktionszonen wird kalte Ozeankruste schneller in die Tiefe gedrückt, als sie sich erwärmen kann. Basalt wird zu blauem <em>Blauschiefer</em> und, tiefer, zu granatreichem <em>Eklogit</em>.</li>
        </ul>
        <div className="callout note">
          <span className="co-title">Am Rand des Schmelzens</span>
          <p>
            Erhitzt man einen Gneis weiter, beginnen seine Quarz-Feldspat-Lagen zu schmelzen,
            die dunklen Lagen nicht. Das Ergebnis, halb metamorph und halb magmatisch, ist ein
            verwirbelter <strong>Migmatit</strong> — der Punkt, an dem die metamorphe Welt an die
            magmatische übergibt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Tiefer und heißer",
      intro: (
        <>
          <p>Eine Druck-Temperatur-Karte der Kruste. Wähle ein Ausgangsgestein und zieh es — oder nutze die Schieberegler — tiefer und heißer. Die Tafel zeigt, was daraus geworden ist und welches neue Mineral erschien. (Die Grenzen sind Näherungen: Echte Reaktionen hängen vom Wasser und der genauen Chemie ab, und Schieferung braucht gerichteten Druck, den eine P-T-Karte nicht zeigen kann.)</p>
          <ul>
            <li>Führe einen Tonstein entlang der Geotherme gewöhnlicher Kruste von der Oberfläche bis 30 km. Benenne jedes Gestein, das du durchläufst.</li>
            <li>Finde das Disthen-Feld und das Andalusit-Feld. Welches verrät, dass das Gestein tiefer lag?</li>
            <li>Wechsle zu Basalt und folge der Subduktions-Geotherme. Was wird aus Ozeankruste, die kalt in die Tiefe gedrückt wird?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist Metamorphose?",
        choices: [
          "Ein Gestein schmelzen und neu kristallisieren lassen",
          "Der Zerfall von Gestein an der Oberfläche durch das Wetter",
          "Eine Veränderung der Minerale und des Gefüges eines Gesteins im festen Zustand, angetrieben von Hitze, Druck und Fluiden",
          "Das Verkitten loser Körner",
        ],
        answer: 2,
        explain:
          "Die entscheidenden Worte sind „im festen Zustand“. Schmelzen ergibt magmatisches Gestein; Verkitten ergibt Sedimentgestein.",
      },
      {
        q: "Warum spaltet Tonschiefer in dünne, ebene Platten?",
        choices: [
          "Er wurde in dünnen Lagen abgelagert",
          "Plättchenförmiger Glimmer wuchs quer zur Pressung ausgerichtet",
          "Er enthält viel Wasser",
          "Er kühlte schnell aus Lava ab",
        ],
        answer: 1,
        explain:
          "Die Schieferung ist ein metamorphes Gefüge: mikroskopische Glimmer, senkrecht zum gerichteten Druck ausgerichtet. Sie liegt oft schräg zur ursprünglichen Schichtung.",
      },
      {
        q: "Ein Tonstein wird bei steigender Temperatur metamorph. In welcher Reihenfolge wird er zu diesen Gesteinen?",
        choices: [
          "Gneis, Glimmerschiefer, Phyllit, Tonschiefer",
          "Glimmerschiefer, Tonschiefer, Gneis, Phyllit",
          "Phyllit, Gneis, Tonschiefer, Glimmerschiefer",
          "Tonschiefer, Phyllit, Glimmerschiefer, Gneis",
        ],
        answer: 3,
        explain:
          "Die Glimmer werden mit dem Grad gröber: unsichtbar im Tonschiefer, ein Glanz im Phyllit, glitzernde Schuppen im Glimmerschiefer; im Gneis trennen sich die Minerale in Lagen.",
      },
      {
        q: "Ein Schiefer enthält Disthen statt Andalusit. Was verrät das?",
        choices: [
          "Er entstand bei höherem Druck — Disthen ist die Hochdruckform von Al₂SiO₅",
          "Er entstand an der Erdoberfläche",
          "Er ist ein magmatisches Gestein",
          "Er entstand bei sehr niedriger Temperatur",
        ],
        answer: 0,
        explain:
          "Disthen, Andalusit und Sillimanit haben eine Formel. Das dichtere Gitter des Disthens wird bei hohem Druck begünstigt; das Gestein lag also einst tiefer.",
      },
      {
        q: "Ein Kalkstein neben einer Granitintrusion wird gebacken, aber nicht gepresst. Was wird aus ihm?",
        choices: ["Tonschiefer", "Glimmerschiefer", "Gneis", "Marmor"],
        answer: 3,
        explain:
          "Calcit rekristallisiert zu einem verzahnten Mosaik: Marmor. Tonschiefer, Glimmerschiefer und Gneis brauchen glimmerbildenden Tonstein und, für ihre Schieferung, gerichteten Druck.",
      },
    ],
  },

  /* ================================================================ */
  "the-rock-cycle": {
    Theory: () => (
      <>
        <h2>Huttons Einsicht</h2>
        <p>
          1788 fuhr der schottische Landwirt und Naturforscher James Hutton mit einem Boot nach
          Siccar Point, an der Küste östlich von Edinburgh. Dort liegt fast waagrechter roter
          Sandstein auf nahezu senkrechten grauen Schichten. Hutton las die Abfolge: Die grauen
          Schichten wurden als Sediment abgelagert, verfestigt, von einer gewaltigen Kraft
          hochkant gestellt, von der Abtragung eingeebnet — und erst dann unter neuem Sediment
          begraben. Er schloss, dass Gesteine endlos entstehen, zerstört und neu gebildet werden,
          und dass die Erde „keine Spur eines Anfangs, keine Aussicht auf ein Ende“ zeige. Diesen
          Kreislauf nennt man heute den <strong>Gesteinskreislauf</strong>.
        </p>

        <h2>Die Runde und ihre Abkürzungen</h2>
        <p>
          Die klassische Runde verläuft so: Magma kühlt zu <strong>magmatischem</strong> Gestein
          ab; Hebung setzt es der Verwitterung aus, die es zu <strong>Sediment</strong> zerlegt; das
          Sediment wird begraben und zu <strong>Sedimentgestein</strong> verfestigt; tiefere
          Versenkung macht daraus <strong>metamorphes</strong> Gestein; und, heiß genug, schmilzt es
          wieder zu Magma.
        </p>
        <p>
          Aber jedes Gestein kann eine Abkürzung nehmen. Granit kann direkt wieder zu Sand
          verwittern, ohne je metamorph zu werden. Ein Sedimentgestein kann gepresst und erhitzt,
          wieder gehoben und abgetragen werden. Ozeankruste kann in eine Subduktionszone
          hinabgetragen und geschmolzen werden. Der Kreislauf ist weniger ein Kreis als ein Netz,
          und ein Atom kann jeden Weg nehmen.
        </p>

        <h2>Zwei Motoren</h2>
        <ul>
          <li>
            <strong>Die innere Wärme der Erde</strong> — übrig von der Entstehung des Planeten und
            nachgefüllt durch den Zerfall von radioaktivem Uran, Thorium und Kalium — schmilzt
            Gestein, treibt die Metamorphose an und bewegt die Platten, die Gebirge heben und Kruste
            in die Tiefe ziehen.
          </li>
          <li>
            <strong>Die Wärme der Sonne</strong> treibt Wetter und Wasserkreislauf an. Zusammen mit
            der Schwerkraft tragen Regen, Flüsse, Wind und Eis Gebirge ab und bringen ihren Schutt
            ins Meer.
          </li>
        </ul>
        <p>
          Die Plattentektonik, das Thema der nächsten Einheit, ist die Maschine, die beide
          verbindet: Sie baut die Gebirge, die die Verwitterung angreift, und begräbt die
          Sedimente, die zu metamorphem Gestein werden.
        </p>

        <h2>Überlebende</h2>
        <p>
          Nicht jedes Mineral übersteht die Reise gleich gut. Feldspat zersetzt sich zu Ton, Glimmer
          blättert ab, aber Quarz ist hart und chemisch widerspenstig: Er überdauert beide. Darum
          besteht Strandsand auf der ganzen Welt überwiegend aus Quarz, und darum haben manche
          Sandkörner den Kreislauf mehrmals durchlaufen — bei jedem Durchgang ein wenig runder.
        </p>
        <p>
          Noch beständiger ist Zirkon. Einige Zirkonkristalle aus den Jack Hills in Westaustralien
          sind 4,4 Milliarden Jahre alt. Der Granit, in dem sie kristallisierten, ist längst
          verschwunden; die Körner wurden herausgewittert, verfrachtet, in einem Sandstein begraben
          und metamorph überprägt — und tragen doch noch das Datum ihrer Geburt, wie die
          Fortgeschrittenen-Einheit über radiometrische Datierung zeigen wird.
        </p>
        <div className="callout note">
          <span className="co-title">Wie schnell dreht er sich?</span>
          <p>
            Langsam. Ein Gebirge zu heben und abzutragen dauert zig Millionen Jahre; ein Sediment
            tief genug zu begraben, um es metamorph zu machen, ebenso lange. Eine volle Runde dauert
            typischerweise Hunderte Millionen Jahre — darum brauchte der Kreislauf Huttons Tiefenzeit,
            um Sinn zu ergeben.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Reise eines Korns",
      intro: (
        <>
          <p>Folge den Atomen eines Quarzkorns, beginnend in einem granitischen Magma. Wähle an jeder Station, was als Nächstes geschieht; das Gestein des Korns wechselt seinen Namen, und die Uhr addiert eine typische Dauer für diesen Vorgang. (Die Dauern sind grobe, veranschaulichende Größenordnungen.)</p>
          <ul>
            <li>Geh die klassische Runde einmal: Magma, magmatisch, Sediment, Sedimentgestein, metamorph, Magma. Wie lange hat es gedauert?</li>
            <li>Finde einen Weg von magmatischem Gestein zu Sediment und zurück zu magmatischem Gestein, der nie durch die Metamorphose führt.</li>
            <li>Besuche alle fünf Stationen mit mindestens zwei Abkürzungen. Welche Schritte sind schnell, welche dauern zig Millionen Jahre?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was treibt im Gesteinskreislauf das Schmelzen und die Metamorphose an?",
        choices: [
          "Die innere Wärme der Erde, übrig von ihrer Entstehung und aus radioaktivem Zerfall",
          "Sonnenlicht",
          "Die Gezeiten",
          "Regen",
        ],
        answer: 0,
        explain:
          "Wärme aus dem Erdinneren schmilzt Gestein, treibt die Metamorphose an und bewegt Platten. Die Sonne treibt die Oberflächenhälfte des Kreislaufs an.",
      },
      {
        q: "Kann ein metamorphes Gestein zu einem Sedimentgestein werden, ohne vorher zu schmelzen?",
        choices: [
          "Nein — jedes Gestein muss schmelzen, bevor es etwas anderes werden kann",
          "Nur wenn es ein Kalkstein war",
          "Ja: Hebung legt es frei, Verwitterung zerlegt es zu Sediment, und das Sediment wird verfestigt",
          "Nur auf anderen Planeten",
        ],
        answer: 2,
        explain:
          "Schmelzen ist nur ein Weg. Jedes Gestein, das an der Oberfläche liegt, kann zu Sediment verwittern, gleich welcher Art es war.",
      },
      {
        q: "Was treibt Verwitterung und Abtragung an?",
        choices: [
          "Radioaktiver Zerfall im Erdinneren",
          "Die Sonne, über Wetter und Wasserkreislauf, zusammen mit der Schwerkraft",
          "Das Magnetfeld der Erde",
          "Allein Vulkanausbrüche",
        ],
        answer: 1,
        explain:
          "Sonnenlicht verdunstet Wasser, das als Regen fällt; Flüsse, Eis und Wind tragen dann Gestein unter der Schwerkraft bergab.",
      },
      {
        q: "Warum besteht der meiste Sand aus Quarz?",
        choices: [
          "Quarz kristallisiert in Flüssen",
          "Quarz ist das häufigste Mineral im Basalt",
          "Wellen gewinnen Quarz aus dem Meerwasser",
          "Quarz ist hart und chemisch beständig, darum übersteht er die Verwitterung, die Feldspat und Glimmer zerstört",
        ],
        answer: 3,
        explain:
          "Verwitterung ist ein Filter: Weiche und reaktive Minerale zerfallen zu Ton oder lösen sich, und der zähe Quarz bleibt als Sand übrig.",
      },
      {
        q: "Wer vertrat in den 1780er-Jahren, dass Gesteine endlos wiederverwertet werden, mit „keiner Spur eines Anfangs, keiner Aussicht auf ein Ende“?",
        choices: ["Charles Darwin", "Alfred Wegener", "James Hutton", "Friedrich Mohs"],
        answer: 2,
        explain:
          "James Hutton, oft der Begründer der modernen Geologie genannt. Seine Deutung von Siccar Point zeigte Kreisläufe aus Ablagerung, Hebung und Abtragung.",
      },
    ],
  },
};

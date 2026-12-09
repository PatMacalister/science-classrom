import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  stratigraphy: {
    Theory: () => (
      <>
        <h2>Relative Altersbestimmung</h2>
        <p>
          Lange bevor jemand einem Gestein eine Zahl von Jahren zuordnen konnte, konnten Geologen
          sagen, welche Gesteine <strong>älter</strong> und welche <strong>jünger</strong> sind.
          Ereignisse ohne Jahreszahlen in eine Reihenfolge zu bringen, heißt{" "}
          <em>relative Altersbestimmung</em>; die Lehre von geschichteten Gesteinen und ihrer
          Abfolge ist die <em>Stratigraphie</em> (vom lateinischen <em>stratum</em>, Schicht).
        </p>
        <p>
          Die ersten Regeln schrieb 1669 Nicolaus Steno auf, ein dänischer Naturforscher, der in
          Italien arbeitete. Ein Jahrhundert später fügte der schottische Geologe James Hutton
          weitere hinzu. Zusammen sind sie bis heute das Erste, was ein Geologe im Gelände anwendet.
        </p>

        <h2>Die Prinzipien</h2>
        <table>
          <thead>
            <tr>
              <th>Prinzip</th>
              <th>Was es besagt</th>
              <th>Warum es gilt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lagerungsregel (Superposition)</td>
              <td>In einem ungestörten Schichtstapel liegt die älteste Schicht unten, die jüngste oben.</td>
              <td>Jede Sedimentschicht setzt sich auf dem ab, was schon da ist.</td>
            </tr>
            <tr>
              <td>Ursprünglich horizontale Lagerung</td>
              <td>Sediment wird in annähernd flachen Schichten abgelagert.</td>
              <td>Die Schwerkraft verteilt lose Körner flach auf dem Grund von Meer, See oder Fluss. Schräge oder gefaltete Schichten wurden <em>nachträglich</em> bewegt.</td>
            </tr>
            <tr>
              <td>Seitliche Kontinuität</td>
              <td>Eine Schicht setzt sich seitlich fort, bis sie ausdünnt oder an den Rand ihres Beckens stößt.</td>
              <td>Dieselbe Schicht auf beiden Seiten eines Tals war einst durchgehend; der Fluss hat sie später durchschnitten.</td>
            </tr>
            <tr>
              <td>Durchschneidungsregel</td>
              <td>Alles, was ein Gestein durchschneidet — eine Verwerfung, ein Gang, eine Erosionsfläche —, ist jünger als das Gestein, das es schneidet.</td>
              <td>Man kann nichts zerbrechen oder durchschneiden, was es noch nicht gibt.</td>
            </tr>
            <tr>
              <td>Einschlüsse</td>
              <td>Bruchstücke eines Gesteins in einem anderen sind älter als das Gestein, das sie umschließt.</td>
              <td>Die Gerölle in einem Konglomerat mussten existieren, bevor sie hineingerollt wurden.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Für die Durchschneidung gibt es einen zweiten Hinweis: Dringt heißes Magma in kaltes
          Gestein ein, brennt es einen schmalen Saum um sich herum, den <em>Kontakthof</em> (du
          kennst ihn als Kontaktmetamorphose). Ein gebrannter Saum zeigt, dass das magmatische
          Gestein später kam. Liegt dagegen eine Sedimentschicht ohne gebrannten Saum auf einem
          magmatischen Gestein und enthält Gerölle davon, war das magmatische Gestein zuerst da und
          wurde abgetragen, bevor das Sediment kam.
        </p>

        <h2>Diskordanzen: fehlende Seiten</h2>
        <p>
          Gestein wird nicht ununterbrochen abgelagert. Der Meeresspiegel sinkt, Land wird
          angehoben, und Millionen Jahre lang wird die Oberfläche abgetragen statt begraben. Wenn
          schließlich wieder Sediment darüber kommt, bleibt die Erosionsfläche zwischen den beiden
          Stapeln als Lücke in der Überlieferung zurück — eine <strong>Diskordanz</strong>.
        </p>
        <ul>
          <li>
            <strong>Winkeldiskordanz</strong> — unten schräge oder gefaltete Schichten, darüber
            flache. Die unteren Gesteine wurden abgelagert, verkippt, gehoben und abgetragen,
            bevor die oberen abgelagert wurden.
          </li>
          <li>
            <strong>Nonkonformität</strong> — Sedimentgestein auf abgetragenem magmatischem oder
            metamorphem Gestein.
          </li>
          <li>
            <strong>Erosionsdiskordanz</strong> — parallele Schichten oben und unten, dazwischen
            eine unebene Erosionsfläche. Leicht zu übersehen; oft zeigen erst Fossilien, wie viel
            Zeit fehlt.
          </li>
        </ul>
        <div className="callout note">
          <span className="co-title">Siccar Point</span>
          <p>
            1788 fuhr Hutton mit zwei Freunden im Boot zum Siccar Point an der schottischen Küste.
            Dort liegen über fast senkrecht stehenden grauen Sandsteinschichten flach geneigte rote
            Sandsteine. Hutton erkannte, was das bedeutete: Das graue Gestein war flach auf einem
            Meeresboden abgelagert, begraben, hochkant gestellt, gehoben und eingeebnet worden — und
            erst dann hatten sich die roten Schichten darauf abgelagert. Jeder Schritt brauchte
            ungeheuer viel Zeit. Einer seiner Freunde schrieb, „dem Geist schien zu schwindeln, als
            er so weit in den Abgrund der Zeit blickte“.
          </p>
        </div>

        <h2>Alles zusammensetzen</h2>
        <p>
          Um ein Profil zu lesen, beginne unten mit der ältesten Schicht, die du finden kannst, und
          frage bei jedem Element: <em>Was schneidet es, und wovon wird es geschnitten?</em> Jede Antwort
          bringt zwei Ereignisse in eine Reihenfolge. Verknüpfe genug davon, und die ganze
          Geschichte ergibt sich. Verwerfungen und Gänge entscheiden meist die schwierigsten Fälle:
          Ein Gang, der Schicht D durchschneidet, aber unter Schicht E endet, muss jünger als D und
          älter als E sein.
        </p>
        <p>
          Was diese Regeln nicht können: sagen, <em>wie lange her</em> etwas geschah oder wie viel
          Zeit eine Diskordanz umfasst. Dafür braucht man eine Uhr — die nächste Lektion.
        </p>
      </>
    ),
    lab: {
      title: "Lies die Klippe",
      intro: (
        <>
          <p>
            Zwei Klippen von der Seite gesehen. Jedes Element mit Buchstaben ist ein Ereignis: eine
            Schicht wird abgelagert, eine Verwerfung zerbricht das Gestein, Magma dringt ein oder
            Erosion ebnet die Oberfläche ein. Wähle die Ereignisse nacheinander aus, das älteste
            zuerst, und prüfe dann. Wenn du danebenliegst, nennt das Labor das Prinzip, das du
            übersehen hast. (Die Profile sind schematisch gezeichnet; echte Aufschlüsse sind selten
            so ordentlich.)
          </p>
          <ul>
            <li>Wo endet in Klippe 1 die Verwerfung? Was verrät das über die Verwerfung und die Erosionsfläche?</li>
            <li>Wo endet der dunkle Gang, und welche Schichten schneidet er?</li>
            <li>Sieh dir in Klippe 2 die Gerölle im Konglomerat genau an. Aus welchem Gestein bestehen einige davon?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Ein Gang durchschneidet die Schichten A, B und C, wird aber von Schicht D bedeckt. Was lässt sich über sein Alter sagen?",
        choices: ["Er ist älter als A", "Er ist jünger als D", "Er ist so alt wie B", "Er ist jünger als C, aber älter als D"],
        answer: 3,
        explain:
          "Durchschneidungsregel: Der Gang muss jünger sein als jede Schicht, die er schneidet. Schicht D liegt ungeschnitten darauf, also kam D danach.",
      },
      {
        q: "Sandsteinschichten stehen fast senkrecht. Welches Prinzip zeigt, dass sie nach ihrer Entstehung bewegt wurden?",
        choices: ["Lagerungsregel", "Ursprünglich horizontale Lagerung", "Einschlüsse", "Seitliche Kontinuität"],
        answer: 1,
        explain: "Sediment setzt sich in annähernd flachen Schichten ab. Steile Schichten wurden später verkippt — durch Faltung oder Verwerfung.",
      },
      {
        q: "Ein Konglomerat enthält Gerölle aus Granit. Was sagt das aus?",
        choices: [
          "Der Granit ist älter als das Konglomerat",
          "Der Granit ist in das Konglomerat eingedrungen",
          "Beide Gesteine sind gleichzeitig entstanden",
          "Das Konglomerat ist älter als der Granit",
        ],
        answer: 0,
        explain:
          "Einschlüsse: Der Granit musste existieren — und durch Erosion freigelegt und zerkleinert sein —, bevor seine Gerölle in das Konglomerat gerollt werden konnten.",
      },
      {
        q: "Was ist eine Winkeldiskordanz?",
        choices: [
          "Eine Verwerfung, die schräg durch die Schichten läuft",
          "Eine Schicht, die seitlich ausdünnt",
          "Eine Erosionsfläche mit schrägen Schichten darunter und flacheren darüber",
          "Ein Gang, der Schichten schräg durchschneidet",
        ],
        answer: 2,
        explain:
          "Die unteren Schichten wurden abgelagert, verkippt und abgetragen, bevor die oberen entstanden — eine Lücke in der Überlieferung, die Millionen Jahre umfassen kann.",
      },
      {
        q: "Was können die Prinzipien der relativen Altersbestimmung NICHT verraten?",
        choices: [
          "Welche von zwei Schichten älter ist",
          "Ob eine Verwerfung vor oder nach einem Gang entstand, der sie kreuzt",
          "Ob eine Schicht nach ihrer Entstehung verkippt wurde",
          "Vor wie vielen Jahren eine Schicht abgelagert wurde",
        ],
        answer: 3,
        explain: "Relative Altersbestimmung ordnet Ereignisse, liefert aber keine Zahlen. Alter in Jahren braucht radiometrische Datierung.",
      },
    ],
  },

  /* ================================================================ */
  "radiometric-dating": {
    Theory: () => (
      <>
        <h2>Instabile Atome</h2>
        <p>
          Die meisten Atome sind stabil und bleiben für immer, was sie sind. Manche nicht: Ihr
          Kern hat eine ungünstige Mischung aus Protonen und Neutronen, und früher oder später
          verändert er sich, gibt Strahlung ab und wird zu einem Atom eines anderen Elements. Das
          ursprüngliche Atom ist das <strong>Mutternuklid</strong>, was daraus wird, das{" "}
          <strong>Tochternuklid</strong>. Uran-238 wird über eine Kette kurzlebiger Zwischenschritte
          zu Blei-206. Kalium-40 wird zu Argon-40. Kohlenstoff-14 wird zu Stickstoff-14.
        </p>
        <p>
          Niemand kann sagen, wann ein bestimmtes Atom zerfällt. Aber bei sehr vielen Atomen
          zerfällt in jedem Zeitabschnitt derselbe <em>Anteil</em> — so zuverlässig, wie eine Münze
          bei einer Million Würfen zur Hälfte Kopf zeigt. Die Zeit, in der die Hälfte der
          Mutteratome zerfällt, ist die <strong>Halbwertszeit</strong>. Sie hängt weder von
          Temperatur noch Druck noch Chemie ab — das macht sie zur Uhr.
        </p>

        <h2>Halbieren, immer wieder</h2>
        <p>
          Nach einer Halbwertszeit ist ½ der Mutteratome übrig, nach zwei ¼, nach drei ⅛. Jedes
          verschwundene Mutteratom wird zu einem Tochteratom, also häufen sich die Töchter an,
          während die Mütter weniger werden.
        </p>
        <table>
          <thead>
            <tr>
              <th>Vergangene Halbwertszeiten</th>
              <th>Mutter übrig</th>
              <th>Tochter gebildet</th>
              <th>Tochter : Mutter</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>0</td><td>100 %</td><td>0 %</td><td>0</td></tr>
            <tr><td>1</td><td>50 %</td><td>50 %</td><td>1</td></tr>
            <tr><td>2</td><td>25 %</td><td>75 %</td><td>3</td></tr>
            <tr><td>3</td><td>12,5 %</td><td>87,5 %</td><td>7</td></tr>
            <tr><td>4</td><td>6,25 %</td><td>93,75 %</td><td>15</td></tr>
          </tbody>
        </table>
        <div className="formula">
          Alter = Halbwertszeit × log₂(1 + T/M)
          <span className="note">T/M ist das Verhältnis von Tochter- zu Mutteratomen. Für T/M = 1, 3, 7, 15 beträgt das Alter 1, 2, 3, 4 Halbwertszeiten.</span>
        </div>

        <h2>Die Uhr starten</h2>
        <p>
          Eine radiometrische Datierung misst die Zeit, seit die Uhr <em>auf null gestellt</em>{" "}
          wurde. Bei einem Mineral, das aus Magma kristallisiert, startet die Uhr mit dem Wachsen
          des Kristalls. Zirkon ist der Favorit: Beim Wachsen baut er Uran in sein Kristallgitter
          ein, aber fast kein Blei — jedes Bleiatom, das man später darin findet, ist also dort
          durch Zerfall entstanden. Außerdem ist Zirkon so widerstandsfähig, dass er Verwitterung,
          Metamorphose und sogar das Aufschmelzen seiner Umgebung übersteht.
        </p>
        <p>Die Methode funktioniert nur unter einigen Bedingungen, und Geologen prüfen jede davon:</p>
        <ul>
          <li>Die Probe enthielt anfangs keine Tochteratome oder eine Menge, die sich messen und abziehen lässt;</li>
          <li>seither ist weder Mutter noch Tochter hinein- oder hinausgelangt — das Mineral blieb ein <em>geschlossenes System</em>;</li>
          <li>die Halbwertszeit ist genau bekannt (sie wird im Labor auf Bruchteile eines Prozents gemessen).</li>
        </ul>
        <p>
          Dasselbe Gestein mit zwei verschiedenen Uhren zu datieren — Uran-238 → Blei-206 und
          Uran-235 → Blei-207 im selben Zirkon — ist eine eingebaute Kontrolle: Liefern beide
          dasselbe Alter, ist der Kristall geschlossen geblieben.
        </p>

        <h2>Die richtige Uhr wählen</h2>
        <table>
          <thead>
            <tr>
              <th>Mutter → Tochter</th>
              <th>Halbwertszeit</th>
              <th>Geeignet für</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Kohlenstoff-14 → Stickstoff-14</td><td>5.730 Jahre</td><td>Holz, Knochen, Holzkohle, Muscheln bis etwa 50.000 Jahre</td></tr>
            <tr><td>Kalium-40 → Argon-40</td><td>1,25 Milliarden Jahre</td><td>vulkanische Gesteine und Asche, von Tausenden bis Milliarden Jahren</td></tr>
            <tr><td>Uran-235 → Blei-207</td><td>704 Millionen Jahre</td><td>Zirkon, Millionen bis Milliarden Jahre</td></tr>
            <tr><td>Uran-238 → Blei-206</td><td>4,47 Milliarden Jahre</td><td>Zirkon; die ältesten Gesteine und Meteoriten</td></tr>
          </tbody>
        </table>
        <p>
          Eine Uhr taugt für Alter von einem kleinen Bruchteil ihrer Halbwertszeit bis etwa zehn
          Halbwertszeiten. Zu jung, und es hat sich kaum Tochter gebildet; zu alt, und es ist kaum
          noch Mutter zum Messen übrig. Deshalb ist Kohlenstoff-14 für Dinosaurier nutzlos: Nach 66
          Millionen Jahren — mehr als 11.000 Halbwertszeiten — ist kein einziges Atom des
          ursprünglichen Kohlenstoff-14 mehr übrig.
        </p>
        <div className="callout note">
          <span className="co-title">Kohlenstoff-14 ist anders</span>
          <p>
            Kohlenstoff-14 entsteht in der Atmosphäre und wird von allen Lebewesen aufgenommen;
            Pflanzen und Tiere enthalten zu Lebzeiten alle denselben winzigen Anteil davon. Mit dem
            Tod endet die Aufnahme, und der Anteil sinkt. Die Stickstoff-14-Töchter kann ein Labor
            nicht zählen — Luft besteht zu vier Fünfteln aus Stickstoff —, also vergleicht es den
            verbliebenen Kohlenstoff-14 mit dem Anteil in Lebewesen und kalibriert das Ergebnis an
            Baumringen.
          </p>
        </div>

        <h2>Welche Gesteine lassen sich datieren?</h2>
        <p>
          Magmatische Gesteine sind ideal: Ihre Kristalle starten ihre Uhren beim Entstehen. Ein
          Sedimentgestein ist eine Mischung aus Körnern älterer Gesteine; seine Zirkone datieren
          also die Gesteine, <em>aus denen</em> sie abgetragen wurden, nicht den Moment, in dem der
          Sand abgelagert wurde. Geologen helfen sich, indem sie vulkanische Ascheschichten oder
          Lavaströme über und unter einer Sedimentschicht datieren und so ihr Alter eingrenzen. So
          bekam die stratigraphische Reihenfolge der letzten Lektion ihre Zahlen — und so wissen
          wir, dass die Erde etwa 4,54 Milliarden Jahre alt ist.
        </p>
      </>
    ),
    lab: {
      title: "Die Zerfallsuhr",
      intro: (
        <>
          <p>
            400 radioaktive Atome. Jedes zerfällt zu einem zufälligen Zeitpunkt — aber achte auf
            den Anteil, der nach jeder Halbwertszeit übrig ist. Wähle eine Uhr, lass die Zeit
            laufen und lies das Alter am Verhältnis von Tochter- zu Mutteratomen ab. Datiere dann
            eine rätselhafte Probe allein anhand der Atome. (Ein echter Kristall enthält Milliarden
            Atome, seine Kurve ist also viel glatter als diese. Und bei Kohlenstoff-14 zählt das
            Labor die Stickstoff-14-Töchter für dich, was ein echtes Labor nicht kann — siehe
            Theorie.)
          </p>
          <ul>
            <li>Halte genau bei einer Halbwertszeit an. Sind es genau 200 Mütter und 200 Töchter? Warum nicht?</li>
            <li>Lies T/M bei zwei und bei drei Halbwertszeiten ab. Passt es zur Tabelle in der Theorie?</li>
            <li>Datiere eine rätselhafte Probe mit Uran-238 und wechsle dann zu Kohlenstoff-14. Warum ergibt dasselbe Verhältnis ein so anderes Alter?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Ein Stück Holzkohle aus einem uralten Lagerfeuer enthält 25 % des Kohlenstoff-14, den lebendes Holz enthält. Die Halbwertszeit von Kohlenstoff-14 beträgt 5.730 Jahre. Wie alt ist die Holzkohle, in Jahren?",
        answer: 11460,
        unit: "Jahre",
        hint: "Wie viele Halbierungen führen von 100 % zu 25 %?",
        explain: "100 % → 50 % → 25 % sind zwei Halbwertszeiten: 2 × 5.730 = 11.460 Jahre.",
      },
      {
        prompt:
          "Ein Zirkonkristall enthält gleich viele Uran-238-Atome wie daraus entstandene Blei-206-Atome. Die Halbwertszeit von Uran-238 beträgt 4.470 Millionen Jahre. Wie alt ist der Zirkon, in Millionen Jahren?",
        answer: 4470,
        unit: "Millionen Jahre",
        hint: "T/M = 1. Wie vielen Halbwertszeiten entspricht das?",
        explain:
          "Gleich viele Mutter- und Tochteratome heißt, die Hälfte der Mutter ist zerfallen: genau eine Halbwertszeit, 4.470 Millionen Jahre — fast das Alter der Erde.",
      },
      {
        prompt: "Wie viel Prozent der Mutteratome sind nach drei Halbwertszeiten übrig?",
        answer: 12.5,
        unit: "%",
        hint: "Halbiere 100 % dreimal.",
        explain: "100 → 50 → 25 → 12,5 %.",
      },
      {
        prompt:
          "In einem Zirkon kommen auf jedes verbliebene Uran-235-Atom drei Blei-207-Atome. Die Halbwertszeit von Uran-235 beträgt 704 Millionen Jahre. Wie alt ist der Zirkon, in Millionen Jahren?",
        answer: 1408,
        unit: "Millionen Jahre",
        hint: "T/M = 3. Welche Zeile der Tabelle hat ein Tochter-Mutter-Verhältnis von 3?",
        explain: "T/M = 3 heißt, ¼ der Mutter ist übrig: zwei Halbwertszeiten, 2 × 704 = 1.408 Millionen Jahre.",
      },
    ],
    quiz: [
      {
        q: "Was ist eine Halbwertszeit?",
        choices: [
          "Die Zeit, in der die Hälfte der Mutteratome einer Probe zerfällt",
          "Die halbe Zeit, bis alle Atome einer Probe zerfallen sind",
          "Das Alter, bei dem ein Gestein halb so hart ist wie bei seiner Entstehung",
          "Die Zeit, bis ein Atom zur Hälfte zerfallen ist",
        ],
        answer: 0,
        explain: "Für jedes einzelne Atom ist der Zerfall zufällig, doch von einer großen Probe zerfällt in jeder Halbwertszeit die Hälfte, egal wie groß sie ist.",
      },
      {
        q: "Warum kann Kohlenstoff-14 keinen Dinosaurierknochen datieren?",
        choices: [
          "Dinosaurier enthielten keinen Kohlenstoff",
          "Knochen sind zu hart, als dass Kohlenstoff-14 eindringen könnte",
          "Seine Halbwertszeit ist viel zu kurz: Nach 66 Millionen Jahren wäre kein Kohlenstoff-14 mehr übrig",
          "Kohlenstoff-14 zerfällt in altem Gestein schneller",
        ],
        answer: 2,
        explain:
          "Kohlenstoff-14 reicht bis etwa 50.000 Jahre. Für älteres Material datieren Geologen vulkanische Schichten darüber und darunter mit langlebigen Uhren.",
      },
      {
        q: "Ein Mineral hat ein Tochter-Mutter-Verhältnis von 7. Wie viele Halbwertszeiten sind vergangen?",
        choices: ["7", "3", "2", "3,5"],
        answer: 1,
        explain: "Nach drei Halbwertszeiten ist ⅛ der Mutter übrig und ⅞ zur Tochter geworden: 7 Töchter auf jede Mutter.",
      },
      {
        q: "Warum ist Zirkon so gut für die Uran-Blei-Datierung geeignet?",
        choices: [
          "Er entsteht nur in Sedimentgesteinen",
          "Er enthält kein Uran",
          "Er ist weich und daher leicht aufzulösen",
          "Er baut beim Wachsen Uran ein, aber fast kein Blei, und er ist sehr widerstandsfähig",
        ],
        answer: 3,
        explain: "Jedes Blei darin ist also dort durch Zerfall entstanden — und der Kristall übersteht, was die meisten Minerale zerstört.",
      },
      {
        q: "Warum lässt sich der Ablagerungszeitpunkt eines Sandsteins meist nicht durch Datieren seiner Sandkörner bestimmen?",
        choices: [
          "Die Körner sind älter als der Sandstein: Sie wurden aus älteren Gesteinen abgetragen",
          "Sandstein enthält überhaupt keine radioaktiven Atome",
          "Wasser setzt jede radioaktive Uhr zurück",
          "Sandkörner zerfallen zu schnell, um sie zu messen",
        ],
        answer: 0,
        explain: "Die Uhren der Körner starteten, als sie in ihren Ursprungsgesteinen kristallisierten. Ascheschichten über und unter dem Sandstein grenzen sein Alter ein.",
      },
    ],
  },

  /* ================================================================ */
  "fossils-and-correlation": {
    Theory: () => (
      <>
        <h2>Was zum Fossil wird</h2>
        <p>
          Ein Fossil ist jede im Gestein erhaltene Spur früheren Lebens: eine Schale, ein Knochen,
          ein Blatt, ein Fußabdruck, ein Grabgang. Die meisten Lebewesen verrotten oder werden
          gefressen. Die besten Chancen haben Hartteile — Schalen, Knochen, Zähne —, die rasch in
          feinem Sediment begraben werden, fern von Sauerstoff und Aasfressern. Deshalb ist die
          Überlieferung voller Meerestiere mit Schalen und fast ohne Quallen und Würmer.
        </p>
        <p>
          Fossilisation hat viele Formen. Minerale aus dem Grundwasser können die Poren eines
          Knochens füllen oder eine Schale Korn für Korn ersetzen. Eine Schale kann sich auflösen
          und einen hohlen <em>Abdruck</em> hinterlassen, der sich später zu einem{" "}
          <em>Steinkern</em> füllt. Blätter hinterlassen dünne Kohlenstofffilme.
          Spurenfossilien — Fährten und Grabgänge — zeigen Verhalten statt Körper.
        </p>

        <h2>Faunenfolge</h2>
        <p>
          In den 1790er-Jahren bemerkte William Smith, ein englischer Landvermesser beim
          Kanalbau, dass jede Gesteinsschicht ihre eigene typische Gruppe von Fossilien enthielt und
          dass diese Gruppen überall in derselben Reihenfolge von unten nach oben auftraten. Eine
          Schicht konnte quer durchs Land von Sandstein zu Kalkstein werden, doch ihre Fossilien
          blieben dieselben. 1815 veröffentlichte er damit die erste geologische Karte eines ganzen
          Landes.
        </p>
        <p>
          Das ist das <strong>Prinzip der Faunenfolge</strong>: Fossile Arten erscheinen in der
          Gesteinsüberlieferung, bestehen eine Weile und verschwinden, in einer bestimmten
          Reihenfolge, die sich nie wiederholt. Heute wissen wir, warum — Arten entstehen durch
          Evolution und sterben aus, und eine ausgestorbene Art kehrt nie zurück. Doch das Prinzip
          wurde entdeckt und funktionierte, bevor Darwin es erklärte.
        </p>

        <h2>Leitfossilien</h2>
        <p>
          Manche Fossilien taugen viel besser als Zeitmesser als andere. Ein gutes{" "}
          <strong>Leitfossil</strong> ist:
        </p>
        <ul>
          <li><strong>kurzlebig</strong> — die Art existierte nur etwa eine Million Jahre, sie heftet eine Schicht also an einen schmalen Zeitabschnitt;</li>
          <li><strong>weit verbreitet</strong> — sie lebte in einem großen Gebiet, am besten schwebend oder schwimmend im offenen Meer, und ist daher an vielen Orten zu finden;</li>
          <li><strong>häufig</strong> und <strong>leicht zu erkennen</strong>.</li>
        </ul>
        <p>
          Ammoniten — gewundene Verwandte der Tintenfische — sind das klassische Beispiel. Sie
          entwickelten sich schnell, schwammen in Meeren auf der ganzen Welt, und jede Art hat ihr
          eigenes Muster aus Rippen und Windungen. Im Jura können einzelne Ammonitenzonen weniger
          als eine Million Jahre umfassen. Graptolithen, kleine koloniebildende Tiere, die in den
          Meeren des Ordoviziums und Silurs trieben, spielen dieselbe Rolle für ältere Gesteine,
          Trilobiten für das Kambrium. Eine Brachiopodengattung, die 100 Millionen Jahre bestand,
          ist dagegen als Zeitmesser fast nutzlos.
        </p>

        <h2>Korrelation</h2>
        <p>
          <strong>Korrelation</strong> heißt herauszufinden, welche Schichten an einem Ort genauso
          alt sind wie Schichten an einem anderen. Es gibt zwei Arten von Belegen:
        </p>
        <ul>
          <li>
            <strong>Gesteinsart</strong> — dieselbe markante Schicht auf beiden Seiten eines Tals.
            Das funktioniert über kurze Entfernungen, doch Gesteinsarten ändern sich seitlich: Im
            selben Moment setzt sich nahe der Küste Sand ab, weiter draußen Schlamm, und an einem
            Riff bildet sich Kalk.
          </li>
          <li>
            <strong>Zeitmarken</strong> — Fossilien und Schichten, die in einem geologischen
            Augenblick entstanden, etwa eine <em>vulkanische Ascheschicht</em>, die in wenigen Tagen
            über ein riesiges Gebiet fiel. Sie verbinden gleich alte Gesteine, auch wenn die
            Gesteinsarten verschieden sind.
          </li>
        </ul>
        <p>
          Korrelation deckt auch Lücken auf. Hat eine Säule eine Ammonitenzone, die einer anderen
          fehlt, hat diese Zeit am zweiten Ort entweder kein Gestein hinterlassen, oder es wurde
          abgetragen — eine Diskordanz.
        </p>
        <div className="callout note">
          <span className="co-title">Von der Reihenfolge zum Kalender</span>
          <p>
            Durch Korrelation entstand die <em>geologische Zeitskala</em>: Die Ären und Perioden —
            Kambrium, Jura, Kreide — sind über ihre Fossilien definiert und wurden benannt, lange
            bevor jemand ihr Alter kannte. Radiometrische Datierungen von Ascheschichten innerhalb
            der Abfolge lieferten später die Zahlen: Der Jura etwa reichte von vor rund 201 bis vor
            143 Millionen Jahren.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Säulen korrelieren",
      intro: (
        <>
          <p>
            Drei Klippen, Dutzende Kilometer voneinander entfernt. Die Gesteinsarten wechseln von
            Ort zu Ort — aber die Fossilien folgen überall derselben Reihenfolge. Die Tabelle rechts
            zeigt, wann jedes Fossil lebte. Klicke eine Schicht in Klippe 2 oder 3 an und dann die
            gleich alte Schicht in der Referenzklippe, um eine Verbindungslinie zu ziehen. (Fossilien
            und ihre Zeitspannen sind vereinfacht: Jedes Bild steht für eine kurzlebige Art.)
          </p>
          <ul>
            <li>Welches Fossil hilft beim Zuordnen überhaupt nicht, und warum?</li>
            <li>Zwei gleich alte Schichten bestehen aus verschiedenem Gestein. Finde ein Paar.</li>
            <li>In Klippe 2 fehlt ein Zeitabschnitt. Welcher — und was könnte passiert sein?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was besagt das Prinzip der Faunenfolge?",
        choices: [
          "Fossilien findet man immer in Kalkstein",
          "Fossile Arten erscheinen und verschwinden in der Gesteinsüberlieferung in einer bestimmten Reihenfolge, die sich nicht wiederholt",
          "Die ältesten Fossilien sind immer die größten",
          "Jede Schicht enthält dieselben Fossilien",
        ],
        answer: 1,
        explain: "William Smith fand überall dieselbe Reihenfolge der Fossilien. Evolution und Aussterben erklären, warum.",
      },
      {
        q: "Welches davon wäre das beste Leitfossil?",
        choices: [
          "Eine Muschel, die 200 Millionen Jahre in einem kleinen See lebte",
          "Eine seltene Schnecke aus einer einzigen Höhle",
          "Eine häufige, leicht erkennbare, frei schwimmende Art, die etwa eine Million Jahre weltweit lebte",
          "Ein Baum, der 300 Millionen Jahre auf allen Kontinenten wuchs",
        ],
        answer: 2,
        explain: "Kurzlebig grenzt die Zeit ein; weit verbreitet und häufig heißt, man findet sie an vielen Orten.",
      },
      {
        q: "In einer Klippe ist eine Schicht Sandstein; 50 km entfernt ist eine Schicht mit denselben Ammoniten Schieferton. Was ist die beste Erklärung?",
        choices: [
          "Die Ammoniten wurden in die falsche Schicht gespült",
          "Die beiden Schichten können nicht gleich alt sein",
          "Der Schieferton ist viel älter als der Sandstein",
          "Die Schichten entstanden gleichzeitig in verschiedenen Umgebungen — Sand nahe der Küste, Schlamm weiter draußen",
        ],
        answer: 3,
        explain:
          "Die Gesteinsart hängt davon ab, wo sich das Sediment absetzte; Fossilien zeigen, wann. Darum schlagen Fossilien die Gesteinsart bei der Korrelation über weite Entfernungen.",
      },
      {
        q: "Warum ist eine vulkanische Ascheschicht für die Korrelation besonders nützlich?",
        choices: [
          "Sie fällt in einem geologischen Augenblick über ein weites Gebiet und markiert so überall denselben Moment",
          "Asche ist immer voller Fossilien",
          "Ascheschichten sind immer die älteste Schicht einer Säule",
          "Asche verwittert nicht",
        ],
        answer: 0,
        explain: "Eine Ascheschicht ist eine Zeitlinie quer durch die Landschaft — und ihre Kristalle lassen sich oft radiometrisch datieren.",
      },
      {
        q: "Eine Säule enthält eine Ammonitenzone, die einer nahen Säule fehlt. Was zeigt das am wahrscheinlichsten?",
        choices: [
          "Die Fossilien in der zweiten Säule sind Fälschungen",
          "Eine Lücke in der zweiten Säule: Damals wurde dort kein Gestein abgelagert, oder es wurde später abgetragen",
          "Die Ammoniten lebten am ersten Ort länger",
          "Die erste Säule steht auf dem Kopf",
        ],
        answer: 1,
        explain: "Fehlende Zonen verraten Diskordanzen — Zeit ohne Überlieferung an dieser Stelle.",
      },
    ],
  },
};

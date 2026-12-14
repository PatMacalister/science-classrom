import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "selection-in-action": {
    Theory: () => (
      <>
        <h2>Drei Beobachtungen und ein Schluss</h2>
        <p>
          1858 stellten Charles Darwin und Alfred Russel Wallace gemeinsam eine Erklärung dafür vor,
          wie es dazu kommt, dass Lebewesen zu ihrer Umgebung passen. Ihre Logik braucht nur drei Beobachtungen,
          und jede kannst du nachprüfen:
        </p>
        <ol>
          <li>
            <strong>Variation.</strong> Die Individuen einer Population unterscheiden sich, in Größe,
            Farbe, Kälteresistenz, Zeitpunkt der Fortpflanzung, Verhalten.
          </li>
          <li>
            <strong>Vererbung.</strong> Ein Teil dieser Variation wird weitergegeben; Nachkommen
            ähneln ihren Eltern.
          </li>
          <li>
            <strong>Überproduktion.</strong> Es entstehen weit mehr Nachkommen, als überleben und sich
            fortpflanzen können. Den Grund kennst du aus der letzten Einheit: Jede Population kann
            exponentiell wachsen, und keine tut es lange.
          </li>
        </ol>
        <p>
          Der Schluss folgt von selbst. Helfen manche erblichen Varianten ihren Trägern, unter den
          gegenwärtigen Bedingungen zu überleben und Nachkommen zu hinterlassen, dann sind diese
          Varianten in der nächsten Generation häufiger. Wiederholt sich das über viele Generationen,
          verändert sich die Population. Darwin nannte den Vorgang <strong>natürliche Selektion</strong>
          (natürliche Auslese), in Anlehnung an Züchter, die auswählen, welche Tiere sich fortpflanzen
          dürfen. Ein erbliches Merkmal, das sich ausgebreitet hat, weil es den Fortpflanzungserfolg
          erhöhte, ist eine <strong>Angepasstheit</strong>.
        </p>

        <h2>Der Birkenspanner</h2>
        <p>
          Der Birkenspanner <em>Biston betularia</em> ruht tagsüber auf Baumrinde. Seine übliche Form
          ist hell und gesprenkelt und auf flechtenbewachsener Rinde schwer zu entdecken. Eine schwarze
          Form, verursacht durch eine einzige Mutation, wurde 1848 bei Manchester erstmals
          nachgewiesen. Als der Ruß der Fabriken die Flechten abtötete und die Bäume schwärzte,
          breitete sich die schwarze Form aus, und 1895 stellte sie um Manchester etwa 98 % der Falter.
          In ländlichen Gegenden blieb die helle Form die häufige. Man spricht von
          <strong> Industriemelanismus</strong>.
        </p>
        <p>
          In den 1950er-Jahren setzte Bernard Kettlewell markierte Falter beider Formen in einem
          verschmutzten und in einem unbelasteten Wald aus und fing jeweils mehr von der Form wieder,
          die zur Rinde passte; außerdem filmte er Vögel, die die auffälligen Falter holten. Seine
          Methoden wurden später kritisiert, unter anderem, weil er die Falter an unnatürliche
          Ruheplätze gesetzt hatte. Michael Majerus wiederholte die Arbeit zwischen 2001 und 2007 bei
          Cambridge mit verbesserten Methoden an fast 5.000 Faltern und bestätigte, dass Vögel die
          besser sichtbare Form häufiger wegfangen. Nachdem ab 1956 Gesetze zur Luftreinhaltung
          erlassen worden waren, kehrten die Flechten zurück, und die schwarze Form ging wieder zurück,
          heute in den meisten Teilen Großbritanniens auf wenige Prozent. Die Population veränderte
          sich in eine Richtung und dann zurück, ihrer Umwelt folgend.
        </p>

        <h2>Finken in der Dürre</h2>
        <p>
          Auf der kleinen Galápagos-Insel Daphne Major vermessen Peter und Rosemary Grant seit 1973
          jedes Jahr die Mittelgrundfinken. In der Dürre von 1977 setzten fast keine Pflanzen Samen
          an. Die kleinen, weichen Samen waren bald gefressen; übrig blieben große, harte, die nur
          Vögel mit hohem Schnabel knacken konnten. Etwa 85 % der Finken starben. Die Überlebenden
          hatten im Mittel etwa einen halben Millimeter höhere Schnäbel als die Population vor der
          Dürre, und weil die Schnabelhöhe stark erblich ist, galt das auch für ihre Nachkommen. Nach
          dem sehr nassen Jahr 1983 gab es kleine Samen im Überfluss, und die Selektion lief in die
          andere Richtung.
        </p>

        <h2>Drei Formen der Selektion</h2>
        <ul>
          <li>
            <strong>Gerichtete (transformierende) Selektion</strong> begünstigt ein Ende des Spektrums
            und verschiebt den Mittelwert: dunklere Falter, höhere Schnäbel.
          </li>
          <li>
            <strong>Stabilisierende Selektion</strong> begünstigt die Mitte und kappt beide Extreme.
            Das Geburtsgewicht des Menschen ist der klassische Fall: Sehr leichte und sehr schwere
            Neugeborene hatten historisch die geringsten Überlebenschancen.
          </li>
          <li>
            <strong>Disruptive (aufspaltende) Selektion</strong> begünstigt beide Extreme gegenüber der
            Mitte und kann eine Population in zwei Typen teilen.
          </li>
        </ul>
        <p>
          Züchter sagen das Ergebnis einer Generation Selektion mit einer einfachen Gleichung voraus:
        </p>
        <div className="formula">
          R = h² · S
          <span className="note">S: Selektionsdifferenz, wie weit der Mittelwert der Eltern vom Mittelwert der ganzen Population entfernt liegt; h²: Heritabilität (Erblichkeit), zwischen 0 und 1; R: Selektionserfolg, die Verschiebung des Mittelwerts in der nächsten Generation</span>
        </div>
        <p>
          Sind die Unterschiede überhaupt nicht erblich (<em>h²</em> = 0), ändert selbst die stärkste
          Selektion in der nächsten Generation nichts.
        </p>

        <h2>Was natürliche Selektion nicht ist</h2>
        <div className="callout warn">
          <span className="co-title">Vier häufige Missverständnisse</span>
          <p>
            <strong>Selektion sieht nichts voraus.</strong> Sie wirkt auf die Variation, die zufällig
            vorhanden ist, unter den Bedingungen von heute. Mutationen entstehen nicht, weil sie
            gebraucht werden. Kein Bakterium wird resistent, <em>um</em> ein Antibiotikum zu überleben:
            Resistente Varianten waren schon da oder entstanden zufällig, und das Mittel tötete den
            Rest.
          </p>
          <p>
            <strong>Nicht Individuen evolvieren, sondern Populationen.</strong> Ein Falter wird im Lauf
            seines Lebens nicht dunkler. Der Anteil dunkler Falter ändert sich von Generation zu
            Generation.
          </p>
          <p>
            <strong>&bdquo;Der Fitteste&ldquo; heißt nicht der Stärkste.</strong> Fitness ist in der
            Biologie der Fortpflanzungserfolg: die Zahl überlebender Nachkommen im Vergleich zu anderen
            in der Population. Ein kleines, gut verborgenes Tier, das viele Junge großzieht, ist fitter
            als ein starkes, das keine großzieht.
          </p>
          <p>
            <strong>Evolution hat kein Ziel und keine Stufenleiter.</strong> Ein Bakterium ist an seine
            Lebensweise so gut angepasst wie ein Säugetier an die seine. Es gibt kein Streben nach
            Komplexität oder zum Menschen hin.
          </p>
        </div>
        <p>
          Dieselbe Logik erklärt ein ernstes medizinisches Problem. Jeder Einsatz eines Antibiotikums
          liest die Bakterien aus, die ihm standhalten; sind ihre Konkurrenten beseitigt, vermehren sie
          sich. Antibiotika nur dort einzusetzen, wo sie nötig sind, verlangsamt diese Selektion.
          Aufhalten kann es sie nicht.
        </p>
      </>
    ),
    lab: {
      title: "Falter, Rinde und Vögel",
      intro: (
        <>
          <p>
            Zweihundert Falter unterschiedlicher Tönung ruhen auf einem Untergrund. In jeder Generation
            übersehen Vögel einen Falter mit einer Wahrscheinlichkeit, die davon abhängt, wie gut seine
            Tönung zum Untergrund passt; die Überlebenden paaren sich zufällig, und die Nachkommen erben
            ihre Tönung in dem Maß, das die Heritabilität vorgibt. Das Histogramm zeigt die Tönungen in
            der Population und die Chance, übersehen zu werden; das untere Diagramm verfolgt die
            mittlere Tönung. Die Anzeigen vergleichen den gemessenen Selektionserfolg R mit der
            Vorhersage h²·S. Die Zahlen streuen, denn 200 Falter sind eine kleine Stichprobe.
          </p>
          <ul>
            <li>Stell den Untergrund auf Tönung 80 und lass zwanzig Generationen laufen. Wie weit wandert der Mittelwert, und was wird aus der Streuung?</li>
            <li>Wiederhole das mit Heritabilität 0. Gibt es Selektion? Gibt es Evolution?</li>
            <li>Schalte die Vögel aus. Was geschieht jetzt mit dem Mittelwert?</li>
            <li>Wähle den fleckigen Untergrund. Welche Form der Selektion ist das, und was wird aus dem Histogramm?</li>
            <li>Mach den Untergrund dunkel, warte und mach ihn dann wieder hell, wie in der wirklichen Geschichte des Falters.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche drei Beobachtungen genügen, damit natürliche Selektion folgt?",
        choices: [
          "Mutation, Wanderung und Isolation",
          "Konkurrenz, Räuber-Beute-Beziehung und Parasitismus",
          "Variation, Vererbung und mehr Nachkommen, als überleben können",
          "Bedürfnis, Anstrengung und Vererbung im Leben erworbener Merkmale",
        ],
        answer: 2,
        explain:
          "Unterscheiden sich Individuen, sind die Unterschiede teils erblich und können sich nicht alle fortpflanzen, dann müssen Varianten, die der Fortpflanzung nützen, häufiger werden.",
      },
      {
        q: "Warum wurde die schwarze Form des Birkenspanners im 19. Jahrhundert um Manchester häufig?",
        choices: [
          "Auf rußgeschwärzter Rinde fanden Vögel helle Falter leichter, also hinterließen schwarze mehr Nachkommen",
          "Ruß färbte die Flügel der Falter, und die Färbung wurde an die Jungen vererbt",
          "Die Falter mussten dunkel sein und erzeugten deshalb die passende Mutation",
          "Schwarze Falter sind stärker und vertrieben die hellen aus den Städten",
        ],
        answer: 0,
        explain:
          "Die Mutation war zufällig vorhanden. Geändert hatte sich, welche Form die Vögel am besten sahen. Die Häufigkeit verschob sich über Generationen und verschob sich zurück, als die Luft sauberer wurde.",
      },
      {
        q: "Was bedeutet „Fitness“ in der Evolutionsbiologie?",
        choices: [
          "Körperliche Kraft und Ausdauer eines Individuums im Vergleich zu Rivalen",
          "Fortpflanzungserfolg im Vergleich zu anderen in der Population",
          "Die Fähigkeit, möglichst lange zu überleben",
          "Die Zahl der Mutationen, die ein Individuum trägt",
        ],
        answer: 1,
        explain:
          "Es zählt nur, was weitergegeben wird. Überleben ist nur insoweit wichtig, als es zu Nachkommen führt; ein langes Leben ohne Nachkommen trägt nichts zur nächsten Generation bei.",
      },
      {
        q: "Nach der Dürre von 1977 hatten die Finken von Daphne Major im Mittel höhere Schnäbel. Welche Aussage stimmt?",
        choices: [
          "Jeder Fink bekam während der Dürre durch das tägliche Knacken harter Samen einen höheren Schnabel",
          "Die Finken sahen die Dürre voraus und passten sich rechtzeitig an",
          "Hohe Schnäbel sind immer besser, in jedem Jahr",
          "Vögel mit flachem Schnabel starben häufiger, also verschob sich der Mittelwert der Population",
        ],
        answer: 3,
        explain:
          "Kein Individuum veränderte sich. Die Zusammensetzung der Population änderte sich, weil das Überleben von einem erblichen Merkmal abhing. In nassen Jahren lief die Selektion andersherum.",
      },
      {
        q: "Ein Merkmal steht unter starker Selektion, aber seine Heritabilität ist null. Was geschieht in der nächsten Generation?",
        choices: [
          "Der Mittelwert verschiebt sich binnen einer Generation um die volle Selektionsdifferenz",
          "Der Mittelwert verschiebt sich um die halbe Selektionsdifferenz",
          "Das Merkmal verschwindet aus der Population",
          "Der Mittelwert verschiebt sich nicht, weil die Unterschiede nicht vererbt werden",
        ],
        answer: 3,
        explain:
          "R = h²·S. Mit h² = 0 ist der Selektionserfolg null: Die Überlebenden unterscheiden sich vom Rest, ihre Nachkommen aber nicht.",
      },
    ],
  },

  /* ================================================================ */
  "reading-the-evidence": {
    Theory: () => (
      <>
        <h2>Eine Behauptung, viele Prüfungen</h2>
        <p>
          Die Evolutionstheorie behauptet zweierlei. Erstens: Alle Lebewesen sind durch
          <strong> gemeinsame Abstammung</strong> verwandt; zwei beliebige Arten haben, weit genug
          zurückverfolgt, einen gemeinsamen Vorfahren. Zweitens: Die natürliche Selektion ist die
          Hauptursache der Angepasstheit. Die letzte Lektion behandelte das Zweite. Diese fragt, wie
          man das Erste wissen kann, wo doch niemand zugesehen hat. Die Antwort: Abstammung hinterlässt
          Spuren, an mehreren voneinander unabhängigen Stellen, und die Spuren stimmen überein.
        </p>

        <h2>Fossilien</h2>
        <p>
          Gesteinsschichten liegen in der Reihenfolge, in der sie abgelagert wurden, und ihre Fossilien
          wechseln von Schicht zu Schicht in einer festen Abfolge: Fische vor Amphibien, Amphibien vor
          Reptilien, Reptilien vor Säugetieren und Vögeln. Noch nie wurde ein Kaninchen in Gestein
          gefunden, das älter ist als die ersten Fische. Die radiometrische Datierung gibt den
          Schichten ein Alter.
        </p>
        <p>
          Die gemeinsame Abstammung sagt vorher, dass es Formen gab, die Merkmale zweier Gruppen
          vereinen, und wann. <em>Archaeopteryx</em>, gefunden in etwa 150 Millionen Jahre altem
          bayerischem Plattenkalk, hat Federn und Flügel wie ein Vogel und Zähne, Fingerkrallen und
          einen langen knöchernen Schwanz wie ein kleiner Dinosaurier. Solche Formen heißen
          <strong> Brückentiere</strong> (Mosaikformen). 2004 fand das Team von Neil Shubin in der
          kanadischen Arktis <em>Tiktaalik</em>, nachdem es gezielt in Gestein des passenden Alters,
          etwa 375 Millionen Jahre, nach einem Tier zwischen Fischen und vierbeinigen Wirbeltieren
          gesucht hatte. Es hat Schuppen und Flossen, aber auch einen Hals, Lungen und kräftige Knochen
          in den Flossen, die Oberarm, Unterarm und Handgelenk entsprechen.
        </p>

        <h2>Körperbau: dieselben Teile, anders genutzt</h2>
        <p>
          Der Arm eines Menschen, das Vorderbein einer Katze, die Flosse eines Wals und der Flügel
          einer Fledermaus erfüllen sehr verschiedene Aufgaben und enthalten doch dieselben Knochen in
          derselben Anordnung: einen Oberarmknochen, zwei Unterarmknochen, Handwurzelknochen, fünf
          Fingerstrahlen. Ein Ingenieur, der neu anfinge, würde Flosse und Flügel nicht aus demselben
          Bausatz bauen. Das Erbe eines gemeinsamen Vorfahren erklärt es. Strukturen, die wegen
          gemeinsamer Abstammung übereinstimmen, sind <strong>homolog</strong>.
        </p>
        <p>
          Strukturen, die dieselbe Aufgabe erfüllen, aber unabhängig entstanden sind, sind
          <strong> analog</strong>: der Flügel eines Insekts und der eines Vogels, der stromlinienförmige
          Körper von Hai und Delfin. Sie sind das Ergebnis von Konvergenz und sagen nichts über
          Verwandtschaft.
        </p>
        <p>
          <strong>Rudimente</strong> sind Homologien, die ihre Funktion weitgehend verloren haben. Wale
          tragen kleine Beckenknochen tief in den Flanken, und manche Schlangen haben winzige Reste von
          Hinterbeinen. Als Erbe vierbeiniger Vorfahren ergeben sie Sinn.
        </p>

        <h2>Verbreitung</h2>
        <p>
          Arten sind nicht allein nach dem Klima verteilt. Ozeanischen Inseln fehlen einheimische
          Frösche und Landsäugetiere außer Fledermäusen, auch wo der Lebensraum passen würde, und die
          Arten, die sie haben, ähneln denen des nächsten Festlands und nicht denen ähnlicher Inseln
          anderswo. Australien ist voller Beuteltiere. All das ist zu erwarten, wenn Arten an einem Ort
          aus früheren Arten hervorgehen und sich nur so weit ausbreiten, wie sie reisen können.
        </p>

        <h2>Moleküle</h2>
        <p>
          Alle bekannten Lebewesen speichern ihre Erbinformation in DNA und lesen sie mit demselben
          genetischen Code, mit nur geringen Abweichungen. Schon das weist auf einen einzigen Ursprung.
          Die DNA erlaubt außerdem eine genaue Prüfung. Da sich Mutationen mit der Zeit ansammeln,
          sollten sich zwei Arten, die sich vor Kurzem getrennt haben, an wenigen Stellen
          unterscheiden, und Arten, die sich vor Langem getrennt haben, an vielen. Genau das findet
          man. Die DNA von Mensch und Schimpanse unterscheidet sich an gut 1 % der Positionen, die sich
          gegenüberstellen lassen; die von Mensch und Maus an weit mehr.
        </p>
        <p>
          Entscheidend ist, dass sich ein aus DNA erarbeiteter Stammbaum mit einem vergleichen lässt,
          der früher aus Knochen und Fossilien erarbeitet wurde. Die beiden hätten einander
          widersprechen können, denn sie beruhen auf völlig verschiedenen Daten. In den Hauptästen
          stimmen sie überein. Und da sich viele Änderungen mit ungefähr gleichbleibender Rate
          anhäufen, lässt sich die Zahl der Unterschiede in eine Zeitschätzung umrechnen, die
          <strong> molekulare Uhr</strong>, die mit datierten Fossilien geeicht werden muss und
          Spannen liefert, keine genauen Daten.
        </p>

        <h2>Beobachtung</h2>
        <p>
          Evolution wurde auch direkt gesehen: an den Faltern und Finken der letzten Lektion, an
          Bakterien, die resistent werden, und an Laborlinien, die über Zehntausende Generationen
          gehalten wurden.
        </p>

        <div className="callout note">
          <span className="co-title">Menschen und Menschenaffen</span>
          <p>
            Der Mensch stammt nicht vom Schimpansen ab und von keinem heute lebenden Affen. Mensch und
            Schimpanse haben einen gemeinsamen Vorfahren, der vor ungefähr sechs bis sieben Millionen
            Jahren lebte und keines von beiden war. Seither haben sich beide Linien weiter verändert.
            Schimpansen sind unsere Vettern, nicht unsere Großeltern. Dasselbe gilt für jedes Paar
            lebender Arten: Sie sind Zweigspitzen des Baums, und die Vorfahren sitzen an den Gabelungen.
          </p>
        </div>
        <div className="callout note">
          <span className="co-title">Was &bdquo;Theorie&ldquo; bedeutet</span>
          <p>
            Im Alltag ist eine Theorie eine Vermutung. In der Wissenschaft ist sie eine geprüfte
            Erklärung, die viele Beobachtungen verbindet, wie die Atomtheorie oder die Theorie der
            Plattentektonik. An den Einzelheiten der Evolution wird weiter geforscht: Raten, das
            Gewicht verschiedener Mechanismen, die genaue Reihenfolge mancher Verzweigungen. Dass
            Lebewesen durch Abstammung verwandt sind, ist so gut belegt wie irgendetwas in der Biologie.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Baum aus Unterschieden",
      intro: (
        <>
          <p>
            Fünf Wirbeltiere und von jedem ein Stück DNA. Die Sequenzen sind <em>simuliert</em>, nicht
            echt: Das Labor kopiert eine zufällige Ausgangssequenz den anerkannten Stammbaum hinab und
            lässt jede Stelle mit gleichbleibender Rate mutieren, sodass du siehst, was die Methode
            leistet, wenn die wahre Geschichte bekannt ist. Wähle zwei Arten, um zu sehen, wo sie sich
            unterscheiden. Aus allen zehn Vergleichen baut das Labor einen Baum, indem es stets die
            ähnlichsten Gruppen verbindet, und stellt ihn neben den aus Fossilien datierten Baum. Die
            Aufspaltungszeiten sind gerundete veröffentlichte Schätzwerte.
          </p>
          <ul>
            <li>Welches Paar unterscheidet sich am wenigsten, welches am meisten? Passt das zu dem, was du über die Tiere weißt?</li>
            <li>Das Labor beginnt mit 2.000 Stellen, und die Anzeige bestätigt, dass der Sequenzbaum sich in derselben Reihenfolge verzweigt wie der Fossilbaum. Versuch es jetzt mit nur 200 Stellen. Welches Tier landet am falschen Ast?</li>
            <li>Zieh mit 40 oder 200 Stellen mehrmals neue Sequenzen. Wie oft kommt der Baum falsch heraus?</li>
            <li>Geh zurück zu 2.000 Stellen und zieh wieder neue Sequenzen. Was ändert sich, und warum helfen mehr Daten?</li>
            <li>Vergleiche die Schätzung der Uhr für Mensch und Maus mit den 90 Millionen Jahren, mit denen die Daten erzeugt wurden. Wie weit liegt sie bei jeder Sequenzlänge daneben?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum gelten der Arm des Menschen, die Flosse des Wals und der Flügel der Fledermaus als homolog?",
        choices: [
          "Sie haben denselben Knochenbauplan, ererbt von einem gemeinsamen Vorfahren",
          "Sie erfüllen bei allen drei Tieren dieselbe Funktion",
          "Sie sehen von außen in Größe und Form gleich aus",
          "Sie entstanden unabhängig voneinander als Antwort auf ähnliche Umgebungen und Bedürfnisse",
        ],
        answer: 0,
        explain:
          "Homologie betrifft den gemeinsamen Ursprung, nicht die gemeinsame Funktion. Derselbe Satz Knochen wurde zum Greifen, Schwimmen und Fliegen umgeformt.",
      },
      {
        q: "Was machte die Entdeckung von Tiktaalik zu einer bestandenen Prüfung der gemeinsamen Abstammung?",
        choices: [
          "Er wurde zufällig in Gestein gefunden, in dem niemand Fossilien erwartete",
          "Er bewies, dass sich Fische binnen eines Lebens in Amphibien verwandelten",
          "Er ist der direkte Vorfahr aller heute an Land lebenden Tiere",
          "Forschende sagten das Alter des Gesteins vorher, in dem eine solche Form liegen sollte, suchten dort und fanden sie",
        ],
        answer: 3,
        explain:
          "Die Theorie sagte, wann ein fischähnliches Tier mit gliedmaßenartigen Flossen gelebt haben sollte. Gestein dieses Alters wurde abgesucht, und das Tier war da. Ob es ein direkter Vorfahr oder ein naher Seitenzweig ist, lässt sich nicht sagen.",
      },
      {
        q: "Die Flügel eines Schmetterlings und die Flügel eines Vogels sind …",
        choices: [
          "homolog, weil beide zum Fliegen durch die Luft dienen",
          "Rudimente, weil beide dünn und leicht sind",
          "analog: dieselbe Funktion, unabhängig entstanden",
          "ein Beleg dafür, dass Vögel von Insekten abstammen",
        ],
        answer: 2,
        explain:
          "Die beiden Flügel bestehen aus ganz verschiedenen Teilen und entstanden getrennt. Gleiche Funktion ohne gemeinsamen Ursprung ist Analogie, ein Ergebnis von Konvergenz.",
      },
      {
        q: "Warum ist es ein starker Beleg, dass Stammbäume aus DNA und aus Fossilien übereinstimmen?",
        choices: [
          "Weil die DNA aus den Fossilien selbst gewonnen wird",
          "Weil es unabhängige Arten von Daten sind, die einander hätten widersprechen können",
          "Weil beide von denselben Forschenden erarbeitet wurden",
          "Weil die DNA-Bäume nachträglich so lange angepasst wurden, bis sie zu den Fossilbäumen passten",
        ],
        answer: 1,
        explain:
          "Knochen im Gestein und Sequenzen in lebenden Zellen sind unverbundene Quellen. Gäbe es keine Abstammung, hätten sie keinen Grund, dieselbe Verzweigungsfolge zu liefern.",
      },
      {
        q: "Welche Aussage über Mensch und Schimpanse stimmt?",
        choices: [
          "Der Mensch stammt vom Schimpansen ab",
          "Der Schimpanse stammt von frühen Menschen ab",
          "Beide stammen von einem gemeinsamen Vorfahren ab, der weder Mensch noch Schimpanse war",
          "Die beiden sind nicht verwandt und ähneln sich nur durch Konvergenz in ähnlichen Lebensräumen",
        ],
        answer: 2,
        explain:
          "Die Linien trennten sich vor ungefähr sechs bis sieben Millionen Jahren, und beide haben sich seither verändert. Lebende Arten sind einander Vettern, nie Vorfahren.",
      },
    ],
  },

  /* ================================================================ */
  "patch-survey": {
    Theory: () => (
      <>
        <h2>Die Aufgabe</h2>
        <p>
          Die Ökologie begann damit, dass Menschen einen Ort genau ansahen. In diesem Abschlussprojekt
          vergleichst du zwei kleine Flächen, die sich in einer offensichtlichen Hinsicht unterscheiden:
          gemähter Rasen und eine ungemähte Ecke, die sonnige und die schattige Seite einer Hecke, ein
          Trampelpfad und der Saum daneben. Du misst die Bedingungen, erfasst die Lebewesen und
          entscheidest dann, ob deine Daten eine Aussage über den Unterschied stützen. Du brauchst ein
          Maßband, je Fläche vier Pflöcke und Schnur, ein Notizbuch, wenn vorhanden ein Thermometer,
          eine Lupe und eine Handykamera. Rechne mit zwei oder drei Terminen von etwa einer Stunde.
        </p>

        <div className="callout warn">
          <span className="co-title">Sicherheit und Rücksicht auf den Ort</span>
          <ul>
            <li>Bitte die Eigentümer um Erlaubnis, bevor du auf einem Grundstück arbeitest, das nicht deiner Familie gehört. In Naturschutzgebieten brauchen Erhebungen eine Genehmigung: Wähle einen anderen Ort.</li>
            <li>Probiere keine Pflanzen, Beeren oder Pilze, und fass Pilze oder Pflanzen, die du nicht benennen kannst, nicht mit bloßen Händen an; mehrere häufige Arten sind giftig oder reizen die Haut.</li>
            <li>Trag in Zeckengebieten lange Hosen, die in den Socken stecken, such danach Haut und Kleidung ab und entferne jede Zecke umgehend.</li>
            <li>Wasch dir die Hände, wenn du fertig bist, und vor dem Essen.</li>
            <li>An Teich, Bach oder Graben arbeitest du nur, wenn ein Erwachsener dabei ist.</li>
            <li>Lass Nester, Baue und geschützte Arten in Ruhe; beobachte aus der Entfernung und sammle nichts. Sieh dir Kleintiere an Ort und Stelle an oder ein paar Minuten im Glas, und setz sie dorthin zurück, wo du sie gefunden hast.</li>
            <li>Verlass den Ort, wie du ihn vorgefunden hast: Dreh Steine und Holz zurück, nimm Pflöcke und Schnur mit nach Hause.</li>
          </ul>
        </div>

        <h2>Schritt 1: abstecken und beschreiben</h2>
        <p>
          Stecke in jedem deiner beiden Lebensräume mit Pflöcken und Schnur ein Quadrat von 1 m × 1 m
          ab. Erst die feste Fläche macht die beiden vergleichbar. Skizziere jede Fläche und notiere
          die abiotischen Faktoren, die du einschätzen kannst: Stunden direkter Sonne, Temperatur an
          der Bodenoberfläche, ob der Boden trocken, feucht oder nass ist, wenn du einen Finger
          hineindrückst, wie fest er ist, die Hangneigung. Erhebe die Werte beider Flächen innerhalb
          derselben halben Stunde.
        </p>

        <h2>Schritt 2: die Pflanzen erfassen</h2>
        <p>
          Liste für jede Fläche die Pflanzensorten auf, die du unterscheiden kannst. Die
          wissenschaftlichen Namen brauchst du nicht; &bdquo;Gras mit breiten Blättern&ldquo; und
          &bdquo;kleiner gelber Korbblütler&ldquo; genügen, solange du jedes Mal dieselbe Bezeichnung
          verwendest, und mit einem Foto zu jeder Bezeichnung kannst du den Namen später nachschlagen.
          Schätze, welchen Anteil des Quadrats jede Sorte bedeckt, auf 10 % genau. Notiere auch den
          Anteil des offenen Bodens.
        </p>

        <h2>Schritt 3: die Tiere erfassen</h2>
        <p>
          Setz dich zehn Minuten still neben jede Fläche und führe eine Strichliste über jedes Tier,
          das du darauf siehst, nach Gruppen: Ameisen, Käfer, Spinnen, Asseln, Schnecken, Fliegen,
          Bienen und Wespen, Regenwürmer und so weiter. Such die Fläche dann weitere zehn Minuten von
          Hand ab, unter Blättern und an der Bodenoberfläche, und ergänze die Liste. Gleiche Zeit für
          beide Flächen ist unerlässlich: Wie viele Tiere du findest, hängt davon ab, wie lange du
          suchst.
        </p>

        <h2>Schritt 4: die Vielfalt berechnen</h2>
        <p>
          Zwei Maße beschreiben deine Strichlisten. Der <strong>Artenreichtum</strong> ist die Zahl der
          gefundenen Gruppen. Der <strong>Simpson-Index der Diversität</strong> berücksichtigt
          zusätzlich, wie gleichmäßig sich die Individuen auf die Gruppen verteilen:
        </p>
        <div className="formula">
          1 − D = 1 − Σ n(n − 1) / (N(N − 1))
          <span className="note">n: gezählte Tiere einer Gruppe; N: Gesamtzahl der gezählten Tiere; Σ: Summe über alle Gruppen. Das Ergebnis liegt zwischen 0 (alles gehört zu einer Gruppe) und fast 1 (viele Gruppen, gleichmäßig vertreten)</span>
        </div>
        <p>
          Er ist die Wahrscheinlichkeit, dass zwei zufällig aus deiner Liste gezogene Tiere zu
          verschiedenen Gruppen gehören. Das Übungslabor unten rechnet mit, damit du deine eigene Rechnung
          prüfen kannst. Die Aufbaueinheit zur Artenvielfalt kommt auf diesen Index und seine
          Verwandten zurück.
        </p>

        <h2>Schritt 5: das Nahrungsnetz zeichnen</h2>
        <p>
          Ordne die Lebewesen einer Fläche auf einem Blatt nach Trophieebenen an: Pflanzen unten,
          Pflanzenfresser darüber, Räuber oben, Destruenten an der Seite. Zeichne einen Pfeil von jeder
          Nahrung zu ihrem Konsumenten, wo du das Fressen gesehen hast oder nachschlagen kannst.
          Zeichne Verbindungen, die du nur vermutest, gestrichelt; diese Ehrlichkeit gehört zur
          Arbeit.
        </p>

        <h2>Schritt 6: vorsichtig schließen</h2>
        <p>
          Vergleiche die beiden Flächen. Welche ist reicher, welche gleichmäßiger besetzt? Welcher
          abiotische Faktor unterscheidet sich am stärksten, und könnte er den Unterschied erklären?
          Nenne dann die Grenzen. Zwei Flächen sind ein einziger Vergleich, und aus ihnen allein
          kannst du nicht ablesen, ob der Unterschied am Mähen liegt oder an etwas anderem, das sich
          zufällig ebenfalls unterscheidet. Schreib auf, welche weiteren Flächen du bräuchtest, um
          sicherer zu sein.
        </p>
      </>
    ),
    lab: {
      title: "Diversitätsrechner",
      intro: (
        <>
          <p>
            Übung für die Rechnung in Schritt 4. Stell ein, wie viele Tiere du von jeder der fünf
            Gruppen gezählt hast, oder lade eines der beiden Beispiele. Das Labor berechnet den
            Artenreichtum, die Wahrscheinlichkeit, dass zwei zufällig gezogene Tiere zur selben Sorte
            gehören, den Simpson-Index der Diversität und die &bdquo;effektive Zahl&ldquo; der Sorten:
            wie viele gleich häufige Sorten denselben Index ergäben.
          </p>
          <ul>
            <li>Lade die gleichmäßige Gemeinschaft und dann die mit einer vorherrschenden Sorte. Beide haben fünf Sorten und 55 Tiere. Wie unterscheiden sich die Indizes?</li>
            <li>Setz, ausgehend von der gleichmäßigen Gemeinschaft, eine Sorte auf null. Was wird aus Artenreichtum und Index?</li>
            <li>Finde eine Zählung mit fünf Sorten, deren Index niedriger ist als der einer gleichmäßigen Zählung mit drei Sorten.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "permission", text: "Wähle zwei gegensätzliche Lebensräume nahe beieinander und hol die Erlaubnis der Eigentümer ein." },
      { id: "safety", text: "Halte die Sicherheitsregeln ein: nichts probieren, unbekannte Pflanzen und Pilze nicht mit bloßen Händen anfassen, auf Zecken absuchen, danach Hände waschen und am Wasser einen Erwachsenen dabeihaben." },
      { id: "plots", text: "Stecke in jedem Lebensraum mit Pflöcken und Schnur ein Quadrat von 1 m × 1 m ab und skizziere beide Flächen." },
      { id: "abiotic", text: "Halte Sonne, Temperatur an der Bodenoberfläche, Bodenfeuchte und Bodenfestigkeit für beide Flächen innerhalb derselben halben Stunde fest." },
      { id: "plants", text: "Liste die Pflanzensorten jeder Fläche mit je einem Foto auf und schätze die Deckung jeder Sorte und des offenen Bodens auf 10 % genau." },
      { id: "animals", text: "Führe für jede Fläche eine Strichliste der Tiere nach Gruppen: zehn Minuten stilles Beobachten und zehn Minuten vorsichtiges Absuchen je Fläche, und setz jedes Tier dorthin zurück, wo es war." },
      { id: "diversity", text: "Berechne Artenreichtum und Simpson-Index der Diversität für die Tierliste jeder Fläche." },
      { id: "food-web", text: "Zeichne für eine Fläche ein Nahrungsnetz mit mindestens acht Lebewesen auf drei Trophieebenen plus Destruenten, vermutete Verbindungen gestrichelt." },
      { id: "conclusion", text: "Schreib einen Absatz, der die Flächen vergleicht, den abiotischen Faktor nennt, den du für den wichtigsten hältst, und festhält, was deine zwei Flächen nicht beweisen können." },
      { id: "leave-as-found", text: "Entferne Pflöcke und Schnur, dreh Steine und Holz zurück und verlass beide Flächen, wie du sie vorgefunden hast." },
    ],
  },
};

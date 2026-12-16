import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "the-building-on-the-hill": {
    Theory: () => (
      <>
        <div className="callout note">
          <span className="co-title">Ein inoffizieller Rundgang</span>
          <p>
            Zenith Academy ist ein unabhängiger Lernkurs. Er steht in keiner Verbindung zum Griffith
            Observatory, zur Stadt Los Angeles oder zur Griffith Observatory Foundation und wird von
            ihnen nicht unterstützt. Was er über das Gebäude sagt, stammt aus Lexikonartikeln, jede
            Zeichnung ist ein eigenes Schema, und jedes „Exponat“ hier ist unsere eigene Simulation
            der Idee, keine Kopie des echten Objekts. Wenn du einen Besuch planst, sieh vorher auf
            der Website der Sternwarte nach.
          </p>
        </div>

        <h2>Du stehst auf dem Rasen vor dem Haus</h2>
        <p>
          Die Sternwarte liegt am Südhang des Mount Hollywood im Griffith Park, über dem Becken von
          Los Angeles. Unterhalb des Hügels liegt die Stadt; vor dir steht ein Gebäude mit drei
          Kuppeln, einer großen in der Mitte und je einer kleineren an den Enden. Zwischen dir und
          dem Eingang erhebt sich ein hohes Denkmal aus Beton.
        </p>

        <h2>Eine Sternwarte für alle</h2>
        <p>
          1896 schenkte Griffith J. Griffith der Stadt Los Angeles das Land, aus dem der Griffith
          Park wurde, und in seinem Testament hinterließ er Geld für eine Sternwarte, eine
          Ausstellungshalle und ein Planetarium darauf. Seine Idee widersprach der Gewohnheit der
          Zeit, Sternwarten auf abgelegene Berge zu stellen und Forschern vorzubehalten: Diese
          sollte die Astronomie der Öffentlichkeit zugänglich machen. Das Haus wurde am 14. Mai 1935
          eröffnet, und seinem Testament gemäß ist der Eintritt seither frei. Von 2002 bis 2006 war
          es geschlossen, wurde restauriert und unterirdisch erweitert; die untere Ebene, die du am
          Ende dieses Rundgangs erreichst, stammt aus dieser Zeit.
        </p>

        <h2>Sechs Astronomen und eine Kugel aus Ringen</h2>
        <p>
          Das <strong>Astronomen-Denkmal</strong> wurde 1934 fertig, etwa ein halbes Jahr vor der Eröffnung des Gebäudes,
          als öffentliches Kunstprojekt des New Deal. Sechs Künstler aus der Gegend arbeiteten
          daran, und es ehrt sechs Astronomen: <strong>Hipparch</strong>, der die Sterne
          katalogisierte und entdeckte, dass sich das Gradnetz des Himmels langsam verschiebt;
          <strong> Kopernikus</strong>, der die Sonne in die Mitte setzte; <strong>Galilei</strong>,
          der ein Fernrohr auf den Himmel richtete; <strong>Kepler</strong>, der die wahre Form der
          Bahnen fand; <strong>Newton</strong>, der sie mit der Schwerkraft erklärte; und
          <strong> Herschel</strong>, der den Uranus entdeckte und die Milchstraße vermaß. Obenauf
          sitzt eine <strong>Armillarsphäre</strong> (die ursprüngliche war aus Beton; 1991 wurde sie
          durch eine aus Bronze ersetzt).
        </p>

        <h2>Was eine Armillarsphäre zeigt</h2>
        <p>
          Eine Armillarsphäre ist ein Modell des Himmels aus Ringen (lateinisch <em>armilla</em>,
          Armreif). Man denkt sich selbst in die Mitte. Die Ringe sind die Großkreise, mit denen sich
          Astronomen zurechtfinden:
        </p>
        <ul>
          <li>der <strong>Horizont</strong>, wo Himmel und Erde sich treffen;</li>
          <li>der <strong>Meridian</strong>, von Norden über den Punkt senkrecht über dir (den <strong>Zenit</strong>) nach Süden;</li>
          <li>der <strong>Himmelsäquator</strong>, der Kreis am Himmel über dem Äquator der Erde;</li>
          <li>die <strong>Polachse</strong>, um die sich der ganze Himmel einmal am Tag zu drehen scheint;</li>
          <li>die <strong>Ekliptik</strong>, der jährliche Weg der Sonne zwischen den Sternen, um 23,4° gegen den Äquator geneigt.</li>
        </ul>
        <p>
          Zwei davon hängen davon ab, wo du stehst. Der Himmelspol steht um einen Winkel über dem
          Horizont, der deiner geografischen Breite gleich ist, und der Himmelsäquator schneidet den
          Meridian in der Höhe 90° minus Breite.
        </p>
        <div className="formula">
          Polhöhe = geografische Breite
          <span className="note">in Los Angeles, 34° nördlicher Breite, steht der Pol 34° über dem Nordhorizont</span>
        </div>
        <p>
          Auf diesem Bild ruht alles Weitere in diesem Kurs: Die Bahnen von Sonne und Sternen, die
          Jahreszeiten, die Montierung eines Fernrohrs und die Mechanik eines Planetariums sind
          diese Kugel in anderer Gestalt.
        </p>
      </>
    ),
    lab: {
      title: "Dreh die Armillarsphäre",
      intro: (
        <>
          <p>
            Das ist unser eigenes Modell einer Armillarsphäre, keine Kopie der Kugel auf dem Denkmal.
            Links siehst du sie von außen; zieh seitwärts (oder nimm den Regler), um um sie
            herumzugehen. Rechts ist ein Schnitt entlang des Meridians.
          </p>
          <ul>
            <li>Stell die Breite auf 34° und lies die Polhöhe ab. Probier dann den Äquator und den Nordpol. Was geschieht jeweils mit dem Himmelsäquator?</li>
            <li>Dreh die Kugel einmal durch 24 Stunden Sternzeit. Welche Ringe bewegen sich, welche bleiben stehen?</li>
            <li>Schieb das Datum von Juni auf Dezember. Wie ändert sich die Mittagshöhe der Sonne, und zwischen welchen beiden gestrichelten Linien bleibt sie?</li>
            <li>Geh nach Sydney. Welcher Pol steht jetzt über dem Horizont, und in welcher Richtung steht die Sonne mittags?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was war am Plan für diese Sternwarte ungewöhnlich, als er entstand?",
        choices: [
          "Sie sollte das größte Fernrohr der Welt bekommen",
          "Sie war für die Öffentlichkeit gedacht und nicht nur für Forscher",
          "Sie sollte ganz ohne Fernrohr gebaut werden",
          "Sie wurde auf einen abgelegenen Berg gestellt, fern jeder Stadt und für Besucher geschlossen",
        ],
        answer: 1,
        explain: "Der Stifter wollte die Astronomie allen zugänglich machen, zu einer Zeit, als man Sternwarten für Forscher auf abgelegene Berge baute.",
      },
      {
        q: "Wie hoch steht der Himmelsnordpol bei 52° nördlicher Breite über dem Horizont?",
        choices: ["38°", "90°", "23,4°", "52°"],
        answer: 3,
        explain: "Die Polhöhe ist gleich der geografischen Breite des Beobachters.",
      },
      {
        q: "Welcher Ring einer Armillarsphäre markiert den jährlichen Weg der Sonne zwischen den Sternen?",
        choices: ["Die Ekliptik", "Der Meridian", "Der Horizont", "Der Himmelsäquator"],
        answer: 0,
        explain: "Die Ekliptik ist die Jahresbahn der Sonne. Sie ist um 23,4° gegen den Himmelsäquator geneigt.",
      },
      {
        q: "Wo steht am Äquator der Erde der Himmelsäquator?",
        choices: [
          "Er liegt auf dem Horizont",
          "Er ist von dort nicht zu sehen",
          "Er geht von Ost nach West durch den Zenit",
          "Er umkreist den Himmelspol in einer gleichbleibenden Höhe von 23,4°",
        ],
        answer: 2,
        explain: "Bei 0° Breite schneidet der Himmelsäquator den Meridian in 90° − 0° = 90° Höhe, genau über dem Kopf.",
      },
      {
        q: "Welcher der sechs Astronomen auf dem Denkmal erklärte die Bahnen der Planeten mit der Schwerkraft?",
        choices: ["Hipparch", "Newton", "Herschel", "Kopernikus"],
        answer: 1,
        explain: "Kepler beschrieb die Form der Bahnen; Newton zeigte, dass die Schwerkraft sie erklärt.",
      },
    ],
  },

  /* ================================================================ */
  "foucault-pendulum": {
    Theory: () => (
      <>
        <h2>Du stehst am Geländer in der Rotunde</h2>
        <p>
          Drinnen kommst du in eine runde Halle unter bemalten Wänden, in der langsam ein Pendel hin und her schwingt. Es war das erste Exponat, dem die Besucher
          begegneten, als das Haus 1935 eröffnet wurde, und es ist aus einem einzigen Grund da: um
          zu zeigen, dass sich die Erde dreht.
        </p>

        <h2>Der Versuch von 1851</h2>
        <p>
          1851 hängte der französische Physiker Léon Foucault eine 28 Kilogramm schwere Kugel an
          einem 67 Meter langen Draht in die Kuppel des Panthéon in Paris. Im Lauf der Stunden
          drehte sich die Linie, entlang der die Kugel schwang, langsam gegen den Boden. Nichts
          schob sie zur Seite. Es war der erste einfache, direkte Beleg für die Drehung der Erde,
          sichtbar für jeden im Raum.
        </p>

        <h2>Warum sich die Schwingung gegen den Boden dreht</h2>
        <p>
          Stell dir das Pendel am Nordpol vor. Schwingt es einmal, wirken nur noch die Schwerkraft
          und der Zug des Drahts, und beide liegen in der Schwingungsebene. Die Ebene bleibt also
          gegenüber den Sternen fest, und die Erde dreht sich in einem Sterntag (23&nbsp;h 56&nbsp;min) einmal
          darunter hindurch. Wer auf dem Boden steht, sieht stattdessen die Schwingung sich drehen,
          im Uhrzeigersinn, einen vollen Kreis am Tag.
        </p>
        <p>
          Am Äquator dreht sich der Boden überhaupt nicht um die Senkrechte; er wird nur seitwärts
          mitgeführt. Die Pendelebene behält ihre Richtung gegenüber dem Boden für immer. Dazwischen
          ist nur ein Teil der Erddrehung eine Drehung des Bodens um die Senkrechte. Dieser Teil ist
          der Sinus der Breite.
        </p>
        <div className="formula">
          Drehung der Schwingungsebene = 360° × sin(Breite) pro Sterntag
          <span className="note">von oben gesehen auf der Nordhalbkugel im Uhrzeigersinn, auf der Südhalbkugel gegen den Uhrzeigersinn</span>
        </div>
        <p>
          Los Angeles liegt auf 34,1° nördlicher Breite, und sin 34,1° = 0,561. In einem Sterntag
          dreht sich die Ebene also um 360° × 0,561 = 202°, das sind etwa 8,4° in der Stunde. Ein
          voller Kreis dauert 23,93&nbsp;h ÷ 0,561, knapp <strong>42,7 Stunden</strong>.
        </p>

        <h2>Die Stifte</h2>
        <p>
          Acht Grad in der Stunde sind zu langsam, um die Drehung mit bloßem Auge zu verfolgen. Manche Museen machen es mit einem Kranz
          kleiner Stifte rund um das Pendel sichtbar: Während die Ebene weiterwandert, erreicht die
          Kugel den nächsten Stift und stößt ihn um. Die Reihe der gefallenen Stifte hält fest, wie
          weit sich das Gebäude gedreht hat.
        </p>
        <div className="callout note">
          <span className="co-title">Was ein echtes Pendel braucht</span>
          <p>
            Der Luftwiderstand brächte jedes Pendel in wenigen Stunden zum Stehen, deshalb bekommen viele Museumspendel bei jeder Schwingung im Takt einen kleinen magnetischen Schubs; andere werden einfach von Zeit zu Zeit neu angestoßen. Der Draht
            muss in alle Richtungen gleich frei schwingen können, und der Start muss sauber sein,
            ohne seitlichen Stoß: Ein Pendel, das in einer schmalen Ellipse schwingt, dreht sich von
            selbst, aus Gründen, die nichts mit der Erde zu tun haben. Unser Modell lässt diese
            Schwierigkeiten weg und zeigt das ideale Ergebnis.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Lass die Erde unter dem Pendel wegdrehen",
      intro: (
        <>
          <p>
            Unser Modellpendel schwingt über einem Boden mit 48 Stiften. Das Hin und Her der Kugel
            ist in einem Tempo gezeichnet, dem das Auge folgen kann; die Uhr für die Drehung der
            Schwingungsebene läuft im Zeitraffer. Im Modell gilt die exakte Regel für kleine
            Ausschläge.
          </p>
          <ul>
            <li>Beginne in Los Angeles und lass das Pendel schwingen. Um wie viel Grad hat sich die Ebene nach 12 Stunden gedreht? Nach welcher Zeit liegen alle Stifte?</li>
            <li>Geh zum Nordpol. Wie lange dauert dort eine volle Drehung, und warum sind es nicht genau 24 Stunden?</li>
            <li>Probier den Äquator. Was tun die Stifte?</li>
            <li>Vergleiche Los Angeles mit Sydney, das fast so weit südlich liegt wie Los Angeles nördlich.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was zeigt ein Foucaultsches Pendel?",
        choices: [
          "Dass die Erde um die Sonne läuft",
          "Dass die Schwerkraft am Äquator schwächer ist",
          "Dass sich die Erde um ihre Achse dreht",
          "Dass der Mond an den Ozeanen zieht",
        ],
        answer: 2,
        explain: "Die Schwingungsebene behält ihre Richtung, während sich der Boden mit der Erde dreht.",
      },
      {
        q: "Wo auf der Erde dreht sich die Schwingungsebene eines Foucaultschen Pendels gar nicht gegen den Boden?",
        choices: ["Am Äquator", "Am Nordpol", "Auf 45° Breite", "Auf dem Nullmeridian"],
        answer: 0,
        explain: "sin 0° = 0: Am Äquator dreht sich der Boden nicht um die Senkrechte.",
      },
      {
        q: "Am Nordpol dreht sich die Schwingungsebene in einem Sterntag einmal ganz. Warum dauert dieselbe Drehung in Los Angeles länger?",
        choices: [
          "Weil der Draht dort kürzer ist",
          "Weil sich die Erde selbst auf dieser Breite langsamer dreht, als sie es an den Polen tut",
          "Weil die Luft nahe dem Meeresspiegel dichter ist",
          "Weil dort nur ein Teil der Erddrehung den Boden um die Senkrechte dreht",
        ],
        answer: 3,
        explain: "Der Anteil ist sin(Breite): 0,56 für Los Angeles, eine volle Drehung dauert also etwa 42,7 Stunden.",
      },
      {
        q: "In welche Richtung dreht sich die Schwingungsebene auf der Südhalbkugel, von oben gesehen?",
        choices: ["Im Uhrzeigersinn", "Gegen den Uhrzeigersinn", "Sie dreht sich nicht", "Sie wechselt täglich die Richtung"],
        answer: 1,
        explain: "Der Sinus einer südlichen Breite ist negativ: Die Drehung läuft andersherum als im Norden.",
      },
      {
        q: "Warum stellen manche Museen einen Kranz von Stiften um das Pendel?",
        choices: [
          "Die Stifte verhindern, dass die Kugel zu weit ausschwingt",
          "Die Stifte geben der Kugel bei jeder Schwingung einen Stoß",
          "Die fallenden Stifte machen die langsame Drehung sichtbar",
          "Die Stifte messen, wie schwer die Kugel ist",
        ],
        answer: 2,
        explain: "Ein paar Grad pro Stunde sieht man nicht direkt; einen Stift, der alle paar Minuten fällt, schon.",
      },
    ],
    problems: [
      {
        prompt: "Ein Foucaultsches Pendel hängt auf 30° nördlicher Breite. Um wie viel Grad dreht sich seine Schwingungsebene in einem Sterntag?",
        answer: 180,
        unit: "°",
        hint: "360° × sin(Breite); sin 30° = 0,5.",
        explain: "360° × 0,5 = 180° pro Sterntag.",
      },
      {
        prompt: "Wie viele Stunden braucht die Schwingungsebene dieses Pendels (Breite 30°) für eine volle Drehung? Rechne mit einem Sterntag von 23,93\u00a0h.",
        answer: 47.86,
        unit: "h",
        hint: "Teile den Sterntag durch sin(Breite).",
        explain: "23,93\u00a0h ÷ 0,5 = 47,86\u00a0h, fast zwei Tage.",
      },
      {
        prompt: "In Los Angeles (sin 34,1° = 0,561) dreht sich die Ebene in 23,93 Stunden um 360° × 0,561. Wie viel Grad sind das pro Stunde?",
        answer: 8.44,
        unit: "°/h",
        hint: "Erst 360 × 0,561, dann durch 23,93 teilen.",
        explain: "360° × 0,561 = 202°; 202° ÷ 23,93\u00a0h = 8,44° pro Stunde.",
      },
    ],
  },

  /* ================================================================ */
  "the-rotunda-ceiling": {
    Theory: () => (
      <>
        <h2>Du stehst unter der Kuppel der Rotunde und schaust nach oben</h2>
        <p>
          Die Decke und die oberen Wände der zentralen Rotunde tragen Wandbilder des Malers Hugo
          Ballin, die inzwischen restauriert wurden. Ein Werkverzeichnis nennt hier ein Wandbild mit
          dem Titel <em>The March of Science Through the Ages</em>. Dieser Kurs beschreibt die
          Gemälde nicht und bildet sie nicht ab. Er nimmt die Frage auf, die eine solche Decke
          stellt: Was sahen Menschen am Himmel, bevor es Fernrohre gab, und wie viel davon ist noch
          in Gebrauch? (In der Rotunde gibt es außerdem eine kleine Ausstellung über Griffith J.
          Griffith, dessen Stiftung du auf dem Rasen kennengelernt hast.)
        </p>

        <h2>Sternbilder: eine Karte aus Geschichten</h2>
        <p>
          Ein <strong>Sternbild</strong> war anfangs eine Figur aus hellen Sternen, ein Jäger, ein
          Bär, ein Skorpion, mit einer Geschichte dazu, damit man sie sich merken konnte. Die Sterne
          einer Figur sind im Raum meist keine Nachbarn; sie liegen nur in derselben Richtung. Heute
          bedeutet das Wort etwas Nüchterneres: Die Astronomen haben den ganzen Himmel in 88 Gebiete
          mit festen Grenzen geteilt, und jeder Stern gehört zu genau einem davon. Die alten Figuren
          leben als Namen dieser Gebiete weiter.
        </p>

        <h2>Wanderer mit Götternamen</h2>
        <p>
          Fünf Lichtpunkte ziehen zwischen den Fixsternen umher und funkeln kaum: Merkur, Venus,
          Mars, Jupiter und Saturn. Die Griechen nannten sie <em>planetes</em>, Wanderer, und die
          Namen, die wir benutzen, sind die römischer Götter. Mit Sonne und Mond waren es sieben
          bewegliche Lichter, und nach ihnen sind in vielen Sprachen die sieben Wochentage benannt.
        </p>

        <h2>Der Tierkreis</h2>
        <p>
          Sonne, Mond und Planeten halten sich alle nahe an einen Kreis am Himmel, die
          <strong> Ekliptik</strong>. Die Sternbilder an ihr entlang bilden den
          <strong> Tierkreis</strong>. Von der bewegten Erde aus gesehen scheint die Sonne einmal im
          Jahr durch sie hindurchzuziehen: Am Tag sehen wir die Sterne hinter ihr nicht, aber wir
          wissen, wo sie steht.
        </p>
        <p>
          Um 400 v.&nbsp;Chr. teilten babylonische Astronomen die Ekliptik in zwölf gleiche <strong>Zeichen</strong> von je 30° und benannten sie nach Sternbildern, die an ihr liegen. In der heute gebräuchlichen Form werden die Zeichen von dem Punkt aus gezählt, an dem die Sonne zur Tagundnachtgleiche im März steht. Die Zeichen sind ein
          Maßstab, und sie sind bis heute der Maßstab der Astrologie.
        </p>

        <h2>Warum dein Zeichen nicht dein Sternbild ist</h2>
        <p>
          Zweierlei hat sich zwischen die Zeichen und die Sterne geschoben. Erstens sind die echten
          Sternbilder sehr ungleich groß, und die Ekliptik durchquert dreizehn von ihnen: Zwischen
          Skorpion und Schütze läuft sie durch den <strong>Schlangenträger</strong> (Ophiuchus).
          Zweitens schwenkt die Erdachse langsam herum wie die eines Kreisels, ein Umlauf in etwa
          25.800 Jahren. Diese <strong>Präzession</strong>, von Hipparch entdeckt, lässt den
          Frühlingspunkt auf der Ekliptik rückwärts wandern, um 1° in etwa 72 Jahren. Weil die
          Zeichen vom Frühlingspunkt aus gezählt werden, sind sie seit der Antike um etwa 30° gegen
          die Sterne verrutscht: fast ein ganzes Zeichen.
        </p>
        <div className="callout note">
          <span className="co-title">Astronomie und Astrologie</span>
          <p>
            Die Astrologie behauptet, die Stellung von Sonne und Planeten bei der Geburt präge
            Charakter und Zukunft eines Menschen. Sorgfältige Prüfungen haben keine solche Wirkung
            gefunden. Der Tierkreis selbst ist solide Astronomie: Er ist einfach das Band am Himmel,
            in dem die Planeten immer zu finden sind.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Sonne im Tierkreis",
      intro: (
        <>
          <p>
            Der äußere Ring trägt die dreizehn Sternbilder, die die Ekliptik durchquert, der innere
            die zwölf Zeichen, gezählt vom Frühlingspunkt (dem Pfeil). Die Linie von der Erde durch
            die Sonne zeigt, wo die Sonne erscheint. Auf den Ringen stehen die ersten drei Buchstaben
            der lateinischen Namen (Oph für Ophiuchus, den Schlangenträger, Sag für Sagittarius, den
            Schützen); die Anzeigen nennen den deutschen Namen und dahinter dieses Kürzel. Die Grenzen der Sternbilder sind auf ein Grad
            gerundet, ein Datum an einer Grenze kann also um einen oder zwei Tage danebenliegen.
          </p>
          <ul>
            <li>Stell deinen Geburtstag ein. Stimmen Zeichen und Sternbild überein?</li>
            <li>Finde die Tage, an denen die Sonne im Schlangenträger steht. Wie viele sind es, verglichen mit dem Skorpion?</li>
            <li>Spring in die Zeit des Hipparch. Wohin zeigt der Pfeil des Frühlingspunkts damals, wohin heute?</li>
            <li>Schieb das Jahr vor auf 4000. In welchem Sternbild steht die Sonne dann zur Tagundnachtgleiche im März?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bedeutet das Wort „Sternbild“ heute in der Astronomie?",
        choices: [
          "Eine Gruppe von Sternen, die zusammen entstanden sind",
          "Eines von 88 Gebieten des Himmels mit festen Grenzen",
          "Jedes Muster aus Sternen, das jemand erkennt",
          "Eine Gruppe von Sternen, die im Raum dicht beieinander liegen",
        ],
        answer: 1,
        explain: "Der Himmel ist in 88 Gebiete geteilt. Die Sterne einer Figur sind meist ganz verschieden weit entfernt.",
      },
      {
        q: "Warum findet man Sonne, Mond und Planeten immer im Tierkreis?",
        choices: [
          "Weil die Tierkreissternbilder zufällig die hellsten Sterne des ganzen Himmels enthalten",
          "Weil der Tierkreis am Himmelsäquator entlangläuft",
          "Weil die Tierkreissternbilder der Erde am nächsten sind",
          "Weil die Planeten die Sonne fast in derselben Ebene umlaufen wie die Erde",
        ],
        answer: 3,
        explain: "Aus dieser Ebene heraus gesehen liegt alles darin auf einem Kreis: der Ekliptik.",
      },
      {
        q: "Was ist die Präzession?",
        choices: [
          "Das langsame Schwenken der Erdachse, ein Umlauf in etwa 25.800 Jahren",
          "Die jährliche Bewegung der Erde um die Sonne",
          "Die tägliche Drehung des Himmels um den Pol",
          "Die rückläufige Schleife, die ein Planet manchmal für einige Wochen zwischen den Sternen zieht",
        ],
        answer: 0,
        explain: "Die Achse schwenkt wie die eines Kreisels, und der Frühlingspunkt wandert auf der Ekliptik.",
      },
      {
        q: "Durch wie viele Sternbilder läuft die Ekliptik nach den heutigen Grenzen?",
        choices: ["Sieben", "Zwölf", "Dreizehn", "Achtundachtzig"],
        answer: 2,
        explain: "Die zwölf des klassischen Tierkreises und der Schlangenträger zwischen Skorpion und Schütze.",
      },
      {
        q: "Die Tierkreiszeichen werden vom Frühlingspunkt aus gezählt. Was ist in zweitausend Jahren mit ihnen geschehen?",
        choices: [
          "Sie sind breiter geworden",
          "Sie sind um fast ein ganzes Zeichen gegen die Sterne verrutscht",
          "Sie sind genau auf ihren Sternbildern geblieben, und das wird immer so sein",
          "Sie sind nach Norden über die Ekliptik hinausgewandert",
        ],
        answer: 1,
        explain: "Die Präzession verschiebt den Frühlingspunkt um 1° in etwa 72 Jahren, knapp 30° in zweitausend.",
      },
    ],
  },
};

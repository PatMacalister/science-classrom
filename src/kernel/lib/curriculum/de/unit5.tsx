import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  packets: {
    Theory: () => (
      <>
        <h2>Kleine Stücke, einzeln verschickt</h2>
        <p>
          Das alte Telefonnetz verband zwei Teilnehmer, indem es für das ganze Gespräch eine Leitung
          zwischen ihnen reservierte. Computer reden in kurzen Schüben mit langen Pausen dazwischen,
          und eine reservierte Leitung stünde die meiste Zeit still. Das Internet arbeitet deshalb mit
          <strong> Paketvermittlung</strong>. Was immer verschickt wird, ob Webseite, Foto oder eine
          Zeile Chat, wird in kleine Stücke zerlegt, die <strong>Pakete</strong>, typischerweise
          höchstens etwa 1.500 Bytes groß. Jedes Paket trägt einen <strong>Kopf</strong> (Header) mit
          der Adresse des Absenders und des Ziels, gefolgt von seinem Anteil an den Daten.
        </p>
        <p>
          Ein Paket wird von einem <strong>Router</strong> zum nächsten gereicht. Jeder Router sieht
          nur auf die Zieladresse und entscheidet, welcher seiner Nachbarn der beste nächste Schritt
          ist. Vorab wird kein Weg eingerichtet. Pakete aus Tausenden von Verbindungen teilen sich
          dieselben Kabel, und fällt eine Strecke aus, nehmen spätere Pakete einfach einen anderen
          Weg.
        </p>

        <h2>Adressen</h2>
        <p>
          Jedes teilnehmende Gerät hat eine <strong>IP-Adresse</strong>. Die ältere Form, IPv4, ist 32
          Bits lang und wird als vier Zahlen von 0 bis 255 geschrieben, etwa 203.0.113.10. Das erlaubt
          2³² ≈ 4,3 Milliarden Adressen und reicht für die Welt nicht mehr; das neuere IPv6 benutzt
          128 Bits. Weil auf einem Computer viele Programme zugleich laufen, nennt jede Verbindung
          außerdem einen <strong>Port</strong>, eine Zahl von 0 bis 65.535, die sagt, für welches
          Programm die Daten bestimmt sind. Webserver warten üblicherweise auf Port 80 (HTTP) und 443
          (HTTPS).
        </p>

        <h2>Protokolle in Schichten</h2>
        <p>
          Ein <strong>Protokoll</strong> ist eine Vereinbarung über Form und Reihenfolge von
          Nachrichten. Kein einzelnes Protokoll erledigt alles. Die Arbeit ist auf Schichten verteilt,
          und jede benutzt die Schicht unter sich, ohne sich um deren Innenleben zu kümmern:
        </p>
        <table>
          <thead>
            <tr><th>Schicht</th><th>Aufgabe</th><th>Beispiele</th></tr>
          </thead>
          <tbody>
            <tr><td>Anwendung</td><td>was die Programme einander sagen</td><td>HTTP, DNS, E-Mail</td></tr>
            <tr><td>Transport</td><td>von Programm zu Programm; Zuverlässigkeit, wenn gewünscht</td><td>TCP, UDP</td></tr>
            <tr><td>Internet (Vermittlung)</td><td>von Rechner zu Rechner über viele Netze hinweg</td><td>IP</td></tr>
            <tr><td>Netzzugang</td><td>von einem Gerät zu seinem direkten Nachbarn</td><td>Ethernet, WLAN</td></tr>
          </tbody>
        </table>
        <p>
          Auf dem Weg nach unten verpackt jede Schicht die Daten von oben in ihren eigenen Kopf, wie
          einen Brief, der in einen Umschlag nach dem anderen gesteckt wird; auf dem Weg nach oben
          entfernt jede Schicht ihren Umschlag. Dieses Vier-Schichten-Bild ist dasjenige, nach dem das
          Internet tatsächlich gebaut ist. Manche Bücher teilen die Netzzugangsschicht in zwei und
          zählen fünf. Das siebenschichtige <strong>OSI-Modell</strong>, dem du auch begegnen wirst,
          ist ein Referenzmodell, um über Netze zu sprechen, keine Beschreibung der Protokolle des
          Internets selbst.
        </p>

        <h2>IP verspricht sehr wenig</h2>
        <p>
          Die Internetschicht arbeitet nach dem Prinzip &bdquo;so gut es geht&ldquo; (best effort).
          Ein Router mit voller Warteschlange wirft Pakete weg. Pakete, die verschiedene Wege nehmen,
          können in anderer Reihenfolge ankommen, als sie abgeschickt wurden. Gelegentlich kommt eines
          doppelt an. IP bemerkt das nicht, und es kümmert IP nicht. Das war eine bewusste
          Entscheidung: Die Mitte des Netzes einfach zu halten machte es billig, schnell und
          wachstumsfähig.
        </p>

        <h2>TCP: Zuverlässigkeit von den Enden her</h2>
        <p>
          Die Zuverlässigkeit liefern die beiden Computer an den Enden nach, mit dem
          <strong> Transmission Control Protocol</strong>:
        </p>
        <ul>
          <li>Jedes Stück Daten bekommt eine <strong>Sequenznummer</strong>; so kann der Empfänger die Stücke wieder ordnen und Doppelte verwerfen.</li>
          <li>Der Empfänger schickt eine <strong>Bestätigung</strong> (Acknowledgement) für das, was angekommen ist.</li>
          <li>Kommt innerhalb einer bestimmten Zeit, dem <strong>Timeout</strong>, keine Bestätigung zurück, <strong>sendet</strong> der Absender <strong>erneut</strong>.</li>
          <li>Der Absender darf nur eine begrenzte Zahl unbestätigter Pakete gleichzeitig unterwegs haben, das <strong>Fenster</strong>. Das hindert ihn daran, einen langsamen Empfänger oder ein verstopftes Netz zu überfluten, und echtes TCP passt das Fenster ständig an.</li>
        </ul>
        <p>
          Die Anwendung darüber sieht von alledem nichts. Sie bekommt einen geordneten Strom von
          Bytes, vollständig und in der richtigen Folge, oder einen Fehler, wenn die Verbindung
          zusammenbricht.
        </p>
        <div className="callout note">
          <span className="co-title">Wenn zu spät schlimmer ist als verloren</span>
          <p>
            Zuverlässigkeit kostet Zeit: Ein verlorenes Paket hält alles dahinter auf, bis die
            Wiederholung ankommt. Für ein Videogespräch ist das ein schlechter Tausch, denn ein Wort,
            das eine Sekunde zu spät kommt, ist nutzlos. Solche Anwendungen verwenden oft
            <strong> UDP</strong>, das IP nur um Portnummern ergänzt und einzelne Pakete ohne Garantie
            verschickt, und kommen mit den Lücken selbst zurecht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "In Stücken verschicken",
      intro: (
        <>
          <p>
            Eine Nachricht wird in nummerierte Pakete zerlegt und über eine Strecke geschickt, die
            einige davon verliert und sie, wenn du es erlaubst, ungleich verzögert. Der Schrittregler
            ist die Uhr. Ohne den letzten Schalter reicht der Empfänger weiter, was ankommt, in der
            Reihenfolge der Ankunft. Mit ihm betreiben beide Seiten ein kleines, aber echtes
            zuverlässiges Protokoll mit Bestätigungen, einem Timeout und einem Sendefenster. Jeder
            Lauf wird aus seiner Laufnummer simuliert; du kannst ihn also wiederholen.
          </p>
          <ul>
            <li>Stell den Verlust auf 0 % und schalte die ungleiche Verzögerung aus. Kommt die Nachricht unversehrt an? Schalte nun die ungleiche Verzögerung ein.</li>
            <li>Stell den Verlust auf 20 %, ohne Bestätigungen, und starte mehrere neue Läufe. Wie oft kommt die ganze Nachricht an?</li>
            <li>Schalte bei denselben Einstellungen die Bestätigungen ein. Wie viele Datenpakete werden insgesamt gesendet, und wie viele davon sind Wiederholungen?</li>
            <li>Finde einen Lauf, in dem eine <em>Bestätigung</em> verloren geht. Was tut der Absender, und was tut der Empfänger mit dem Paket, das er doppelt bekommt?</li>
            <li>Vergleiche, wie viele Ticks der Uhr eine zuverlässige Übertragung bei 0 %, 20 % und 40 % Verlust braucht.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Worauf sieht ein Router, um zu entscheiden, wohin er ein Paket als Nächstes schickt?",
        choices: [
          "Auf den Inhalt der Nachricht",
          "Auf die Zieladresse im Kopf des Pakets",
          "Auf einen Weg, der vor dem ersten Paket reserviert wurde",
          "Auf die Reihenfolge, in der die Pakete erzeugt wurden",
        ],
        answer: 1,
        explain: "Jedes Paket wird für sich weitergeleitet, Schritt für Schritt, nach seiner Zieladresse. Reserviert wird kein Weg.",
      },
      {
        q: "Was davon garantiert das Internet Protocol (IP) selbst?",
        choices: [
          "Dass Pakete in der Reihenfolge ankommen, in der sie gesendet wurden",
          "Dass jedes Paket genau einmal ankommt",
          "Dass verlorene Pakete erneut gesendet werden",
          "Nichts davon: Es liefert, so gut es geht",
        ],
        answer: 3,
        explain: "IP darf Pakete verlieren, vertauschen oder verdoppeln. Alles Bessere muss darauf aufgebaut werden.",
      },
      {
        q: "Wie erfährt ein TCP-Absender, dass ein Paket verloren ging?",
        choices: [
          "Vor dem Timeout kommt keine Bestätigung dafür an",
          "Der Router, der es verworfen hat, meldet sich immer zurück",
          "Der Empfänger fordert jedes Paket vorab nach Nummer an",
          "Gar nicht; er schickt jedes Paket dreimal",
        ],
        answer: 0,
        explain: "Schweigen ist das Signal. Kommt die Bestätigung nicht rechtzeitig, sendet der Absender erneut.",
      },
      {
        q: "Wozu dienen bei TCP die Sequenznummern?",
        choices: [
          "Um die Daten zu verschlüsseln",
          "Um den kürzesten Weg durchs Netz zu finden",
          "Um die Daten wieder zu ordnen und Doppelte zu erkennen",
          "Um das Programm zu benennen, für das die Daten bestimmt sind",
        ],
        answer: 2,
        explain: "Der Empfänger sortiert nach Sequenznummer und wirft weg, was er schon hat. Das Programm benennt der Port.",
      },
      {
        q: "Warum verwenden viele Videogespräche UDP statt TCP?",
        choices: [
          "UDP verliert nie Pakete",
          "UDP verschlüsselt die Daten automatisch und ist deshalb sicherer",
          "UDP-Pakete dürfen größer sein",
          "Ein spät wiederholtes Paket ist in einem Live-Gespräch nutzlos",
        ],
        answer: 3,
        explain: "Bei Live-Ton und -Bild ist das Warten auf eine Wiederholung schlimmer als eine kleine Lücke. UDP überlässt diese Entscheidung der Anwendung.",
      },
    ],
  },

  /* ================================================================ */
  "the-web": {
    Theory: () => (
      <>
        <h2>Das Web ist nicht das Internet</h2>
        <p>
          Das <strong>Internet</strong> ist das weltweite Netz aus Netzen, das Pakete befördert. Das
          <strong> World Wide Web</strong> ist eine Anwendung, die darauf läuft, wie E-Mail oder
          Videogespräche: miteinander verlinkte Seiten, die ein <strong>Browser</strong> (der
          <em> Client</em>) von <strong>Webservern</strong> holt. Tim Berners-Lee schlug es 1989 am
          Forschungszentrum CERN vor, und Ende 1990 liefen dort der erste Webserver und der erste
          Browser. Drei Erfindungen halten es zusammen: eine Adresse für jede Ressource (die URL), ein
          Protokoll, um eine zu holen (HTTP), und eine Sprache, um Seiten zu schreiben (HTML).
        </p>

        <h2>Eine URL lesen</h2>
        <pre>{`https://shop.example.com:443/books/list?sort=price#reviews
└─┬─┘   └──────┬───────┘ └┬┘└────┬────┘ └───┬────┘ └──┬──┘
Schema       Host       Port   Pfad      Query   Fragment`}</pre>
        <ul>
          <li>Das <strong>Schema</strong> nennt das Protokoll: <code>http</code> oder <code>https</code> für HTTP über eine verschlüsselte Verbindung.</li>
          <li>Der <strong>Host</strong> ist der Name des Servers.</li>
          <li>Der <strong>Port</strong> wird meist weggelassen; der Standard ist 443 für https und 80 für http.</li>
          <li>Der <strong>Pfad</strong> sagt, welche Ressource auf diesem Server gewünscht ist.</li>
          <li>Die <strong>Query</strong> (Abfrage) nach dem Fragezeichen trägt zusätzliche Parameter als Paare Name=Wert.</li>
          <li>Das <strong>Fragment</strong> nach dem Rautezeichen zeigt auf eine Stelle innerhalb der Seite. Der Browser behält es für sich; es wird nie an den Server geschickt.</li>
        </ul>

        <h2>Schritt 1: die Adresse finden</h2>
        <p>
          Pakete brauchen eine IP-Adresse, keinen Namen. Das <strong>Domain Name System</strong> (DNS)
          ist das Verzeichnis des Internets. Der Browser fragt einen <strong>Resolver</strong>, meist
          vom Internetanbieter betrieben: &bdquo;Welche Adresse gehört zu shop.example.com?&ldquo; Der
          Resolver findet es heraus, indem er eine Kette von Nameservern fragt, jeder zuständig für
          einen Teil des Namens, von rechts gelesen: erst einen Root-Server, dann einen für
          <code> .com</code>, dann einen für <code>example.com</code>. Antworten werden auf jeder Stufe eine Weile gemerkt
          (<em>gecacht</em>), sodass die meisten Fragen sofort beantwortet sind.
        </p>

        <h2>Schritt 2: eine Verbindung öffnen</h2>
        <p>
          Mit der Adresse in der Hand öffnet der Browser eine TCP-Verbindung durch den
          <strong> Drei-Wege-Handshake</strong>: Er sendet SYN (&bdquo;ich möchte reden, meine
          Sequenznummern beginnen hier&ldquo;), der Server antwortet SYN-ACK (&bdquo;einverstanden,
          und meine beginnen hier&ldquo;), und der Browser bestätigt mit ACK. Beide Seiten wissen nun,
          dass die andere senden und empfangen kann.
        </p>

        <h2>Schritt 3: vertraulich machen</h2>
        <p>
          Bei <code>https</code> folgt ein <strong>TLS-Handshake</strong>. Er leistet zweierlei. Die
          beiden Seiten einigen sich auf geheime Schlüssel, mit denen alles Folgende verschlüsselt
          wird, mit einem Schlüsselaustausch von der Art, die die nächste Lektion erklärt. Und der
          Server weist nach, wer er ist, indem er ein <strong>Zertifikat</strong> vorlegt: eine
          Aussage &bdquo;dieser öffentliche Schlüssel gehört zu shop.example.com&ldquo;, digital
          signiert von einer <strong>Zertifizierungsstelle</strong>, der der Browser bereits
          vertraut. Ohne diesen Nachweis wäre die Verschlüsselung allein wenig wert, denn du könntest
          vertraulich mit einem Betrüger sprechen.
        </p>
        <p>
          Nach dem Handshake sieht jemand, der die Leitung beobachtet, immer noch, mit welchem Server
          du sprichst und wie viele Daten fließen, aber nicht den Pfad, die Query, die Seite oder
          irgendetwas, das du eintippst.
        </p>

        <h2>Schritt 4: fragen und antworten</h2>
        <p>
          Nun sendet der Browser eine <strong>HTTP-Anfrage</strong> (Request), und die ist reiner
          Text:
        </p>
        <pre>{`GET /books/list?sort=price HTTP/1.1
Host: shop.example.com
Accept: text/html`}</pre>
        <p>
          Die erste Zeile enthält die <strong>Methode</strong> (GET, um etwas zu holen, POST, um Daten
          zu senden, und einige weitere) und den Pfad. Es folgen <strong>Kopfzeilen</strong> (Header)
          mit weiteren Angaben. Der Server antwortet mit einer <strong>Antwort</strong> (Response):
          einer Statuszeile, eigenen Kopfzeilen, einer Leerzeile und dann dem Inhalt.
        </p>
        <table>
          <thead>
            <tr><th>Statuscode</th><th>Bedeutung</th><th>Beispiel</th></tr>
          </thead>
          <tbody>
            <tr><td>2xx</td><td>Erfolg</td><td>200 OK</td></tr>
            <tr><td>3xx</td><td>woanders nachsehen</td><td>301 Moved Permanently, mit der neuen Adresse</td></tr>
            <tr><td>4xx</td><td>die Anfrage war fehlerhaft</td><td>404 Not Found</td></tr>
            <tr><td>5xx</td><td>der Server hat versagt</td><td>500 Internal Server Error</td></tr>
          </tbody>
        </table>
        <p>
          Eine HTML-Seite verweist meist auf Stylesheets, Skripte und Bilder, und der Browser holt
          jedes davon mit einer weiteren Anfrage. Eine sichtbare Seite kann leicht hundert Anfragen
          bedeuten.
        </p>

        <h2>Ein Protokoll ohne Gedächtnis</h2>
        <p>
          HTTP ist <strong>zustandslos</strong>: Jede Anfrage steht für sich, und der Server erinnert
          sich nicht an die vorige. Um einen wiederkehrenden Besucher zu erkennen, für eine Anmeldung
          oder einen Warenkorb, schickt der Server ein <strong>Cookie</strong>, ein kurzes Stück Text,
          das der Browser speichert und jeder späteren Anfrage an dieselbe Website beifügt. Derselbe
          Mechanismus erlaubt es Werbenetzwerken, Menschen über Websites hinweg zu verfolgen; deshalb
          bieten Browser Einstellungen, die das einschränken.
        </p>
        <div className="callout note">
          <span className="co-title">Warum Entfernung zählt</span>
          <p>
            Bevor das erste Byte einer https-Seite ankommt, sind Nachrichten etwa viermal durchs Netz
            und zurück gelaufen: die DNS-Anfrage, der TCP-Handshake, der TLS-Handshake und die
            Anfrage selbst. Bei 40 ms pro Richtung ist das eine Drittelsekunde, in der nichts gezeigt
            werden kann. Ein großer Teil der Technik des modernen Webs (Server nah beim Nutzer,
            wiederverwendete Verbindungen, neuere Protokollversionen, die Handshakes zusammenlegen)
            dient dazu, solche Umläufe zu sparen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Seite, Nachricht für Nachricht",
      intro: (
        <>
          <p>
            Setz eine URL aus ihren Teilen zusammen und geh schrittweise durch alles, was gesendet
            wird, bevor die Seite ankommt. Jeder Pfeil ist eine Nachricht zwischen dem Browser, einem
            Nameserver und dem Webserver; der Kasten unter dem Diagramm zeigt die Nachricht selbst.
            Die ersten vier Anzeigen gehen mit: bei welcher von wie vielen Nachrichten du bist, die
            Protokollphase (DNS, TCP, TLS oder HTTP), wer mit wem spricht und wie viele Umläufe
            abgeschlossen sind.
          </p>
          <p>
            Das ist ein festgelegtes Modell des Ablaufs, kein echter Datenverkehr: Beim Durchschalten
            wird nichts über dein Netz gesendet. Die Server sind ein kleines Modell mit drei Hostnamen
            und fünf Pfaden, nicht das echte Internet, und die Adressen stammen aus Bereichen, die für
            Beispiele reserviert sind.
          </p>
          <ul>
            <li>Lade https://example.org/about und zähle die Nachrichten jedes Protokolls. Welche davon könnte ein Lauscher mitlesen?</li>
            <li>Stell das Schema auf http um. Welche Nachrichten verschwinden, und worauf ändert sich der Port?</li>
            <li>Fordere den Pfad /old an. Was antwortet der Server, und was tut der Browser danach ungefragt?</li>
            <li>Fordere /login an, schalte dann das Cookie ein und fordere einen anderen Pfad an. Wo taucht das Cookie auf?</li>
            <li>Wähle den Host, den es nicht gibt. Wie weit kommt der Browser?</li>
            <li>Stell die Verzögerung auf 150 ms, etwa eine Verbindung auf einen anderen Kontinent. Wie lange wartet der Nutzer auf das erste Byte?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welcher Teil der URL https://news.example.org/sport/today?page=2 ist der Host?",
        choices: ["news.example.org", "https", "/sport/today", "page=2"],
        answer: 0,
        explain: "Der Host ist der Name des Servers, zwischen dem :// und dem ersten Schrägstrich des Pfads.",
      },
      {
        q: "Welche Aufgabe hat das DNS?",
        choices: [
          "Es verschlüsselt die Verbindung zum Server",
          "Es prüft, ob eine Webseite fehlerfrei ist",
          "Es übersetzt einen Hostnamen in eine IP-Adresse",
          "Es bringt Pakete wieder in die richtige Reihenfolge",
        ],
        answer: 2,
        explain: "DNS ist das Verzeichnis: Name hinein, Adresse heraus. Verschlüsseln ist Sache von TLS, Ordnen von TCP.",
      },
      {
        q: "Ein Server antwortet mit dem Status 404. Was heißt das?",
        choices: [
          "Die Anfrage war erfolgreich",
          "Der Server hat unter dem angefragten Pfad nichts gefunden",
          "Die Seite ist dauerhaft an eine andere, neue Adresse umgezogen",
          "Der Server selbst ist abgestürzt",
        ],
        answer: 1,
        explain: "4xx-Codes sagen, dass die Anfrage fehlerhaft war; 404 heißt, dass es unter diesem Pfad keine Ressource gibt.",
      },
      {
        q: "Was kann jemand, der die Leitung anzapft, bei https immer noch herausfinden?",
        choices: [
          "Das Passwort, das auf der Seite in ein Formular getippt und abgeschickt wird",
          "Den vollen Text der Seite",
          "Den Pfad und die Query der URL",
          "Welcher Server kontaktiert wird und ungefähr wie viele Daten fließen",
        ],
        answer: 3,
        explain: "Die Adressen auf den Paketen und deren Größen bleiben sichtbar. Pfad, Query, Kopfzeilen und Inhalt sind verschlüsselt.",
      },
      {
        q: "HTTP ist zustandslos. Wie erkennt eine Website trotzdem, dass du angemeldet bist?",
        choices: [
          "Der Browser schickt mit jeder Anfrage ein Cookie des Servers mit",
          "Der Server merkt sich deine IP-Adresse für immer und erkennt dich allein daran",
          "Die TCP-Verbindung bleibt tagelang offen",
          "Der DNS-Resolver sagt dem Server, wer du bist",
        ],
        answer: 0,
        explain: "Der Server gibt einmal ein Cookie aus; der Browser schickt es mit jeder späteren Anfrage an diese Website zurück.",
      },
    ],
  },

  /* ================================================================ */
  cryptography: {
    Theory: () => (
      <>
        <h2>Chiffren und Schlüssel</h2>
        <p>
          <strong>Kryptografie</strong> ist die Kunst, sich in Gegenwart von jemandem zu verständigen,
          der nichts verstehen soll. Die lesbare Nachricht ist der <strong>Klartext</strong>; die
          <strong> Verschlüsselung</strong> macht daraus den <strong>Geheimtext</strong>, und die
          <strong> Entschlüsselung</strong> macht ihn wieder lesbar. Das Verfahren ist die
          <strong> Chiffre</strong>, und was die beiden Parteien geheim halten, ist der
          <strong> Schlüssel</strong>.
        </p>
        <p>
          Ein Grundsatz, den Auguste Kerckhoffs 1883 formulierte, gilt bis heute: Ein System muss
          sicher bleiben, auch wenn alles daran außer dem Schlüssel öffentlich ist. Geheime Verfahren
          sind meist schwache Verfahren, die niemand geprüft hat. Die Chiffren, die das Internet
          schützen, sind vollständig veröffentlicht und haben jahrelange Angriffe von Fachleuten
          überstanden.
        </p>

        <h2>Eine Chiffre, die versagt: Caesars Verschiebung</h2>
        <p>
          Julius Caesar soll seinen Feldherren so geschrieben haben, dass jeder Buchstabe durch den
          drei Stellen weiter hinten im Alphabet ersetzt war. Der Schlüssel ist die Weite der
          Verschiebung. Das Verfahren hat zwei tödliche Schwächen. Erstens gibt es nur 25 brauchbare
          Schlüssel; man kann einfach alle durchprobieren. Zweitens lässt es das Muster der Sprache
          unangetastet: Im Englischen wie im Deutschen ist <em>e</em> der bei Weitem häufigste
          Buchstabe, also ist der häufigste Buchstabe eines genügend langen Geheimtexts sehr
          wahrscheinlich ein verkleidetes <em>e</em>. Diese <strong>Häufigkeitsanalyse</strong>
          beschrieb der arabische Gelehrte al-Kindi im neunten Jahrhundert, und sie bricht jede
          Chiffre, die einen Buchstaben immer durch denselben Ersatz austauscht.
        </p>
        <p>
          Moderne <strong>symmetrische</strong> Chiffren wie AES, bei denen beide Seiten denselben
          Schlüssel benutzen, mischen die Daten so gründlich, dass keine statistische Spur bleibt, und
          verwenden Schlüssel von 128 oder 256 Bits. 2¹²⁸ Schlüssel durchzuprobieren übersteigt jeden
          Computer, der sich bauen ließe. Ein Problem aber lassen sie offen: Wie kommen zwei Parteien,
          die einander nie begegnet sind, an denselben Schlüssel?
        </p>

        <h2>Rechnen wie auf der Uhr</h2>
        <p>
          Die Antwort benutzt die <strong>modulare Arithmetik</strong>: das Rechnen mit Resten.
          &bdquo;a mod n&ldquo; ist der Rest, wenn a durch n geteilt wird. Ein Zifferblatt rechnet
          mod 12: Fünf Stunden nach zehn Uhr ist es drei, denn 15 mod 12 = 3. Die nützliche Regel:
          Man darf an jeder Stelle einer Rechnung reduzieren, ohne den Rest am Ende zu ändern; die
          Zahlen werden also nie groß:
        </p>
        <div className="formula">
          (a · b) mod n = ((a mod n) · (b mod n)) mod n
        </div>
        <p>
          Potenzen sind dann durch wiederholtes Quadrieren leicht. Für 5⁶ mod 23: 5² = 25, das ist 2;
          also ist 5⁴ gleich 2² = 4; und 5⁶ = 5⁴ · 5² ist 4 · 2 = 8. Die Gegenrichtung ist die
          schwere. Bekannt ist nur, dass 5ˣ mod 23 = 8 ist: Welches x war es? Die Ergebnisse von 5¹, 5², 5³, …
          mod 23 springen ohne sichtbare Ordnung umher, und niemand kennt ein Verfahren, das bei sehr
          großen Zahlen schnell ist. Das ist das Problem des <strong>diskreten Logarithmus</strong>.
          Eine Rechnung, die in einer Richtung leicht und schwer umzukehren ist, heißt
          <strong> Einwegfunktion</strong>.
        </p>

        <h2>Sich öffentlich auf ein Geheimnis einigen</h2>
        <p>
          1976 veröffentlichten Whitfield Diffie und Martin Hellman einen Weg, wie zwei Menschen über
          eine Leitung, die jeder abhören darf, einen gemeinsamen Schlüssel erzeugen. Öffentlich
          einigen sich Alice und Bob auf eine Primzahl p und eine Basis g. Dann:
        </p>
        <ol>
          <li>Alice wählt eine geheime Zahl a und sendet A = gᵃ mod p.</li>
          <li>Bob wählt eine geheime Zahl b und sendet B = gᵇ mod p.</li>
          <li>Alice berechnet Bᵃ mod p. Bob berechnet Aᵇ mod p.</li>
        </ol>
        <p>
          Beide erhalten dieselbe Zahl, denn (gᵇ)ᵃ = (gᵃ)ᵇ = gᵃᵇ. Mit p = 23, g = 5, a = 6 und
          b = 15: A = 8, B = 19, und beide kommen auf 2. Die Lauscherin Eve hat p, g, A und B gesehen.
          Um an das Geheimnis zu kommen, braucht sie a oder b, und das heißt, einen diskreten
          Logarithmus zu lösen.
        </p>
        <p>
          Bald darauf folgte die <strong>Public-Key-Kryptografie</strong> (asymmetrische
          Verschlüsselung) in voller Form: Jede Person hat ein Schlüsselpaar, einen öffentlichen
          Schlüssel, den jeder kennen darf, und einen privaten, der nie weitergegeben wird. Was mit
          dem öffentlichen Schlüssel verschlüsselt ist, lässt sich nur mit dem privaten
          entschlüsseln. Dasselbe Paar dient umgekehrt für <strong>digitale Signaturen</strong>: Nur
          wer den privaten Schlüssel hat, kann eine Signatur erzeugen, und jeder kann sie mit dem
          öffentlichen prüfen. RSA, 1977 von Rivest, Shamir und Adleman veröffentlicht, war das erste
          weitverbreitete System; später wurde bekannt, dass Forscher des britischen Geheimdienstes
          GCHQ dieselben Ideen einige Jahre früher im Verborgenen gefunden hatten. Ein TLS-Handshake
          benutzt alle drei Werkzeuge: einen Schlüsselaustausch, Signaturen auf Zertifikaten und eine
          schnelle symmetrische Chiffre für die Daten.
        </p>

        <div className="callout warn">
          <span className="co-title">Spielzeug, kein Werkzeug</span>
          <p>
            Alles in dieser Lektion und ihrem Labor dient nur dem Verständnis. Bei einer Primzahl wie
            23 braucht Eve ein paar Versuche; echte Systeme verwenden Zahlen mit Hunderten von
            Stellen oder elliptische Kurven, bei denen die besten bekannten Angriffe länger dauern
            würden, als das Universum alt ist. Und die Größe ist der kleinere Teil des Unterschieds.
            Echte Protokolle weisen auch nach, wer am anderen Ende ist, verwenden sorgfältig erzeugte
            Zufallszahlen und wehren Angriffe ab, die Laufzeiten messen oder winzige Fehler
            ausnutzen. Systeme, auf die es ankommt, werden deshalb auf öffentlich geprüften
            Standardbibliotheken aufgebaut, nie auf selbst gebastelter Kryptografie.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Geheimnisse in aller Öffentlichkeit",
      intro: (
        <>
          <p>
            Zwei Ansichten. Beim Schlüsselaustausch wählen Alice und Bob je eine geheime Zahl; alles
            in der mittleren Spalte reist offen. Mit dem Schrittregler probiert die Lauscherin Eve
            einen Exponenten nach dem anderen, bis sie den öffentlichen Wert von Alice trifft. In der
            Caesar-Ansicht wird ein Text mit der gewählten Verschiebung verschlüsselt, und ein echter
            Codeknacker vergleicht für alle 26 Schlüssel die Buchstabenzahlen mit den üblichen Anteilen
            jedes Buchstabens. Beides sind Spielzeugfassungen zum Verstehen, mit Zahlen, die viel zu
            klein sind, um irgendetwas zu schützen.
          </p>
          <ul>
            <li>Prüfe bei p = 23 den Wert A von Alice von Hand durch wiederholtes Quadrieren. Erhalten beide Seiten dasselbe Geheimnis?</li>
            <li>Lass Eve ihre Suche schrittweise machen. Wähle dann p = 467 und Geheimzahlen nahe dem oberen Rand. Wie wachsen ihre Versuche mit p?</li>
            <li>Echte Primzahlen haben mehr als 600 Stellen. Warum lässt sich Eves Verfahren nicht hochskalieren, die Rechnung von Alice aber schon?</li>
            <li>Kürze in der Caesar-Ansicht den Klartext Wort für Wort. Ab welcher Länge irrt sich der Codeknacker beim Schlüssel?</li>
            <li>Tippe einen deutschen Satz und lass den Codeknacker Englisch annehmen. Klappt es trotzdem? Warum ist das nicht überraschend?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum lässt sich die Caesar-Chiffre selbst ohne Computer leicht brechen?",
        choices: [
          "Weil sie ein geheimes Verfahren ist",
          "Weil sie die Länge des Textes verändert",
          "Weil es nur 25 brauchbare Schlüssel gibt und die Buchstabenhäufigkeiten der Sprache erhalten bleiben",
          "Weil sie nur für Latein funktioniert",
        ],
        answer: 2,
        explain: "Wenige Schlüssel, und jedes e wird immer durch denselben Buchstaben ersetzt. Jede der beiden Schwächen genügt allein.",
      },
      {
        q: "Was besagt das Kerckhoffs’sche Prinzip?",
        choices: [
          "Eine Chiffre ist nur so lange sicher, wie das Verfahren dahinter vollständig geheim bleibt",
          "Ein System soll sicher bleiben, auch wenn alles außer dem Schlüssel bekannt ist",
          "Längere Nachrichten sind schwerer zu entschlüsseln",
          "Jeder Schlüssel darf nur einmal benutzt werden",
        ],
        answer: 1,
        explain: "Die Sicherheit muss allein auf dem Schlüssel ruhen. Öffentliche, gut geprüfte Verfahren sind stärker als geheime.",
      },
      {
        q: "Wie viel ist 7² mod 10?",
        choices: ["9", "4", "5", "49"],
        answer: 0,
        explain: "7² = 49, und 49 geteilt durch 10 lässt den Rest 9.",
      },
      {
        q: "Was sieht ein Lauscher bei einem Diffie-Hellman-Austausch?",
        choices: [
          "Beide Geheimzahlen a und b",
          "Das gemeinsame Geheimnis, aber nicht p und g",
          "Gar nichts, weil die Leitung schon vor dem Austausch verschlüsselt ist und bleibt",
          "p, g und die beiden öffentlichen Werte A und B, aber keine der Geheimzahlen",
        ],
        answer: 3,
        explain: "Alles Gesendete ist öffentlich. Die Geheimzahlen a und b verlassen ihre Besitzer nie, und sie zu ermitteln heißt, einen diskreten Logarithmus zu lösen.",
      },
      {
        q: "Warum darf echte Software keinen Schlüsselaustausch mit kleinen Zahlen wie im Labor verwenden?",
        choices: [
          "Kleine Zahlen machen die Rechnung zu langsam",
          "Kleine Primzahlen sind durch Patente geschützt",
          "Ein Angreifer kann einfach alle Exponenten durchprobieren; echte Systeme brauchen weit größere Zahlen und geprüfte Bibliotheken",
          "Die beiden Seiten bekämen verschiedene Geheimnisse",
        ],
        answer: 2,
        explain: "Das Spielzeug zeigt die Idee. Seine Sicherheit ist null: Der Suchraum ist winzig, und echte Protokolle brauchen weit mehr als große Zahlen.",
      },
    ],
    problems: [
      {
        prompt: "Wie viel ist 100 mod 7?",
        answer: 2,
        unit: "",
        tolerancePct: 0.1,
        hint: "Suche das größte Vielfache von 7, das 100 nicht übersteigt.",
        explain: "14 × 7 = 98, und 100 − 98 = 2.",
      },
      {
        prompt: "Jetzt ist es 9 Uhr. Welche Stunde zeigt eine 12-Stunden-Uhr 50 Stunden später?",
        answer: 11,
        unit: "Uhr",
        tolerancePct: 0.1,
        hint: "(9 + 50) mod 12.",
        explain: "59 = 4 × 12 + 11, die Uhr zeigt also 11.",
      },
      {
        prompt: "Berechne 3⁵ mod 7.",
        answer: 5,
        unit: "",
        tolerancePct: 0.1,
        hint: "3² = 9, das ist 2 mod 7. Dann 3⁴ = (3²)².",
        explain: "3² → 2; 3⁴ → 2² = 4; 3⁵ = 3⁴ · 3 → 4 · 3 = 12 → 5. (Direkt: 243 = 34 × 7 + 5.)",
      },
      {
        prompt: "Diffie-Hellman mit p = 11 und g = 2. Die Geheimzahl von Alice ist a = 4. Welchen Wert A sendet sie?",
        answer: 5,
        unit: "",
        tolerancePct: 0.1,
        hint: "A = 2⁴ mod 11.",
        explain: "2⁴ = 16, und 16 mod 11 = 5.",
      },
      {
        prompt: "Im selben Austausch ist Bobs Geheimzahl b = 3, er sendet also B = 2³ mod 11 = 8. Welches gemeinsame Geheimnis berechnet Alice aus B und ihrem a = 4?",
        answer: 4,
        unit: "",
        tolerancePct: 0.1,
        hint: "8⁴ mod 11. Reduziere nach jedem Quadrieren: 8² = 64.",
        explain: "8² = 64 → 9; 8⁴ → 9² = 81 → 4. Bob erhält dasselbe aus A: 5³ = 125 = 11 × 11 + 4.",
      },
    ],
  },
};

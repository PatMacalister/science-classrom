import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "show-and-tell": {
    Theory: () => (
      <>
        <h2>Zwei Geschwindigkeiten des Erzählens</h2>
        <p>
          Jede Passage einer Geschichte deckt eine bestimmte <strong>erzählte Zeit</strong> ab — die
          Zeit, die für die Figuren vergeht — in einer bestimmten <strong>Erzählzeit</strong>, den
          Wörtern, die man zum Lesen braucht. Das Verhältnis der beiden ist das Tempo der
          Geschichte, und es gibt zwei Grundgänge:
        </p>
        <ul>
          <li>
            <strong>Zusammenfassung</strong> (Raffung) deckt viel erzählte Zeit in wenigen Wörtern ab:{" "}
            <em>„Drei Jahre lang besuchte er sie jeden Sonntag.“</em> Sie ist schnell, sparsam und
            distanziert — der Erzähler tritt zurück und berichtet.
          </li>
          <li>
            <strong>Szene</strong> lässt die erzählte Zeit ungefähr so schnell ablaufen, wie sie
            geschieht: Dialog, Geste, Moment für Moment. Sie ist langsam, lebendig und nah — der Leser
            steht mit im Raum.
          </li>
        </ul>
        <p>
          Dazwischen liegen Halbszenen (ein Nachmittag in einem Absatz), und jenseits der Szene liegt
          die <strong>Zeitlupe</strong> (Dehnung), in der ein paar Sekunden über eine Seite gezogen
          werden, weil sie mehr zählen als ganze Jahre.
        </p>
        <div className="formula">
          Tempo = erzählte Zeit ÷ Wörter
          <span className="note">Raffung: Jahre pro Absatz · Szene: Minuten pro Absatz · Zeitlupe: Sekunden pro Absatz</span>
        </div>

        <h2>Wendungen dramatisieren, Strecken raffen</h2>
        <p>
          Die Faustregel ist einfach: <strong>Szene, wo sich etwas ändert</strong> — Entscheidungen,
          Konfrontationen, Enthüllungen, die Momente, in denen die Geschichte kippt — und{" "}
          <strong>Raffung, um dazwischen voranzukommen</strong>. Wer alles dramatisiert, schreibt
          einen Entwurf, der langsam und formlos ist, weil kein Moment lebendiger ist als ein anderer.
          Wer alles rafft, schreibt eine Inhaltsangabe. Der Leser erkennt, was zählt, daran, wo die
          Geschichte langsamer wird.
        </p>

        <h2>Gefühle zeigen: das sprechende Detail</h2>
        <p>
          Der berühmte Rat „Zeigen statt behaupten“ zielt vor allem auf <em>Gefühle</em>.{" "}
          <em>„Er war von Trauer überwältigt“</em> informiert den Leser; fühlen lässt es ihn nichts.
          Zeigen heißt, dem Leser die Indizien zu geben — was die Figur tut, sagt, bemerkt, nicht
          sagt — und ihn das Gefühl selbst erschließen zu lassen. Erst das Erschließen macht es
          fühlbar.
        </p>
        <p>
          Das beste Indiz ist das <strong>sprechende Detail</strong>: ein einziges konkretes, leicht
          überraschendes Ding, das ein ganzes Bild andeutet. Nicht „sie war arm“, sondern die Pappe in
          ihrem Schuh. Nicht „er liebte das Haus“, sondern die Größenstriche an der Speisekammertür.
          Ein genaues Detail schlägt einen Absatz voller Adjektive, denn den Rest baut der Leser — und
          glaubt ihn, weil er ihn selbst gebaut hat.
        </p>

        <div className="callout note">
          <span className="co-title">Wann Behaupten richtig ist</span>
          <p>
            Behaupten ist kein Verbrechen. Raffung ist das richtige Werkzeug für Übergänge,
            Hintergrund und alles, was der Leser wissen, aber nicht erleben muss. Ein einzelner
            behauptender Satz kann <em>nach</em> einer gezeigten Szene auch hart treffen — der Leser hat
            es schon gefühlt; dass der Erzähler es benennt, kann eine stille Entlastung sein. Was
            scheitert, ist Behaupten <em>statt</em> Zeigen in den Momenten, die zählen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Szene-Raffung-Regler",
      intro: (
        <>
          <p>Eine Familiengeschichte in fünf Geschwindigkeiten erzählt — von drei Jahren in einem Absatz bis zu acht Sekunden in einem Absatz — und ein Schalter zwischen einem behaupteten und einem gezeigten Gefühl.</p>
          <ul>
            <li>Dreh den Regler von links nach rechts, das Gefühl auf „behauptet“. Sieh zu, wie die erzählte Zeit pro Wort von Tagen auf Sekundenbruchteile fällt.</li>
            <li>Schalte nun an jeder Stelle auf „gezeigt“. Welche Details tragen das Gefühl, ohne es zu benennen?</li>
            <li>Wo in dieser Geschichte würdest <em>du</em> die Erzählzeit ausgeben? Welche Stellen würdest du raffen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "„Drei Jahre lang besuchte er sie jeden Sonntag.“ Welcher Modus ist das?",
        choices: [
          "Raffung — viel erzählte Zeit in wenigen Wörtern",
          "Szene",
          "Zeitlupe",
          "Dialog",
        ],
        answer: 0,
        explain:
          "Drei Jahre in einem Satz: Raffung, der schnelle und distanzierte Gang.",
      },
      {
        q: "Wo sollte eine Geschichte in der Regel in die volle Szene wechseln?",
        choices: [
          "Überall, für maximale Lebendigkeit",
          "Bei Reisen und Übergängen",
          "Wenn Hintergrundwissen gebraucht wird",
          "In den Momenten, in denen die Geschichte kippt — Entscheidungen, Konfrontationen, Enthüllungen",
        ],
        answer: 3,
        explain:
          "Wendungen dramatisieren, Strecken raffen. Der Leser erkennt, was zählt, daran, wo die Geschichte langsamer wird.",
      },
      {
        q: "Warum wirkt „Er war von Trauer überwältigt“ meist schwächer als eine gezeigte Fassung?",
        choices: [
          "Trauer ist kein geeignetes Thema",
          "Der Satz ist zu kurz",
          "Er teilt dem Leser das Gefühl mit, statt ihm Indizien zu geben, aus denen er es erschließt",
          "Er steht im Präteritum",
        ],
        answer: 2,
        explain:
          "Gefühle werden gefühlt, wenn der Leser sie aus Indizien erschließt — Handlungen, Details, Schweigen —, statt sie mitgeteilt zu bekommen.",
      },
      {
        q: "Was ist das beste Beispiel für ein sprechendes Detail?",
        choices: [
          "Sie war eine sehr arme Frau",
          "Bevor sie hinausging, faltete sie ein Stück Pappe in ihren Schuh",
          "Sie hatte viele Schwierigkeiten im Leben",
          "Armut war ein großer Teil ihres Daseins",
        ],
        answer: 1,
        explain:
          "Ein konkretes, genaues, leicht überraschendes Detail deutet das ganze Bild an — und den Rest baut der Leser.",
      },
      {
        q: "Wann ist Raffung (Behaupten) die richtige Wahl?",
        choices: [
          "Für Übergänge und Hintergrund, die der Leser wissen, aber nicht erleben muss",
          "Nie — immer zeigen",
          "Nur beim Höhepunkt",
          "Nur im Dialog",
        ],
        answer: 0,
        explain:
          "Raffung ist sparsam und richtig für die Strecken zwischen den Wendungen. Was scheitert, ist Behaupten statt Zeigen in den Momenten, die zählen.",
      },
    ],
  },

  /* ================================================================ */
  "setup-and-payoff": {
    Theory: () => (
      <>
        <h2>Früh säen, spät ernten</h2>
        <p>
          Ein <strong>Setup</strong> (eine <em>Saat</em>) ist ein Detail, eine Fähigkeit, ein
          Gegenstand oder eine Tatsache, früh in der Geschichte eingeführt. Ein <strong>Payoff</strong>{" "}
          (die Einlösung) ist der spätere Moment, in dem sich herausstellt, dass es zählt. Die
          Großmutter, die im ersten Kapitel Ersatzschlüssel in der Mehldose versteckt; der
          verschlossene Keller im zwanzigsten. Kommt die Einlösung, fühlt der Leser zweierlei
          zugleich — Überraschung („Das habe ich nicht kommen sehen“) und Stimmigkeit („aber
          natürlich“). Dieses doppelte Gefühl meinen Leute, wenn sie ein Ende <em>verdient</em>{" "}
          nennen.
        </p>
        <div className="formula">
          verdientes Ende = überraschend + unvermeidlich
          <span className="note">die Einlösung überrascht; die erinnerte Saat macht sie unvermeidlich</span>
        </div>

        <h2>Tschechows Gewehr, in beide Richtungen</h2>
        <p>
          Anton Tschechow wird der Rat zugeschrieben, dass ein Gewehr, das im ersten Akt an der Wand
          hängt, bis zum letzten losgehen muss. Das gilt in beide Richtungen:
        </p>
        <ul>
          <li>
            <strong>Jede Einlösung braucht eine Saat.</strong> Werden die Helden beim Höhepunkt von
            einem Hubschrauber gerettet, den vorher niemand erwähnt hat, ist das Ende unverdient — der{" "}
            <em>deus ex machina</em> des griechischen Theaters, ein Gott, der per Kran herabgelassen
            wird, um alles zu regeln. Säe im ersten Akt die Cousine, die Küstenwachen-Hubschrauber
            fliegt, und dieselbe Rettung befriedigt.
          </li>
          <li>
            <strong>Jede auffällige Saat braucht eine Einlösung.</strong> Ein Detail, bei dem die
            Geschichte verweilt — die gesprungene Glocke, die niemand läutet —, weckt eine Erwartung.
            Zählt es nie, fühlt sich der Leser betrogen oder zumindest abgelenkt. Lös es ein oder
            streich es.
          </li>
        </ul>

        <h2>Die Saat vor aller Augen verstecken</h2>
        <p>
          Eine zu offensichtliche Saat verrät das Ende; eine unsichtbare zählt nicht. Das Handwerk
          besteht darin, die Saat beim ersten Auftritt <em>eine andere Aufgabe</em> erledigen zu
          lassen, damit der Leser sie unter etwas anderem ablegt:
        </p>
        <ul>
          <li>Nutze sie zur Charakterisierung: Die Schlüssel in der Mehldose sagen uns zuerst, dass Oma eigen und verschwiegen ist.</li>
          <li>Nutze sie für Humor oder Atmosphäre: Der Hund, der jeden anbellt, ist ein Running Gag.</li>
          <li>Versteck sie in einer Aufzählung oder setz sie direkt vor eine größere Ablenkung.</li>
          <li>Zeig sie mehrmals im Kleinen (die Dreierregel), damit sie im Gedächtnis des Lesers ist, ohne im Scheinwerferlicht zu stehen.</li>
        </ul>

        <h2>Einlösungen, die die Saat umdrehen</h2>
        <p>
          Die reichsten Einlösungen benutzen die Saat nicht nur; sie <em>deuten sie um</em>. Der Hund,
          der jeden Fremden anbellt, zahlt sich aus, wenn er <em>nicht</em> bellt — der Dieb war also
          kein Fremder. Das Verständnis der ganzen Geschichte verschiebt sich. Krimiautoren leben von
          dieser Art Einlösung, und für emotionale Enthüllungen funktioniert sie genauso: Die
          Angewohnheit der Mutter, jeden Kassenbon aufzuheben, die nach Geiz aussah, war in Wahrheit
          ihre Art, die Schulden im Blick zu behalten, die sie still für ihren Sohn abbezahlte.
        </p>
        <div className="callout note">
          <span className="co-title">Saaten kommen oft erst beim Überarbeiten</span>
          <p>
            Selten wird im ersten Durchgang alles gesät. Häufiger taucht das Ende im Entwurf auf, und
            dann geht man zurück und sät, was es braucht. Hängt dein Höhepunkt an einer Fähigkeit,
            einem Schlüssel oder einem Menschen, such im ersten Akt die Stelle, wo es zum ersten Mal
            auftauchen sollte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Saat und Ernte",
      intro: (
        <>
          <p>Ein kleiner Küstenkrimi, zerlegt in Saaten aus dem ersten und Einlösungen aus dem dritten Akt. Verbinde jede Einlösung mit der Saat, die sie verdient — und überarbeite dann den ersten Akt, um zu reparieren, was übrig bleibt.</p>
          <ul>
            <li>Klick eine Saat an, dann eine Einlösung, um eine Verbindung zu ziehen. Grüne Verbindungen halten; rote passen nicht.</li>
            <li>Zwei Probleme bleiben, wie du auch verbindest: ein Gewehr, das nie feuert, und eine Einlösung aus dem Nichts. Finde sie.</li>
            <li>Nutze die beiden Überarbeitungen des ersten Akts unter dem Brett, bis jedes Gewehr feuert und jede Einlösung verdient ist.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche zwei Gefühle erzeugt eine verdiente Einlösung zugleich?",
        choices: [
          "Angst und Erleichterung",
          "Überraschung und das Gefühl der Unvermeidlichkeit",
          "Verwirrung und Neugier",
          "Langeweile und Wiedererkennen",
        ],
        answer: 1,
        explain:
          "Die Einlösung überrascht, und die erinnerte Saat lässt sie unvermeidlich wirken: „Das habe ich nicht kommen sehen — aber natürlich.“",
      },
      {
        q: "Die Helden werden beim Höhepunkt von einem Hubschrauber gerettet, der vorher nie erwähnt wurde. Was ist das Problem?",
        choices: [
          "Hubschrauber sind ein Klischee",
          "Die Rettung geht zu schnell",
          "Die Einlösung hat keine Saat und wirkt deshalb unverdient — ein deus ex machina",
          "Der Höhepunkt sollte in der Mitte liegen",
        ],
        answer: 2,
        explain:
          "Eine Einlösung ohne Saat ist ein Gott am Kran. Säe das Rettungsmittel früher, und derselbe Moment befriedigt.",
      },
      {
        q: "Dein erster Akt verweilt bei einer gesprungenen Kirchenglocke, die später nie eine Rolle spielt. Was tust du?",
        choices: [
          "Lassen — Leser merken das nicht",
          "Sie öfter erwähnen",
          "Im letzten Kapitel erklären, dass sie unwichtig war",
          "Sie entweder einlösen oder streichen",
        ],
        answer: 3,
        explain:
          "Tschechows Gewehr gilt in beide Richtungen: Eine auffällige Saat weckt eine Erwartung, die erfüllt oder entfernt werden muss.",
      },
      {
        q: "Wie versteckt man eine Saat am besten vor aller Augen?",
        choices: [
          "Man gibt ihr beim ersten Auftritt eine andere Aufgabe — Charakterisierung, Humor oder Atmosphäre",
          "Man setzt sie fett",
          "Man erwähnt sie nur einmal, beim Höhepunkt",
          "Eine Figur kündigt an, dass sie später wichtig wird",
        ],
        answer: 0,
        explain:
          "Eine Saat, die scheinbar etwas anderes tut, legt der Leser ab — und erinnert sich, wenn sie sich auszahlt.",
      },
      {
        q: "Der Hund, der jeden Fremden anbellt, bleibt in der Nacht des Diebstahls still. Warum ist das eine besonders starke Einlösung?",
        choices: [
          "Hunde sind bei Lesern beliebt",
          "Sie deutet die Saat um und verändert, wie der Leser die Geschichte versteht",
          "Sie fügt eine neue Figur hinzu",
          "Sie ersetzt den Höhepunkt",
        ],
        answer: 1,
        explain:
          "Die reichsten Einlösungen drehen die Saat um: Das Schweigen heißt, der Dieb war jemand, den der Hund kannte.",
      },
    ],
  },

  /* ================================================================ */
  "tell-a-story": {
    Theory: () => (
      <>
        <h2>Warum laut, warum einem Menschen</h2>
        <p>
          Geschichten wurden erzählt, lange bevor sie geschrieben wurden, und die gesprochene Fassung
          ist bis heute der schnellste Lehrer, den es gibt. Auf der Seite versteckt sich ein schlaffer
          Absatz; laut erzählt, zeigt er sich sofort im Gesicht des Zuhörers — der Blick, der zum
          Fenster wandert, ein höfliches Nicken, das einen Takt zu spät kommt. Ebenso siehst du, wenn
          du etwas triffst, das funktioniert: Er beugt sich vor, wird still, lacht, zuckt zusammen.
          Kein Feedbackbogen ist so genau.
        </p>

        <h2>Die Geschichte wählen</h2>
        <p>
          Nimm etwas Kleines, ungefähr Wahres: ein Nachmittag, ein Fehler, eine Nacht, in der etwas
          schiefging. Fünfhundert Wörter sind etwa dreieinhalb Minuten entspanntes Sprechen. Bevor du
          schreibst, beantworte die drei Fragen aus Einheit 0 in je einer Zeile:
        </p>
        <div className="formula">
          WUNSCH: Wer will was? · HINDERNIS: Was steht im Weg? · WANDEL: Was ist am Ende anders?
          <span className="note">bleibt eine Zeile leer, wähl eine andere Geschichte oder finde die fehlende Zutat, bevor du schreibst</span>
        </div>
        <p>
          Dann prüf die Kette (Einheit 0): Lassen sich die Stationen mit „aber“ und „deshalb“
          verbinden? Prüf den Einsatz (Einheit 1): Weiß der Zuhörer früh, was verloren gehen könnte?
          Prüf die Form (Einheit 2): Wo liegt der Tiefpunkt, und liegt der stärkste Moment nahe am
          Ende? Prüf das Erzählen (Einheit 3): Welcher Moment verdient Zeitlupe — und gibt es eine
          Saat, die das Ende einlöst?
        </p>

        <h2>Erzählen</h2>
        <ul>
          <li><strong>Nicht vorlesen, erzählen.</strong> Kenne die Stationen, nicht die Sätze. Blickkontakt ist das halbe mündliche Erzählen.</li>
          <li><strong>Nah am Ärger anfangen.</strong> In einer Fünf-Minuten-Geschichte bekommt die Exposition rund 75 Sekunden (du hast es in Einheit 2 ausgerechnet). Fang mit dem Wunsch an.</li>
          <li><strong>An der Wendung langsamer werden.</strong> Gesprochene Zeitlupe ist wörtlich langsameres Sprechen und mehr Detail. Durch die Strecken gehst du schneller.</li>
          <li><strong>Das Ende setzen und aufhören.</strong> Der häufigste mündliche Fehler ist, die Geschichte nach dem Erzählen zu erklären. Sag den letzten Satz und schweig.</li>
        </ul>

        <h2>Beobachten und überarbeiten</h2>
        <p>
          Behalte beim Erzählen deinen Zuhörer im Augenwinkel und merk dir zwei, drei Momente, in
          denen er sich vorbeugte, und zwei, drei, in denen er abdriftete. Trag sie gleich danach im
          Labor unten ein, solange du dich noch erinnerst. Die tiefste Senke ist die Stelle, an der du
          zuerst überarbeitest — streich sie, beschleunige sie oder gib ihr einen Einsatz. Dann
          überarbeite die schriftliche Fassung einmal und erzähl sie, wenn möglich, jemand Neuem. Das
          zweite Erzählen ist fast immer besser, und du wirst genau sagen können, warum.
        </p>
        <div className="callout note">
          <span className="co-title">Eine Frage stellen, nicht zehn</span>
          <p>
            Frag hinterher nicht „Hat es dir gefallen?“ — Menschen sind freundlich. Frag „Ab wann
            wolltest du wissen, wie es ausgeht?“ und „Gab es eine Stelle, wo du mit den Gedanken
            woanders warst?“ Genaue Fragen bekommen ehrliche Antworten.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Zuhörer-Protokoll",
      intro: (
        <>
          <p>Eine Zeitleiste deines Erzählens. Klick direkt nach dem Erzählen, um einzutragen, wo sich der Zuhörer vorbeugte und wo er abdriftete; die Kurve zeigt, wo du zuerst überarbeiten solltest.</p>
          <ul>
            <li>Noch nicht erzählt? Lade das Beispielprotokoll, um zu sehen, wie es sich liest, und lösch es dann.</li>
            <li>Stell ein, wie lange du wirklich gesprochen hast. Alles über fünf Minuten ist schraffiert: kürzen, bevor du neu erzählst.</li>
            <li>Die Checkliste unten ist die eigentliche Übung; hak jeden Schritt ab, wenn du ihn getan hast, dann ist die Lektion abgeschlossen.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "three-lines", text: "Schreib die drei Zeilen — WUNSCH, HINDERNIS, WANDEL — für eine kleine Geschichte, die du kennst, je einen Satz." },
      { id: "draft", text: "Entwirf die Geschichte in etwa 500 Wörtern, jede Station mit einem ehrlichen „aber“ oder „deshalb“ verbunden, mit einer Saat, die das Ende einlöst." },
      { id: "tell", text: "Erzähl sie laut — nicht vorlesen — einem echten Zuhörer, in unter fünf Minuten." },
      { id: "observe", text: "Notier mindestens zwei Momente, in denen er sich vorbeugte, und zwei, in denen er abdriftete, und trag sie im Labor ein." },
      { id: "ask", text: "Stell hinterher eine genaue Frage: „Ab wann wolltest du wissen, wie es ausgeht?“" },
      { id: "revise", text: "Überarbeite die schriftliche Geschichte einmal, beginnend an der tiefsten Senke — streichen, beschleunigen oder einen Einsatz geben." },
    ],
  },
};

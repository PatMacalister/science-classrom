import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  probability: {
    Theory: () => (
      <>
        <h2>Eine Zahl zwischen 0 und 1</h2>
        <p>
          Niemand kann sagen, wie der nächste Münzwurf ausgeht. Aber jeder kann sagen, dass von
          zehntausend Würfen ungefähr die Hälfte Kopf zeigt. Einzelne Ereignisse sind
          unvorhersehbar, große Mengen davon bemerkenswert regelmäßig, und die
          <strong> Wahrscheinlichkeit</strong> ist die Sprache für diese Regelmäßigkeit.
        </p>
        <p>
          Ein Zufallsexperiment hat eine Menge möglicher <strong>Ergebnisse</strong>, die
          <strong> Ergebnismenge</strong>. Beim Würfel sind das 1, 2, 3, 4, 5, 6. Ein
          <strong> Ereignis</strong> ist eine beliebige Sammlung von Ergebnissen: „eine gerade Zahl“
          ist das Ereignis aus 2, 4 und 6. Die Wahrscheinlichkeit eines Ereignisses A, geschrieben
          P(A), ist eine Zahl von 0 (tritt nie ein) bis 1 (tritt immer ein). Oft wird sie in Prozent
          angegeben.
        </p>
        <p>
          Sind alle Ergebnisse gleich wahrscheinlich, genügt Zählen:
        </p>
        <div className="formula">
          P(A) = Ergebnisse in A / alle Ergebnisse
          <span className="note">eine gerade Zahl beim Würfel: 3 / 6 = 0,5</span>
        </div>
        <p>
          „Gleich wahrscheinlich“ ist eine Annahme über den Würfel, und sie will verdient sein. Zwei
          Würfel ergeben elf mögliche Augensummen von 2 bis 12, aber die sind keineswegs gleich
          wahrscheinlich: Es gibt einen Weg zur 2 und sechs Wege zur 7. Zähle die 36 gleich
          wahrscheinlichen Paare, nicht die Summen.
        </p>

        <h2>Auf lange Sicht</h2>
        <p>
          Was behauptet P = 1/6 über einen echten Würfel? Nicht, dass sechs Würfe genau eine Sechs
          enthalten. Die Behauptung betrifft den Anteil der Sechsen in einer langen Reihe: Er nähert
          sich 1/6 immer mehr, je länger die Reihe wird. Das ist das
          <strong> Gesetz der großen Zahlen</strong>, zuerst bewiesen vom Schweizer Mathematiker Jakob
          Bernoulli; veröffentlicht wurde es 1713, nach seinem Tod.
        </p>
        <p>
          Das Gesetz ist eine Aussage über den <em>Anteil</em>, nicht über die <em>Anzahl</em>. Nach
          10.000 Würfen liegt der Anteil der Kopfwürfe typischerweise innerhalb eines Prozentpunkts um 50&nbsp;%, ihre Anzahl aber typischerweise rund fünfzig von 5.000 entfernt. Die Abweichung in der Anzahl wächst, nur langsamer als die Zahl der Würfe, und deshalb schrumpft der Anteil.
        </p>
        <div className="callout warn">
          <span className="co-title">Die Münze hat kein Gedächtnis</span>
          <p>
            Nach viermal Kopf in Folge ist Zahl nicht „fällig“. Die Münze ist dieselbe Münze, und der
            fünfte Wurf zeigt mit Wahrscheinlichkeit ein halb Kopf. Das Gesetz der großen Zahlen
            wirkt, indem es einen frühen Überschuss in einer Flut späterer Würfe untergehen lässt,
            nicht indem es ihn ausgleicht. Der Glaube an den Ausgleich heißt Spielerfehlschluss.
          </p>
        </div>

        <h2>Drei Regeln</h2>
        <p>
          <strong>Nicht.</strong> Ein Ereignis tritt ein oder nicht, also
        </p>
        <div className="formula">P(nicht A) = 1 − P(A)</div>
        <p>
          Das ist der nützlichste Kniff der Wahrscheinlichkeitsrechnung. „Mindestens eine Sechs in
          vier Würfen“ lässt sich schwer direkt zählen, aber das Gegenteil ist „viermal
          hintereinander keine Sechs“.
        </p>
        <p>
          <strong>Oder.</strong> Können A und B nicht beide eintreten (sie schließen einander aus),
          addieren sich die Wahrscheinlichkeiten. Können sie sich überschneiden, würde die
          Überschneidung doppelt gezählt und muss einmal abgezogen werden:
        </p>
        <div className="formula">P(A oder B) = P(A) + P(B) − P(A und B)</div>
        <p>
          <strong>Und.</strong> Zwei Ereignisse sind <strong>unabhängig</strong>, wenn das Wissen,
          dass eines eingetreten ist, nichts über das andere verrät, wie bei zwei getrennten Würfen.
          Dann gilt
        </p>
        <div className="formula">
          P(A und B) = P(A) · P(B)
          <span className="note">nur für unabhängige Ereignisse</span>
        </div>
        <p>
          Vier Würfe ohne Sechs haben also die Wahrscheinlichkeit (5/6)⁴ ≈ 0,482, und mindestens eine
          Sechs hat 1 − 0,482 = 0,518: etwas besser als fünfzig zu fünfzig. Was zu tun ist, wenn Ereignisse
          nicht unabhängig sind, ist das Thema der nächsten Lektion.
        </p>

        <h2>Woher Wahrscheinlichkeiten kommen</h2>
        <p>
          Manchmal aus der Symmetrie (ein fairer Würfel), manchmal aus langen Aufzeichnungen (der
          Anteil der Regentage im Juni), und manchmal sind sie ein überlegter Grad der Überzeugung
          (die Chance, dass eine Brücke hält). Die Regeln oben sind in allen drei Fällen dieselben.
          Wie die Genetik die Zählregel benutzt, zeigt die Helix-Lektion über Mendel, und eine
          berühmte Überraschung des Zählens, das Geburtstagsproblem, kommt in der Kernel-Lektion über
          Hashtabellen vor.
        </p>
      </>
    ),
    lab: {
      title: "Zehntausend Würfe",
      intro: (
        <>
          <p>
            Eine simulierte Münze oder ein Würfel wird bis zu 10.000-mal geworfen. Die Kurve folgt
            dem bisherigen Trefferanteil; das gestrichelte Band zeigt, wo bei jeder
            einzelnen Wurfzahl etwa 95 von 100 solchen Reihen liegen. Die waagerechte Achse ist so gestreckt, dass die ersten zehn Würfe so
            viel Platz bekommen wie die letzten neuntausend.
          </p>
          <ul>
            <li>Beginne mit 10 Würfen und ziehe mehrere neue Reihen. Wie weit kann der Anteil von 0,5 entfernt sein?</li>
            <li>Gehe hinauf bis 10.000. Was geschieht mit der Abweichung im Anteil, was mit der Abweichung in der Anzahl?</li>
            <li>Suche die Anzeige dafür, was auf viermal Kopf in Folge folgte. Ist Zahl „fällig“?</li>
            <li>Wechsle zu zwei Würfeln. Wie lang ist die längste Serie von Siebenen, die du in 10.000 Würfen findest?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme 7?",
        choices: ["1/11", "1/12", "1/6", "1/7"],
        answer: 2,
        explain: "Sechs der 36 gleich wahrscheinlichen Paare ergeben 7: (1 | 6), (2 | 5), (3 | 4), (4 | 3), (5 | 2), (6 | 1). 6/36 = 1/6.",
      },
      {
        q: "Eine faire Münze hat fünfmal hintereinander Kopf gezeigt. Wie groß ist die Wahrscheinlichkeit für Kopf beim nächsten Wurf?",
        choices: ["1/2", "Weniger als 1/2, weil Zahl fällig ist", "Mehr als 1/2, weil die Münze eine Serie hat", "1/64"],
        answer: 0,
        explain: "Würfe sind unabhängig. Die Münze kennt ihre Vorgeschichte nicht.",
      },
      {
        q: "Was besagt das Gesetz der großen Zahlen?",
        choices: [
          "Nach genügend vielen Versuchen werden die Anzahlen von Kopf und Zahl stets genau gleich",
          "Eine lange Serie macht das gegenteilige Ergebnis wahrscheinlicher",
          "Seltene Ereignisse treten in langen Reihen nie ein",
          "Der Trefferanteil nähert sich mit wachsender Versuchszahl der Wahrscheinlichkeit",
        ],
        answer: 3,
        explain: "Es geht um den Anteil. Der Unterschied der Anzahlen wächst typischerweise sogar, nur langsamer als die Zahl der Versuche.",
      },
      {
        q: "Die Regenwahrscheinlichkeit für morgen beträgt 0,3. Wie groß ist die Wahrscheinlichkeit, dass es trocken bleibt?",
        choices: ["0,3", "0,7", "0,5", "1,3"],
        answer: 1,
        explain: "Die Gegenwahrscheinlichkeit: 1 − 0,3 = 0,7.",
      },
      {
        q: "Wann darf man P(A und B) als P(A) · P(B) berechnen?",
        choices: [
          "Immer",
          "Wenn A und B nicht beide eintreten können",
          "Wenn A und B unabhängig sind",
          "Wenn A und B gleich wahrscheinlich sind",
        ],
        answer: 2,
        explain: "Das einfache Produkt braucht Unabhängigkeit. Ereignisse, die nicht beide eintreten können, haben P(A und B) = 0.",
      },
    ],
    problems: [
      {
        prompt: "Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine Zahl größer als 4? Gib eine Dezimalzahl an.",
        answer: 0.3333,
        unit: "",
        tolerancePct: 2,
        hint: "Welche Ergebnisse sind größer als 4?",
        explain: "5 und 6: zwei von sechs Ergebnissen, 2/6 ≈ 0,333.",
      },
      {
        prompt: "Eine faire Münze wird dreimal geworfen. Wie groß ist die Wahrscheinlichkeit für mindestens einmal Kopf?",
        answer: 0.875,
        unit: "",
        hint: "Berechne zuerst das Gegenteil: gar kein Kopf.",
        explain: "P(dreimal Zahl) = 0,5³ = 0,125, also P(mindestens einmal Kopf) = 1 − 0,125 = 0,875.",
      },
      {
        prompt: "In einer Klasse spielen 60\u00a0% ein Instrument, 50\u00a0% treiben Sport, und 30\u00a0% tun beides. Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewähltes Kind mindestens eines von beiden tut?",
        answer: 0.8,
        unit: "",
        hint: "Additionsregel: die Überschneidung einmal abziehen.",
        explain: "0,6 + 0,5 − 0,3 = 0,8.",
      },
    ],
  },

  /* ================================================================ */
  "conditional-probability": {
    Theory: () => (
      <>
        <h2>Wahrscheinlichkeit bei gegebenem Wissen</h2>
        <p>
          Zieh eine Karte aus einem Blatt mit 52 Karten. Die Wahrscheinlichkeit für einen König ist
          4/52. Nun verrät dir jemand, dass die Karte eine Bildkarte ist (Bube, Dame oder König).
          Davon gibt es zwölf, vier davon Könige, also ist die Wahrscheinlichkeit jetzt 4/12. Mit der
          Karte ist nichts geschehen. Dein Wissen hat sich geändert und damit die Menge der Fälle,
          die noch möglich sind.
        </p>
        <p>
          Das ist eine <strong>bedingte Wahrscheinlichkeit</strong>, geschrieben P(A | B) und gelesen
          „die Wahrscheinlichkeit von A unter der Bedingung B“:
        </p>
        <div className="formula">
          P(A | B) = P(A und B) / P(B)
          <span className="note">unter den Fällen, in denen B gilt, der Anteil, in dem auch A gilt</span>
        </div>
        <p>
          Umgestellt ergibt das die allgemeine Multiplikationsregel, gültig für zwei beliebige
          Ereignisse: P(A und B) = P(B) · P(A | B). Unabhängigkeit ist der Sonderfall, in dem die
          Bedingung nichts ändert, P(A | B) = P(A).
        </p>

        <h2>Die zwei Richtungen sind verschieden</h2>
        <p>
          P(A | B) und P(B | A) sind verschiedene Zahlen, und sie zu verwechseln ist der häufigste
          Fehler im alltäglichen Denken über Zufall. Fast jeder Basketballprofi ist groß; kaum ein
          großer Mensch ist Basketballprofi. Das erste ist P(groß | Profi), das zweite
          P(Profi | groß).
        </p>

        <h2>Ein positiver Test</h2>
        <p>
          Ein Test auf eine Krankheit wird durch zwei Zahlen beschrieben. Seine
          <strong> Sensitivität</strong> ist der Anteil der Kranken, den er erkennt:
          P(positiv | krank). Seine <strong>Spezifität</strong> ist der Anteil der Gesunden, den er
          entlastet: P(negativ | gesund). Was ein Patient mit positivem Ergebnis wissen will, ist
          keines von beiden. Es ist P(krank | positiv).
        </p>
        <p>
          Nimm einen erfundenen Test mit Sensitivität 90&nbsp;% und Spezifität 91&nbsp;% und eine Krankheit,
          die 1&nbsp;% der Menschen haben. Jongliere nicht mit Prozenten; zähle stattdessen 1.000
          Menschen.
        </p>
        <table>
          <thead>
            <tr><th></th><th>Test positiv</th><th>Test negativ</th><th>Summe</th></tr>
          </thead>
          <tbody>
            <tr><td>Krank</td><td>9</td><td>1</td><td>10</td></tr>
            <tr><td>Gesund</td><td>89</td><td>901</td><td>990</td></tr>
            <tr><td>Summe</td><td>98</td><td>902</td><td>1.000</td></tr>
          </tbody>
        </table>
        <p>
          Von den 98 Menschen mit positivem Ergebnis sind nur 9 krank: etwa 9&nbsp;%. Der Test ist gut,
          und trotzdem sind die meisten Alarme falsch, weil es so viele Gesunde gibt, dass schon ein kleiner Anteil von ihnen die Kranken an Zahl übertrifft. Der Anteil der Kranken in der
          getesteten Gruppe, die <strong>Basisrate</strong>, zählt ebenso viel wie die Güte des
          Tests. Wird derselbe Test bei Menschen eingesetzt, von denen jeder fünfte krank ist, sind
          die meisten positiven Ergebnisse richtig.
        </p>
        <div className="callout note">
          <span className="co-title">Zähle Menschen, nicht Prozente</span>
          <p>
            Fast jedes Rätsel zur bedingten Wahrscheinlichkeit wird leicht, wenn man es in Anzahlen
            gedachter Menschen umschreibt, in einer Vierfeldertafel wie der obigen. Das ist keine Krücke für
            Anfänger; so vermeiden sorgfältige Leute Fehler.
          </p>
        </div>

        <h2>Drei Türen</h2>
        <p>
          Eine Spielshow: Hinter einer von drei Türen steht ein Auto, hinter den anderen stehen
          Ziegen. Du wählst eine Tür. Der Moderator, der weiß, wo das Auto steht, öffnet eine der
          beiden anderen Türen und zeigt immer eine Ziege. Dann bietet er dir an, zur verbleibenden
          geschlossenen Tür zu wechseln. Solltest du das tun?
        </p>
        <p>
          Die meisten sagen, es sei egal: zwei Türen, also je ein halb. Aber deine erste Wahl war mit
          Wahrscheinlichkeit 1/3 richtig, und das Handeln des Moderators ändert daran nichts, denn
          eine Ziege kann er immer zeigen, was du auch gewählt hast. In den anderen zwei Dritteln
          aller Spiele steht das Auto hinter einer der anderen Türen, und der Moderator hat dir
          gerade die falsche davon weggenommen. Wechseln gewinnt mit Wahrscheinlichkeit 2/3.
        </p>
        <p>
          Das Rätsel ist nach Monty Hall benannt, dem Moderator einer amerikanischen Fernsehshow,
          und wurde 1990 durch eine Zeitschriftenkolumne von Marilyn vos Savant berühmt, deren
          richtige Antwort Tausende Protestbriefe auslöste. Die Bedingung ist wesentlich: Öffnete der
          Moderator eine Tür zufällig und zeigte bloß zufällig eine Ziege, brächte Wechseln nichts.
        </p>
      </>
    ),
    lab: {
      title: "Tausend Menschen und ein Test",
      intro: (
        <>
          <p>
            Tausend Punkte, einer je Mensch, sortiert in die vier Felder der Vierfeldertafel. Gefüllte Punkte
            haben ein positives Testergebnis. Stelle ein, wie häufig die Krankheit ist und wie gut
            der Test; die Anzeigen geben die Wahrscheinlichkeit an, dass ein Mensch mit positivem
            Test wirklich krank ist. Alle Zahlen sind erfunden.
          </p>
          <ul>
            <li>Das Labor beginnt damit, dass jeder Fünfte krank ist. Welcher Anteil der positiven Tests stimmt?</li>
            <li>Senke nun den Anteil der Kranken schrittweise auf 1&nbsp;% und dann auf 0,1&nbsp;%. Beobachte dieselbe Anzeige.</li>
            <li>Was hilft bei 1&nbsp;% mehr: die Sensitivität auf 100&nbsp;% zu heben oder die Spezifität auf 99&nbsp;%?</li>
            <li>Was sagt dir ein negativer Test in jeder dieser Einstellungen?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Drei Türen",
      intro: (
        <>
          <p>
            Das Türenspiel, viele Male gespielt. Jedes Spiel wird an denselben Türen zweimal
            gewertet: einmal für jemanden, der bleibt, und einmal für jemanden, der wechselt.
          </p>
          <ul>
            <li>Gehe zurück auf 0 und spiele einzelne Spiele. Prüfe bei jedem: Wann gewinnt Bleiben?</li>
            <li>Spiele 1.000 Spiele. Welchen Brüchen nähern sich die beiden Säulen?</li>
            <li>Beginne eine neue Serie. Findest du eine, in der Bleiben nach 100 Spielen vorn liegt?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bedeutet P(A | B)?",
        choices: [
          "Die Wahrscheinlichkeit, dass A und B beide eintreten",
          "Die Wahrscheinlichkeit von A unter den Fällen, in denen B gilt",
          "Die Wahrscheinlichkeit von B unter den Fällen, in denen A gilt",
          "Die Wahrscheinlichkeit, dass A oder B eintritt",
        ],
        answer: 1,
        explain: "Die Bedingung steht hinter dem Strich: B ist bekannt, nach A wird gefragt.",
      },
      {
        q: "Eine Krankheit betrifft 1\u00a0% der Menschen. Ein guter Test fällt bei einem zufällig gewählten Menschen positiv aus. Warum ist dieser Mensch trotzdem wahrscheinlich gesund?",
        choices: [
          "Weil Tests meistens falsch liegen",
          "Weil Sensitivität und Spezifität zusammen immer genau hundert Prozent ergeben",
          "Weil ein positives Ergebnis bedeutet, dass der Test versagt hat",
          "Weil die wenigen Fehlalarme unter den vielen Gesunden zahlreicher sind als die Kranken",
        ],
        answer: 3,
        explain: "Ein kleiner Anteil einer sehr großen Gruppe kann mehr Menschen sein als ein großer Anteil einer sehr kleinen Gruppe.",
      },
      {
        q: "Ein Test hat eine Sensitivität von 90\u00a0%. Was sagt das?",
        choices: [
          "90\u00a0% der Kranken haben ein positives Ergebnis",
          "90\u00a0% der positiven Ergebnisse gehören zu Kranken",
          "90\u00a0% der Gesunden haben ein negatives Ergebnis",
          "90\u00a0% aller Ergebnisse sind richtig",
        ],
        answer: 0,
        explain: "Sensitivität ist P(positiv | krank). Die zweite Antwort ist P(krank | positiv), eine andere Zahl.",
      },
      {
        q: "Wie groß ist beim Drei-Türen-Spiel mit einem Moderator, der wissentlich eine Ziege zeigt, die Gewinnwahrscheinlichkeit beim Wechseln?",
        choices: ["1/3", "1/2", "2/3", "3/4"],
        answer: 2,
        explain: "Die erste Wahl stimmt in 1/3 der Spiele; in den anderen 2/3 bekommt man durch Wechseln das Auto.",
      },
      {
        q: "Aus einem Blatt mit 52 Karten wird eine Karte gezogen, und man weiß, dass sie ein Herz ist. Wie groß ist die Wahrscheinlichkeit, dass es das Herz-Ass ist?",
        choices: ["1/52", "1/13", "1/4", "4/13"],
        answer: 1,
        explain: "Es gibt 13 Herzkarten, und eine davon ist das Ass.",
      },
    ],
    problems: [
      {
        prompt: "Von 1.000 Menschen sind 20 krank. Der Test findet 18 der 20 und gibt bei 49 der 980 Gesunden Fehlalarm. Wie groß ist P(krank | positiv)? Gib eine Dezimalzahl an.",
        answer: 0.2687,
        unit: "",
        tolerancePct: 1.5,
        hint: "Wie viele positive Tests gibt es insgesamt, und wie viele davon gehören zu Kranken?",
        explain: "18 + 49 = 67 positive Tests, davon 18 richtig: 18 / 67 ≈ 0,269.",
      },
      {
        prompt: "In einem Beutel liegen 3 rote und 2 blaue Murmeln. Zwei werden gezogen, ohne die erste zurückzulegen. Wie groß ist die Wahrscheinlichkeit, dass beide rot sind?",
        answer: 0.3,
        unit: "",
        hint: "P(erste rot) mal P(zweite rot | erste rot).",
        explain: "3/5 · 2/4 = 6/20 = 0,3.",
      },
      {
        prompt: "An einer Schule kommen 40\u00a0% der Kinder mit dem Bus. Von ihnen kommen 25\u00a0% mindestens einmal im Monat zu spät, von den anderen 10\u00a0%. Welcher Anteil aller Kinder kommt mindestens einmal im Monat zu spät?",
        answer: 0.16,
        unit: "",
        hint: "Addiere die beiden Gruppen: 0,4 · 0,25 und 0,6 · 0,10.",
        explain: "0,10 + 0,06 = 0,16, also 16\u00a0%.",
      },
    ],
  },

  /* ================================================================ */
  "random-variables": {
    Theory: () => (
      <>
        <h2>Eine Zahl, die vom Zufall abhängt</h2>
        <p>
          Eine <strong>Zufallsgröße</strong> (Zufallsvariable) ist eine Zahl, deren Wert ein
          Zufallsexperiment bestimmt: die Augensumme zweier Würfel, die Anzahl der Kopfwürfe bei zehn Würfen, der Gewinn in einer Lotterie. Ihre <strong>Verteilung</strong> listet jeden
          möglichen Wert mit seiner Wahrscheinlichkeit auf. Das ist der theoretische Zwilling des
          Histogramms aus Einheit 0: Das Histogramm zeigt, was geschehen ist, die Verteilung, was auf
          lange Sicht geschieht.
        </p>

        <h2>Erwartungswert</h2>
        <p>
          Der <strong>Erwartungswert</strong> einer Zufallsgröße X ist der Durchschnitt, den man über
          sehr viele Wiederholungen erhielte. Multipliziere jeden Wert mit seiner Wahrscheinlichkeit
          und addiere:
        </p>
        <div className="formula">
          E(X) = x₁ · p₁ + x₂ · p₂ + … + xₖ · pₖ
          <span className="note">für einen Würfel: (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3,5</span>
        </div>
        <p>
          Der Name ist unglücklich. Niemand erwartet, dass ein Würfel 3,5 zeigt. Der Erwartungswert
          ist ein Mittelwert auf lange Sicht, und er muss überhaupt kein mögliches Ergebnis sein.
        </p>

        <h2>Was ein Spiel wert ist</h2>
        <p>
          Ein Glücksspiel ist <strong>fair</strong>, wenn die erwartete Auszahlung dem Einsatz
          entspricht. Beim europäischen Roulette hat der Kessel 37 Fächer. Ein Einsatz von 1 auf eine
          einzelne Zahl bringt 36 zurück (den Einsatz plus 35), wenn sie fällt. Die erwartete
          Auszahlung ist 36 · 1/37 ≈ 0,973, also verliert jeder Einsatz von 1 im Schnitt 2,7 Cent.
          Kein einzelner Abend zeigt das, weil die Streuung eines einzelnen Einsatzes groß ist; ein
          Kasino sieht es zuverlässig, weil es Millionen Runden spielt. Das Gesetz der großen Zahlen
          ist sein Geschäftsmodell.
        </p>
        <p>
          Eine Versicherung rechnet genauso, nur umgekehrt: Der Käufer nimmt einen kleinen sicheren
          Verlust hin, die Prämie, um das kleine Risiko eines ruinösen Verlusts loszuwerden. Ein
          negativer Erwartungswert kann ein vernünftiger Kauf sein, wenn es die Streuung ist, die
          wehtut.
        </p>

        <h2>Erfolge zählen: die Binomialverteilung</h2>
        <p>
          Viele Fragen haben dasselbe Gerüst. Eine feste Anzahl n von Versuchen, jeder entweder ein
          Erfolg oder nicht, alle mit derselben Erfolgswahrscheinlichkeit p, keiner beeinflusst einen
          anderen. Die Anzahl der Erfolge X folgt dann der <strong>Binomialverteilung</strong>:
        </p>
        <div className="formula">
          P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ
          <span className="note">C(n, k) = n! / (k! · (n − k)!) zählt die Möglichkeiten, k Erfolge auf n Versuche zu verteilen</span>
        </div>
        <p>
          Die Formel liest sich von rechts nach links: Eine bestimmte Abfolge mit k Erfolgen und
          n − k Misserfolgen hat die Wahrscheinlichkeit pᵏ · (1 − p)ⁿ⁻ᵏ, und es gibt C(n, k) solche
          Abfolgen. Für dreimal Kopf in fünf Würfen: C(5, 3) = 10 Abfolgen, jede mit
          Wahrscheinlichkeit 1/32, zusammen 10/32 ≈ 0,31.
        </p>
        <p>Mitte und Streuung haben kurze Formeln:</p>
        <div className="formula">
          E(X) = n · p        σ = √( n · p · (1 − p) )
        </div>
        <p>
          In 100 Würfen erwartet man 50-mal Kopf, plus oder minus etwa 5. Beachte, dass die Streuung
          nur mit der Wurzel aus n wächst: viermal so viele Versuche, doppelte Streuung. Diese Wurzel
          kehrt im ganzen Kurs wieder.
        </p>
        <div className="callout note">
          <span className="co-title">Prüfe die vier Bedingungen</span>
          <p>
            Feste Anzahl von Versuchen, zwei Ausgänge, jedes Mal dieselbe Wahrscheinlichkeit,
            unabhängige Versuche. Karten ziehen ohne Zurücklegen verletzt die dritte und die vierte.
            Regentage einer Woche zu zählen verletzt die vierte, denn Regen kommt gern an
            aufeinanderfolgenden Tagen.
          </p>
        </div>
        <p>
          Der radioaktive Zerfall ist das großartigste Beispiel dieser Lektion: Jeder Kern hat
          dieselbe feste Wahrscheinlichkeit, in der nächsten Sekunde zu zerfallen, und aus gewaltigen Anzahlen
          entsteht die regelmäßige Halbwertszeit. Siehe die Vector-Lektion zur Halbwertszeit.
        </p>
      </>
    ),
    lab: {
      title: "Erfolge zählen",
      intro: (
        <>
          <p>
            Die Säulen geben die exakte Binomialwahrscheinlichkeit für jede Anzahl von Erfolgen an.
            Die Punkte zeigen, wie oft jede Anzahl in 1.000 simulierten Runden mit n Versuchen
            tatsächlich vorkam.
          </p>
          <ul>
            <li>Mit n = 20 und p = 0,5: Wie wahrscheinlich sind genau 10 Erfolge? Ist das „erwartete“ Ergebnis überhaupt das wahrscheinliche?</li>
            <li>Schiebe p in Richtung 0,1. Wie ändert sich die Form?</li>
            <li>Erhöhe n von 10 auf 40 bei p = 0,5 und beobachte die Standardabweichung. Vervierfacht sie sich?</li>
            <li>Ziehe mehrmals eine neue Simulation. Wie weit weichen die Punkte von den Säulen ab?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Was ein Spiel wert ist",
      intro: (
        <>
          <p>
            Der Kontostand eines Spielers über eine Serie von Spielen. Die Gerade ist der
            Erwartungswert mal der Anzahl der Spiele; das gestrichelte Band zeigt, wo nach jeder
            einzelnen Spielzahl etwa 95 von 100 Serien liegen. Das Rubbellos und seine Gewinne sind erfunden.
          </p>
          <ul>
            <li>Roulette, 10 Spiele, mehrere neue Serien: Wie oft endet der Spieler im Plus?</li>
            <li>Nun 10.000 Spiele. Wo liegt der Kontostand im Vergleich zur erwarteten Geraden?</li>
            <li>Baue ein eigenes Spiel mit 25&nbsp;% Gewinnchance. Welche Auszahlung macht es fair?</li>
            <li>Vergleiche die Standardabweichung je Spiel beim Münzspiel und beim Rubbellos. Was bedeutet ein großer Wert für den Spieler?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist der Erwartungswert einer Zufallsgröße?",
        choices: [
          "Der wahrscheinlichste einzelne Wert",
          "Der Wert, der als Nächstes eintritt",
          "Die Mitte der möglichen Werte",
          "Der Durchschnitt auf lange Sicht über viele Wiederholungen",
        ],
        answer: 3,
        explain: "Er ist ein mit Wahrscheinlichkeiten gewichtetes Mittel. Er muss nicht wahrscheinlich sein, nicht einmal möglich.",
      },
      {
        q: "Ein Spiel kostet 2 Euro. Mit Wahrscheinlichkeit 1/10 zahlt es 15 Euro aus, sonst nichts. Wie groß ist das erwartete Ergebnis je Spiel?",
        choices: ["Ein Verlust von 0,50 Euro", "Ein Gewinn von 0,50 Euro", "Ein Verlust von 2 Euro", "Genau null: Das Spiel ist fair"],
        answer: 0,
        explain: "Erwartete Auszahlung 15 · 0,1 = 1,50, abzüglich des Einsatzes von 2: −0,50.",
      },
      {
        q: "Welche Situation passt zur Binomialverteilung?",
        choices: [
          "Die Anzahl der Asse unter fünf ohne Zurücklegen gezogenen Karten",
          "Die Anzahl der Sechsen in zehn Würfen eines Würfels",
          "Die Anzahl der Würfe, bis die erste Sechs fällt",
          "Die Körpergröße von zehn zufällig gewählten Menschen",
        ],
        answer: 1,
        explain: "Feste Versuchszahl, Erfolg oder nicht, gleiche Wahrscheinlichkeit, unabhängig. Ziehen ohne Zurücklegen ändert die Wahrscheinlichkeit.",
      },
      {
        q: "Eine faire Münze wird 400-mal geworfen. Wie groß ist ungefähr die Standardabweichung der Anzahl der Kopfwürfe?",
        choices: ["100", "200", "10", "20"],
        answer: 2,
        explain: "√(400 · 0,5 · 0,5) = √100 = 10.",
      },
      {
        q: "Warum verdient ein Kasino zuverlässig am Roulette, obwohl einzelne Spieler oft gewinnen?",
        choices: [
          "Weil der Kessel manipuliert ist",
          "Weil Spieler, die mehrmals hintereinander gewinnen, höflich gebeten werden zu gehen",
          "Weil sich der kleine negative Erwartungswert über sehr viele Spiele summiert",
          "Weil die Bank jede zweite Runde gewinnt",
        ],
        answer: 2,
        explain: "Das Gesetz der großen Zahlen: Über Millionen Einsätze liegt das Durchschnittsergebnis sehr nahe am Erwartungswert.",
      },
    ],
    problems: [
      {
        prompt: "Ein Tombolalos kostet 1 Euro. Eines von 100 Losen gewinnt 50 Euro, die übrigen nichts. Wie groß ist das erwartete Ergebnis je Los in Euro (negativ bei Verlust)?",
        answer: -0.5,
        unit: "€",
        hint: "Erwartete Auszahlung minus Preis.",
        explain: "50 · 0,01 = 0,50 erwartete Auszahlung; 0,50 − 1 = −0,50.",
      },
      {
        prompt: "Eine faire Münze wird 5-mal geworfen. Wie groß ist die Wahrscheinlichkeit für genau 2-mal Kopf?",
        answer: 0.3125,
        unit: "",
        hint: "C(5, 2) = 10 Abfolgen, jede mit Wahrscheinlichkeit 1/32.",
        explain: "10 / 32 = 0,3125.",
      },
      {
        prompt: "Eine Basketballspielerin trifft jeden Freiwurf mit Wahrscheinlichkeit 0,8. Wie groß ist die Standardabweichung der Anzahl der Treffer in 100 Würfen?",
        answer: 4,
        unit: "",
        hint: "σ = √(n · p · (1 − p)).",
        explain: "√(100 · 0,8 · 0,2) = √16 = 4.",
      },
    ],
  },
};

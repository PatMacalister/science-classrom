import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "novel-premise": {
    Theory: () => (
      <>
        <h2>Was eine Idee romantauglich macht</h2>
        <p>
          Alles aus dem Erzähl-Kern gilt auch für Romane — Wunsch, Hindernis, Wandel, Ursache,
          Spannung. Was sich ändert, ist das <strong>Fassungsvermögen</strong>. Eine Kurzgeschichte
          kann von einer Situation und einer Wendung leben. Ein Roman braucht eine Idee mit genug Raum
          für viele Wendungen: einen Wunsch, der sich von mehreren Seiten angreifen lässt, ein
          Ensemble, dessen eigene Wünsche aufeinanderprallen, eine Welt oder Lage, die ständig neue
          Verwicklungen hervorbringt. Ideen fehlt dieser Raum meist auf zwei Arten:
        </p>
        <ul>
          <li><strong>Zu klein</strong> — ein Problem, eine Lösung. Der Plot ist in Kapitel sechs erledigt, der Rest wird aufgepolstert.</li>
          <li><strong>Zu vage</strong> — ein Schauplatz oder ein Thema ohne Wunsch: „ein Roman über Trauer“, „ein Roman auf einem Leuchtturm“. Es gibt noch nichts, worüber man die erste Szene schreiben könnte.</li>
        </ul>

        <h2>Die Prämisse in einem Satz</h2>
        <p>
          Bevor du plottest, presse die Idee in einen einzigen Satz, der eine{" "}
          <strong>konkrete Hauptfigur</strong>, ihren <strong>Wunsch</strong>, das zentrale{" "}
          <strong>Hindernis</strong> und den <strong>Einsatz</strong> nennt:
        </p>
        <div className="formula">
          [Hauptfigur] muss [Wunsch], doch [Hindernis] — sonst [Einsatz]
          <span className="note">25–40 Wörter anpeilen; braucht es einen zweiten Satz, ist die Idee wahrscheinlich noch nicht klar</span>
        </div>
        <p>
          <em>Eine Hebamme im Ruhestand muss ein Kind finden, das vor vierzig Jahren heimlich geboren
          wurde, doch die einzige Akte verbrannte mit dem alten Krankenhaus — sonst hängt ein
          Unschuldiger für das Verbrechen eines anderen.</em> Sieh, wie viel der Satz schon verrät:
          das Genre (Krimi), das Personal (die Hebamme, das Kind, der Angeklagte, wer auch immer die
          Geburt verborgen hat), den Motor der Verwicklungen (keine Akten, also muss jede Antwort von
          einem Menschen kommen, der Grund zum Lügen hat) und eine tickende Uhr.
        </p>
        <p>
          Die Prämisse ist ein Werkzeug, kein Verkaufstext. Mit ihr prüfst du, ob die Idee alle vier
          Teile hat, misst jede spätere Plotentscheidung daran („dient diese Szene dem Wunsch?“) und
          erklärst dir das Buch an den schlechten Tagen in der Mitte selbst.
        </p>

        <h2>Wie lang ist ein Roman?</h2>
        <p>
          Manuskripte misst man in <strong>Wörtern</strong>, nicht in Seiten, denn die Seitenzahl
          hängt vom Satz ab. Als grobe Orientierung werden für Belletristik für Erwachsene oft diese
          Spannen nach Genre genannt (im englischsprachigen Markt, wo in Wörtern gerechnet wird;
          deutsche Verlage rechnen oft in Normseiten):
        </p>
        <ul>
          <li>Liebesroman, Krimi: etwa 70.000–90.000 Wörter</li>
          <li>Thriller: etwa 80.000–100.000</li>
          <li>Literarische Prosa: etwa 70.000–100.000</li>
          <li>Fantasy und Science-Fiction: etwa 100.000–130.000 (Welten kosten Wörter)</li>
          <li>Unter etwa 40.000 Wörtern spricht man meist von einer <em>Novelle</em>, unter etwa 17.500 von einer <em>Kurzgeschichte</em> (die genauen Grenzen variieren je nach Organisation)</li>
        </ul>
        <p>
          Diese Spannen sind keine Gesetze, und für ein Debüt zählen sie mehr als für etablierte
          Autorinnen. Aber sie helfen, eine Idee zu bemessen. Bei grob 250 Wörtern pro gedruckter
          Seite sind 80.000 Wörter etwa 320 Seiten; in Kapitel zu 3.000–4.000 Wörtern geteilt, sind es
          zwanzig bis fünfundzwanzig Kapitel.
        </p>

        <div className="callout note">
          <span className="co-title">Was eine Idee größer macht</span>
          <p>
            Der Umfang wächst mit drei Dingen: dem <strong>Personal</strong> (jede Figur mit eigenem
            Wunsch kann einen Nebenstrang tragen), der <strong>Welt</strong> (eine erfundene Welt oder
            ein fremder Schauplatz kostet Wörter, um sie zu zeigen) und der Zahl der{" "}
            <strong>Handlungsstränge</strong>, die der Einsatz tragen kann. Eine kleine Idee wächst
            durch eine zweite Erzählperspektive oder einen Nebenstrang, der den Hauptstrang unter Druck
            setzt — nicht durch Füllmaterial.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Prämissen-Baukasten",
      intro: (
        <>
          <p>Setz eine Prämisse aus vier Teilen zusammen. Jeder Teil bringt Gewicht mit — Personal, Welt, Nebenstränge — und die Anzeige schätzt, wie viele Wörter die Idee von sich aus verlangt, gemessen an der üblichen Spanne des Genres.</p>
          <ul>
            <li>Tausche nur den Einsatz vom Familienhof gegen zwei Königreiche im Krieg. Sieh, wie der Umfang springt.</li>
            <li>Finde eine Kombination, die für einen Roman zu klein ist. Lass sie dann wachsen, indem du einen Teil änderst — welcher bewirkt am meisten?</li>
            <li>Wechsle bei gleicher Prämisse das Genre. Ist das eine Fantasy-Idee oder eine Krimi-Idee?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Krimi ist mit 85.000 Wörtern geplant. Wie viele Seiten sind das bei grob 250 Wörtern pro gedruckter Seite?",
        answer: 340,
        unit: "Seiten",
        hint: "Teile die Wortzahl durch die Wörter pro Seite.",
        explain: "85.000 ÷ 250 = 340 Seiten.",
      },
      {
        prompt: "Ein Manuskript mit 80.000 Wörtern wird in Kapitel zu etwa 3.200 Wörtern geteilt. Wie viele Kapitel sind das?",
        answer: 25,
        unit: "Kapitel",
        hint: "Gesamtwörter ÷ Wörter pro Kapitel.",
        explain: "80.000 ÷ 3.200 = 25 Kapitel.",
      },
      {
        prompt: "Dein Fantasy-Entwurf hat 64.000 Wörter, und die übliche Spanne des Genres beginnt bei 100.000. Wie viele Wörter fehlen bis zum unteren Rand der Spanne?",
        answer: 36000,
        unit: "Wörter",
        hint: "Zieh ab, was du hast, vom Ziel.",
        explain: "100.000 − 64.000 = 36.000 Wörter — gut ein Drittel mehr Buch. Lass es durch einen Nebenstrang oder eine zweite Perspektive wachsen, nicht durch Füllmaterial.",
      },
    ],
    quiz: [
      {
        q: "Welche vier Teile hat eine tragfähige Ein-Satz-Prämisse in dieser Lektion?",
        choices: [
          "Schauplatz, Thema, Genre und Titel",
          "Anfang, Mitte, Ende und Epilog",
          "Hauptfigur, Wunsch, Hindernis und Einsatz",
          "Erzähler, Tempus, Länge und Zielgruppe",
        ],
        answer: 2,
        explain:
          "Eine konkrete Hauptfigur, was sie tun muss, was im Weg steht und was verloren geht, wenn sie scheitert.",
      },
      {
        q: "„Ein Roman über Trauer, auf einem Leuchtturm.“ Was ist das Hauptproblem dieser Idee, so wie sie dasteht?",
        choices: [
          "Leuchttürme sind abgenutzt",
          "Sie hat ein Thema und einen Schauplatz, aber keinen Wunsch — es gibt nichts, worüber man die erste Szene schreiben könnte",
          "Trauer ist zu traurig für einen Roman",
          "Sie ist zu lang für eine Prämisse",
        ],
        answer: 1,
        explain:
          "Ein Thema und ein Ort sind noch keine Geschichte. Jemand muss etwas wollen, und etwas muss im Weg stehen.",
      },
      {
        q: "Warum misst man Manuskripte in Wörtern statt in Seiten?",
        choices: [
          "Die Seitenzahl hängt vom Satz ab, die Wortzahl nicht",
          "Wörter lassen sich leichter von Hand zählen",
          "Verlage zahlen pro Wort",
          "Seiten verwendet man nur bei Gedichten",
        ],
        answer: 0,
        explain:
          "Derselbe Text kann je nach Schrift und Layout 250 oder 400 Seiten füllen. Wörter sind ein stabiles Maß.",
      },
      {
        q: "Welches Genre ist nach gängigen Branchenangaben meist am längsten?",
        choices: [
          "Liebesroman",
          "Krimi",
          "Literarische Prosa",
          "Fantasy",
        ],
        answer: 3,
        explain:
          "Fantasy und Science-Fiction laufen oft auf 100.000–130.000 Wörter: Erfundene Welten kosten Wörter.",
      },
      {
        q: "Deine Idee fühlt sich für einen Roman zu klein an. Wie lässt du sie am besten wachsen?",
        choices: [
          "Jeder Szene mehr Beschreibung hinzufügen",
          "Einen Nebenstrang oder eine zweite Perspektive hinzufügen, die den Hauptplot unter Druck setzt",
          "Den Höhepunkt zweimal erzählen",
          "Jedes Kapitel länger machen",
        ],
        answer: 1,
        explain:
          "Der Umfang wächst mit Personal, Welt und Strängen. Ein Nebenstrang, der den Hauptwunsch verkompliziert, fügt Geschichte hinzu, kein Füllmaterial.",
      },
    ],
  },

  /* ================================================================ */
  "point-of-view": {
    Theory: () => (
      <>
        <h2>Die Kamera und der Kopf</h2>
        <p>
          Die <strong>Erzählperspektive</strong> sind zwei Entscheidungen auf einmal: aus{" "}
          <em>wessen</em> Sicht erzählt wird und <em>wie nah</em> die Erzählung am Innenleben dieser
          Person steht. Jede Perspektive öffnet manche Türen und verschließt andere. Die Aufgabe der
          Romanautorin ist, diejenige zu wählen, deren verschlossene Türen der Geschichte helfen —
          ein Krimi braucht verschlossene Türen.
        </p>

        <h2>Die wichtigsten Möglichkeiten</h2>
        <ul>
          <li>
            <strong>Ich-Erzählung</strong> — „Ich sah zu, wie der Wein sich im Tischtuch ausbreitete.“
            Der Erzähler ist eine Figur. Größte Nähe und Stimme; streng begrenzt auf das, was diese
            Person wahrnimmt, erinnert oder vermutet. In andere Köpfe kann der Leser nicht sehen.
          </li>
          <li>
            <strong>Personale Er-/Sie-Erzählung</strong> — „Sie sah zu, wie der Wein sich ausbreitete.
            Natürlich war es Ben.“ Erzählt mit „er“ oder „sie“, sitzt aber jeweils in einer Figur und
            gleitet oft ohne „dachte sie“ in deren Gedanken (erlebte Rede). Fast so nah wie die
            Ich-Form, erlaubt aber an Kapitel- oder Szenengrenzen den Wechsel zu einer anderen
            Perspektivfigur.
          </li>
          <li>
            <strong>Auktoriale Erzählung</strong> — ein allwissender Erzähler: jeder Kopf, was
            anderswo geschieht, sogar die Zukunft. Weit, weise und beweglich, um den Preis der Nähe;
            die Gefahr ist das „Kopfspringen“, so schnelles Wechseln zwischen Innenwelten, dass der
            Leser nirgends zu Hause ist.
          </li>
          <li>
            <strong>Neutrale Erzählung</strong> (Kameraauge) — nur, was sich filmen ließe: Handlungen
            und Dialog, keine Gedanken. Kühl und geheimnisvoll; jedes Gefühl muss der Leser aus dem
            Verhalten erschließen.
          </li>
        </ul>

        <h2>Das Tempus gehört zur Kamera</h2>
        <p>
          Das <strong>Präteritum</strong> ist die Grundform des Erzählens und wirkt auf die meisten
          Leser unsichtbar. In der Ich-Form deutet es zudem auf einen zurückblickenden Erzähler — der
          also wissen <em>kann</em>, wie alles ausgeht: „Ich wusste noch nicht, dass es unser letztes
          gemeinsames Abendessen sein würde.“ Dieser Rückblick ist ein starkes Mittel der Vorausdeutung.
          Das <strong>Präsens</strong> schafft Unmittelbarkeit — niemand weiß, wie es endet, nicht
          einmal der Erzähler — und ist in Gegenwarts- und Jugendliteratur verbreitet. Keins ist
          besser; beide aus Versehen zu mischen ist schlechter als jedes.
        </p>
        <div className="formula">
          was der Leser wissen kann = was die Perspektive wissen kann
          <span className="note">Ich und personal: nur, was diese Person wahrnimmt oder denkt · neutral: nur das Sichtbare · auktorial: alles</span>
        </div>

        <h2>Wählen</h2>
        <p>
          Frag: <em>Wessen Geschichte ist das — wer verändert sich am meisten?</em> Diese Person ist
          die natürliche Perspektivfigur. <em>Was darf der Leser erst am Ende erfahren?</em> Eine
          Perspektive, die es weiß, lässt sich nicht verwenden, ohne zu schummeln.{" "}
          <em>Wie groß ist die Welt?</em> Epische Geschichten mit Heeren und Höfen brauchen oft
          mehrere personale Perspektiven, eine pro Kapitel. Dann bleib bei deiner Wahl: Eine
          verrutschte Perspektive (ein Absatz in Adas Kopf in einem Kapitel, das Ben gehört) ist einer
          der häufigsten Gründe, warum Lektorinnen ein Manuskript weglegen.
        </p>
        <div className="callout note">
          <span className="co-title">Mehrere Perspektiven, eine pro Szene</span>
          <p>
            Viele Romane nutzen zwei bis vier personale Perspektivfiguren. Die Hausregel der meisten
            Autoren: <strong>ein Kopf pro Szene</strong> und ein sichtbarer Bruch (Kapitel oder
            Leerzeile) vor dem Wechsel. Jede Perspektivfigur sollte etwas anderes wollen — sonst
            bringen die zusätzlichen Köpfe Seiten, aber keine Geschichte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Perspektiv-Kamera",
      intro: (
        <>
          <p>Ein Abendessen, vier Gäste, acht Informationen. Wähle eine Perspektive, klick einen Gast an, um in seinen Kopf zu wechseln, und sieh, was die Seite sagen kann und was nicht.</p>
          <ul>
            <li>Beginne personal bei Ada. Klick dann Dev an: Wer hat gesehen, wie Clara die Gabel nahm?</li>
            <li>Wechsle zur Ich-Form und schalte das Tempus um. Welche Information erscheint nur im Präteritum — und warum?</li>
            <li>Geh auf neutral, dann auf auktorial. Was gewinnt oder verliert das Rätsel?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was kann die personale Er-/Sie-Erzählung preisgeben?",
        choices: [
          "Alles, was irgendeine Figur denkt",
          "Nur Dialog und Handlungen",
          "Die Gedanken und Wahrnehmungen der aktuellen Perspektivfigur",
          "Die Zukunft jeder Figur",
        ],
        answer: 2,
        explain:
          "Die personale Erzählung sitzt jeweils in einer Figur: was sie sieht, denkt und fühlt — kein anderer Kopf.",
      },
      {
        q: "Ein Ich-Erzähler sagt: „Ich wusste noch nicht, dass es unser letztes Abendessen war.“ Was macht das möglich?",
        choices: [
          "Das Präteritum deutet auf einen zurückblickenden Erzähler, der wissen kann, wie es ausging",
          "Die Ich-Form kennt immer die Zukunft",
          "Das Präsens erlaubt Rückblick",
          "Es ist ein Perspektivfehler",
        ],
        answer: 0,
        explain:
          "Ein rückblickender Ich-Erzähler erzählt im Nachhinein, also stehen ihm Rückblick und Vorausdeutung zur Verfügung.",
      },
      {
        q: "Was ist „Kopfspringen“?",
        choices: [
          "Kapitelweise zwischen zwei Perspektivfiguren wechseln",
          "Die Ich-Form in einer Fortsetzung verwenden",
          "Im Präsens schreiben",
          "Innerhalb einer Szene zwischen den Köpfen der Figuren springen, sodass der Leser nirgends zu Hause ist",
        ],
        answer: 3,
        explain:
          "Schnelle, unangekündigte Wechsel zwischen Innenwelten sind das klassische Risiko der auktorialen Erzählung. Die meisten Autoren halten sich an einen Kopf pro Szene.",
      },
      {
        q: "Dein Krimi lebt davon, dass der Leser den Dieb nicht kennt. Welche Perspektive lässt sich am schwersten ohne Schummeln verwenden?",
        choices: [
          "Ein neutrales Kameraauge",
          "Die personale oder Ich-Perspektive des Diebs selbst",
          "Die personale Perspektive der Ermittlerin",
          "Die Ich-Perspektive einer unbeteiligten Zeugin",
        ],
        answer: 1,
        explain:
          "Eine Perspektive, die das Geheimnis kennt, muss es verraten oder die eigenen Gedanken verbergen — was Leser als Betrug empfinden.",
      },
      {
        q: "Was lässt die neutrale Erzählung (Kameraauge) weg?",
        choices: [
          "Alle Gedanken — Gefühle erschließt der Leser aus Verhalten und Dialog",
          "Allen Dialog",
          "Jede Beschreibung des Schauplatzes",
          "Alle Handlungen",
        ],
        answer: 0,
        explain:
          "Die Kamera zeichnet nur auf, was sich filmen ließe. Sie ist kühl und geheimnisvoll; jedes Gefühl muss von außen gelesen werden.",
      },
    ],
  },

  /* ================================================================ */
  "cast-and-subplots": {
    Theory: () => (
      <>
        <h2>Jeder will etwas</h2>
        <p>
          In einer Kurzgeschichte dürfen Nebenfiguren Funktionen sein — der Kellner, die Nachbarin.
          Ein Roman hat Platz, sie zu Menschen zu machen, und Leser merken, wenn sie es nicht sind.
          Der einfachste Test für jede wichtige Nebenfigur: <strong>Was will sie, und wie steht das der
          Hauptfigur im Weg oder hilft ihr?</strong> Eine beste Freundin, die will, dass die Hauptfigur
          zu Hause bleibt, ein Rivale, der denselben Preis will, ein Mentor, der etwas verbirgt — jeder
          Wunsch ist ein möglicher Nebenstrang.
        </p>
        <p>
          Nützliche Rollen kehren in vielen Geschichten wieder: die <strong>Kontrastfigur</strong>,
          deren Gegensatz die Züge der Hauptfigur sichtbar macht, der <strong>Mentor</strong>, der
          Wissen weitergibt und dann gehen muss, der <strong>Antagonist</strong>, dessen Wunsch dem der
          Heldin direkt entgegensteht, der <strong>Verbündete</strong> mit einer anderen Methode.
          Rollen sind ein Ausgangspunkt; lebendig wird eine Figur, wenn ihr Wunsch dich überrascht.
        </p>

        <h2>A-, B- und C-Plot</h2>
        <p>
          Viele Autoren benennen die Stränge eines Romans nach ihrer Wichtigkeit:
        </p>
        <ul>
          <li><strong>A-Plot</strong> — die Hauptgeschichte: der Wunsch der Hauptfigur und das zentrale Hindernis. Er kommt in den meisten Kapiteln vor und beginnt im ersten.</li>
          <li><strong>B-Plot</strong> — meist eine Beziehung (Liebe, Freundschaft, Familie), die die innere Geschichte trägt; oft liefert er das Thema oder die Lektion, die der A-Plot braucht.</li>
          <li><strong>C-Plot</strong> — ein kleinerer Strang, oft der eigene Wunsch einer Nebenfigur, der Textur und Verwicklung bringt.</li>
        </ul>
        <p>
          Nebenstränge verdienen ihren Platz, indem sie <strong>den Hauptstrang berühren</strong>. Die
          Liebesgeschichte erschwert den Coup (sie kann die Stadt nicht verlassen); das Geheimnis des
          Mentors erweist sich als fehlendes Puzzlestück des A-Plots. Ein Nebenstrang, der den A-Plot
          nie berührt, liest sich wie ein zweiter Roman, der den ersten unterbricht.
        </p>

        <h2>Verweben: Rhythmus und Gedächtnis</h2>
        <p>
          Stränge müssen <strong>verwoben</strong> werden, nicht gestapelt. Drei praktische Regeln:
        </p>
        <ul>
          <li><strong>Lass keinen Strang zu lange allein.</strong> Leser vergessen einen Nebenstrang, der für ein Drittel des Buchs verschwindet; kehrt er zurück, wirkt er wie eine Unterbrechung statt wie ein Wiedersehen. Viele Autorinnen berühren jeden aktiven Strang alle paar Kapitel.</li>
          <li><strong>Beginne Nebenstränge früh genug.</strong> Ein Strang, der erst nach der Mitte auftaucht, hat keinen Raum, sich zu entwickeln; er wirkt wie ein Nachgedanke.</li>
          <li><strong>Bring jeden Strang nach Hause.</strong> Jeder Nebenstrang braucht seine eigene Auflösung, am besten im letzten Viertel und am besten im Zusammenprall mit dem Höhepunkt des A-Plots.</li>
        </ul>
        <div className="formula">
          ein Nebenstrang verdient seine Seiten, wenn er den A-Plot berührt, wiederkehrt und sich auflöst
          <span className="note">sonst: streichen oder seine Figur mit einer anderen verschmelzen</span>
        </div>

        <div className="callout note">
          <span className="co-title">Figuren verschmelzen</span>
          <p>
            Erste Fassungen haben oft zu viele Figuren mit ähnlichen Aufgaben. Aus zwei Freundinnen,
            die beide Ratschläge geben, kann eine werden, die mehr zu tun hat — und einen stärkeren
            Wunsch. Weniger, vollere Figuren schlagen fast immer mehr, dünnere.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Handlungswebstuhl",
      intro: (
        <>
          <p>Drei Stränge — der Hauptplot, eine Liebesgeschichte und das Geheimnis eines Mentors — über vierundzwanzig Kapitel. Klick Zellen an, um einen Strang in ein Kapitel zu weben; der Webstuhl umrandet alles, wobei ein Leser den Faden verlieren würde.</p>
          <ul>
            <li>Der vernachlässigte Entwurf hat mehrere Probleme. Lies die Hinweise und behebe sie Klick für Klick.</li>
            <li>Stell das Leser-Gedächtnis auf drei Kapitel: Wie oft muss jetzt jeder Strang wiederkehren?</li>
            <li>Lade den verwobenen Entwurf und vergleiche. Kein Kapitel trägt alle drei Stränge zugleich — sie wechseln sich ab.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist der einfachste Test, ob eine Nebenfigur mehr als Mobiliar ist?",
        choices: [
          "Ob sie einen Namen hat",
          "Ob sie im ersten Kapitel vorkommt",
          "Ob sie etwas will, das der Hauptfigur hilft oder sie behindert",
          "Ob sie eine äußere Beschreibung hat",
        ],
        answer: 2,
        explain:
          "Ein Wunsch macht eine Figur handlungsfähig — und schafft einen möglichen Nebenstrang, der auf die Hauptgeschichte drückt.",
      },
      {
        q: "Was unterscheidet den B-Plot meist vom A-Plot?",
        choices: [
          "Der B-Plot ist oft eine Beziehung, die die innere Geschichte oder das Thema trägt",
          "Der B-Plot spielt immer in der Vergangenheit",
          "Der B-Plot wird von einem anderen Erzähler erzählt",
          "Der B-Plot wird zuerst aufgelöst",
        ],
        answer: 0,
        explain:
          "Der A-Plot ist der äußere Wunsch; der B-Plot ist häufig der Liebes-, Freundschafts- oder Familienstrang, durch den die Hauptfigur lernt, was sie braucht.",
      },
      {
        q: "Ein Nebenstrang verschwindet für neun Kapitel und kehrt dann zurück. Was ist das Risiko?",
        choices: [
          "Keins — Leser mögen die Überraschung",
          "Die Kapitelzahl steigt",
          "Die Perspektive wechselt",
          "Die Leser haben ihn vergessen, und seine Rückkehr wirkt wie eine Unterbrechung",
        ],
        answer: 3,
        explain:
          "Zu lange allein gelassene Stränge fallen aus dem Gedächtnis des Lesers. Berühre jeden aktiven Strang alle paar Kapitel.",
      },
      {
        q: "Wann verdient ein Nebenstrang seine Seiten?",
        choices: [
          "Wenn er länger ist als der A-Plot",
          "Wenn er den A-Plot berührt, wiederkehrt und sich auflöst",
          "Wenn er viele neue Figuren einführt",
          "Wenn er einen eigenen Erzähler hat",
        ],
        answer: 1,
        explain:
          "Ein Nebenstrang, der den Hauptplot nie beeinflusst, liest sich wie ein zweiter Roman, der den ersten unterbricht.",
      },
      {
        q: "Dein Entwurf hat zwei Freunde, die der Hauptfigur beide Ratschläge geben und sonst wenig tun. Was ist eine gängige Lösung?",
        choices: [
          "Sie zu einer volleren Figur mit eigenem Wunsch verschmelzen",
          "Einen dritten Freund hinzufügen",
          "Jedem ein Kapitel in der Ich-Form geben",
          "Jeden Dialog mit ihnen streichen",
        ],
        answer: 0,
        explain:
          "Weniger, vollere Figuren schlagen fast immer mehr, dünnere.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "want-and-need": {
    Theory: () => (
      <>
        <h2>Die äußere und die innere Geschichte</h2>
        <p>
          In der ersten Einheit war eine Geschichte ein Wunsch, der auf ein Hindernis trifft. Dieser
          Wunsch ist die <strong>äußere Geschichte</strong>: das sichtbare Ziel, um das sich die
          Handlung ordnet — das Finale gewinnen, den Mörder fassen, das Haus zurückbekommen. Die
          meisten unvergesslichen Figuren tragen außerdem eine <strong>innere Geschichte</strong> in
          sich, und die läuft mit anderem Treibstoff: nicht mit dem, was sie wollen, sondern mit dem,
          was sie <strong>brauchen</strong>. Eine Schwimmerin will den Meistertitel; was sie braucht,
          ist der Glaube, dass sie auch ohne ihn liebenswert wäre.
        </p>
        <p>
          Die beiden Geschichten sind keine Verzierung füreinander. Die reichsten Bögen entstehen,
          wenn sie <em>gegeneinander ziehen</em>: Die Jagd nach dem Wunsch macht das Bedürfnis
          dringlicher, und der Höhepunkt erzwingt eine Wahl zwischen beiden.
        </p>

        <h2>Der Fehler und die Lebenslüge</h2>
        <p>
          Warum sieht die Figur nicht einfach, was sie braucht? Weil etwas in ihr eine{" "}
          <strong>Lebenslüge</strong> schützt — einen falschen Glauben über sich oder die Welt, meist
          aus einer alten Verletzung geboren (Schreibende nennen sie die <em>Wunde</em> oder den{" "}
          <em>Ghost</em>). „Wenn ich aufhöre zu gewinnen, hören sie auf, mich zu lieben.“ „Wer
          vertraut, wird verletzt.“ „Ich bin die Vernünftige; ich darf nicht glücklich sein.“ Auf der
          Seite zeigt sich die Lüge als <strong>Fehler</strong>: als das Verhalten, das sie am Leben
          hält — die Rücksichtslosigkeit, die Kälte, die Aufopferung, die in Wahrheit Angst ist.
        </p>
        <div className="formula">
          Wunde → Lüge → Fehler → (Druck der Handlung) → Wahrheit oder Absturz
          <span className="note">die klassische Form eines Wandlungsbogens: Die Handlung presst den Fehler, bis die Lüge bricht — oder bis sie siegt</span>
        </div>
        <p>
          Wie stark der Fehler ist, zählt dramaturgisch. Eine Lüge, die die Figur beim ersten sanften
          Schubs fallen lässt, war nie wirklich festgehalten, und sie zu überwinden kostet nichts.
          Eine Lüge, an der die Figur festhält und an die sie sich unter wachsendem Druck{" "}
          <em>noch fester klammert</em>, lässt die spätere Wende — meist kurz vor Schluss, nach einem
          dunklen Moment, in den die Lüge sie geführt hat — wie ein Erdbeben wirken.
        </p>

        <h2>Vier Enden, vier Bögen</h2>
        <p>Kreuzt man die beiden Geschichten, erhält man die vier Grundformen:</p>
        <ul>
          <li><strong>Bekommt den Wunsch, lernt das Bedürfnis</strong> — der positive Wandlungsbogen. Befriedigend, und der Normalfall populärer Literatur.</li>
          <li><strong>Bekommt den Wunsch, verfehlt das Bedürfnis</strong> — der hohle Sieg. Die Heldin gewinnt und ist leerer als zuvor; beklemmend, wenn es so gemeint ist.</li>
          <li><strong>Verliert den Wunsch, lernt das Bedürfnis</strong> — der bittersüße Bogen. Das Rennen ist verloren, der Mensch gefunden.</li>
          <li><strong>Verliert beides</strong> — der tragische Absturz. Der Fehler siegt; die Lüge hält bis zum Ende.</li>
        </ul>
        <p>
          Dazu kommt eine fünfte Form, der <strong>flache Bogen</strong>: Die Heldin kennt die
          Wahrheit von Anfang an und bleibt ihr unter Druck treu — verändern tun sich die Menschen
          und die Welt um sie herum. Viele Abenteuerhelden und Detektive funktionieren so.
        </p>

        <div className="callout note">
          <span className="co-title">Der Wunsch muss stark bleiben</span>
          <p>
            Eine reiche innere Geschichte entschuldigt keine schwache äußere. Jagt die Figur nichts
            aktiv, haben Szenen keine Richtung, und die innere Geschichte hat nichts, wogegen sie
            drücken kann. Inneren Wandel <em>zeigen</em> äußere Entscheidungen: Wir sehen, dass sich
            die Schwimmerin verändert hat, wenn sie im Finale etwas tut, das der Sieg verbieten würde.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Bogenformer",
      intro: (
        <>
          <p>Zwei Kurven über die Länge einer Geschichte: die äußere Geschichte (Fortschritt zum Wunsch) und die innere (von der Lüge zur Wahrheit). Forme die Figur mit den Reglern und wähle ein Ende.</p>
          <ul>
            <li>Stell eine große Kluft zwischen Lüge und Wahrheit und einen starken Fehler ein und probier alle vier Enden. Sieh zu, wie die innere Kurve in den dunklen Moment sinkt, bevor sie sich wendet — oder eben nicht.</li>
            <li>Zieh den Griff des Fehlers fast auf null und wähle ein positives Ende: Die Diagnose nennt es zu leicht. Warum?</li>
            <li>Senk die Stärke des Wunsches: Was auch immer die innere Geschichte tut, die äußere bleibt stehen.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Eine Kommissarin will den Mörder fassen; was sie braucht, ist, ihre Familie nicht länger auszusperren. Was ist die innere Geschichte?",
        choices: [
          "Den Mörder fassen",
          "Die Mordermittlung",
          "Lernen, die Familie nicht mehr auszusperren",
          "Das Motiv des Mörders",
        ],
        answer: 2,
        explain:
          "Der Wunsch (den Mörder fassen) treibt die äußere Handlung; das Bedürfnis (Menschen hereinlassen) ist die innere Geschichte, die die Handlung unter Druck setzt.",
      },
      {
        q: "Was ist die „Lebenslüge“ einer Figur im Sinne dieser Lektion?",
        choices: [
          "Ein falscher Glaube über sich oder die Welt, den ihr Fehler schützt",
          "Eine Lüge, die sie in einer Szene einer anderen Figur erzählt",
          "Ein Logikloch, von dem die Autorin hofft, dass es niemand bemerkt",
          "Das Geheimnis, das der Bösewicht verbirgt",
        ],
        answer: 0,
        explain:
          "Die Lebenslüge ist ein innerer Irrglaube — „Ich bin nur so viel wert, wie ich gewinne“ —, meist aus einer Wunde geboren und vom Fehler am Leben gehalten.",
      },
      {
        q: "Warum macht ein starker Fehler einen Wandlungsbogen kraftvoller?",
        choices: [
          "Starke Fehler machen Figuren sympathischer",
          "Leser mögen Figuren, die sich nie ändern",
          "Dann kann die Geschichte den dunklen Moment überspringen",
          "Eine fest gehaltene Lüge aufzugeben kostet wirklich etwas, also wirkt die Wende verdient",
        ],
        answer: 3,
        explain:
          "Lässt die Figur die Lüge beim ersten Schubs fallen, wurde nichts überwunden. Je fester sie gehalten wird, desto größer das Erdbeben, wenn sie bricht.",
      },
      {
        q: "Die Heldin gewinnt die Meisterschaft, ist am Ende aber einsamer und kälter als am Anfang. Welcher Bogen ist das?",
        choices: [
          "Positiver Wandlungsbogen",
          "Hohler Sieg",
          "Flacher Bogen",
          "Bittersüßer Bogen",
        ],
        answer: 1,
        explain:
          "Sie hat den Wunsch bekommen und das Bedürfnis verfehlt: ein hohler Sieg.",
      },
      {
        q: "In einem flachen Bogen…",
        choices: [
          "kennt die Heldin die Wahrheit schon, und stattdessen verändert sich die Welt um sie herum",
          "passiert in der Handlung nichts",
          "hat die Heldin keinen Wunsch",
          "hat die Geschichte keinen Höhepunkt",
        ],
        answer: 0,
        explain:
          "Heldinnen mit flachem Bogen müssen ihren Glauben nicht ändern; sie halten ihn unter Druck und verändern andere. Viele Detektive und Abenteuerhelden funktionieren so.",
      },
    ],
  },

  /* ================================================================ */
  stakes: {
    Theory: () => (
      <>
        <h2>Was auf dem Spiel steht, beantwortet „Na und?“</h2>
        <p>
          Jeder Wunsch lädt den Leser zu einem stillen Einwand ein: <em>Na und, wenn sie es nicht
          bekommt?</em> Die Antwort ist das, was <strong>auf dem Spiel steht</strong> — was beim
          Scheitern verloren geht. Ohne Einsatz ist das Ringen ein Spiel; mit ihm wird jede Szene, in
          der die Figur aufgehalten wird, zu einer Szene, in der etwas Kostbares ein Stück weiter
          entgleitet.
        </p>
        <p>
          Der Einsatz muss <strong>früh</strong> genannt oder gezeigt werden. Wer auf Seite 200
          erfährt, dass der Hof gepfändet wird, wenn die Ernte ausfällt, hat 200 Seiten lang
          jemandem beim Ernten zugesehen. Wer es auf Seite 5 erfährt, beobachtet jede Gewitterwolke.
        </p>

        <h2>Gefühlter Einsatz ist kein gezählter Einsatz</h2>
        <p>
          Hier stolpern Anfänger über ein Paradox. Die <em>Zahl</em> der Gefährdeten zu erhöhen — die
          Stadt, das Land, der Planet — <em>senkt</em> oft, was der Leser fühlt. Ein Planet ist eine
          Abstraktion; ein Gesicht nicht. Was einen Einsatz tatsächlich fühlbar macht, ist eine
          Kombination aus drei Dingen:
        </p>
        <div className="formula">
          gefühlter Einsatz ≈ wie sehr uns die Gefährdeten kümmern × wie endgültig der Verlust × wie persönlich er für die Heldin ist
          <span className="note">ein Arbeitsmodell, kein Gesetz: Steht ein Faktor nahe null, zieht er das ganze Produkt hinunter</span>
        </div>
        <ul>
          <li>
            <strong>Empathie</strong> — der Leser muss Zeit mit dem gefährdeten Menschen verbracht
            und ihn liebgewonnen haben. Das heißt Seiten: Szenen, die ihn wollend zeigen, witzig,
            freundlich, stur.
          </li>
          <li>
            <strong>Unumkehrbarkeit</strong> — Peinlichkeit verblasst, ein Rückschlag lässt sich
            aufholen, ein Tod oder ein Verrat nicht. Je endgültiger der Verlust, desto schwerer wiegt
            er.
          </li>
          <li>
            <strong>Persönlicher Einsatz</strong> — selbst wenn die Gefahr öffentlich ist, binde sie
            an etwas, das der Heldin privat wichtig ist: nicht „die Stadt wird überflutet“, sondern
            „die Stadt wird überflutet, und ihre Tochter liegt im Krankenhaus am Fluss“.
          </li>
        </ul>

        <h2>Öffentlich und persönlich, geschichtet</h2>
        <p>
          Große Geschichten stapeln meist beides. Der öffentliche Einsatz gibt Größe — der Krieg, die
          Epidemie, die Firma, die untergeht. Der persönliche gibt Hitze — die Freundschaft, die den
          Krieg nicht überleben wird, die Mutter, die unter den Kranken ist, die Stelle, die das
          Letzte ist, was die Heldin davon abhält, geschlagen heimzukehren. Gut gebaute Höhepunkte
          lassen die Heldin zwischen beiden wählen oder das eine um den Preis des anderen gewinnen.
        </p>

        <div className="callout note">
          <span className="co-title">Kleiner Einsatz, ernst genommen</span>
          <p>
            Der Einsatz muss nicht groß sein, um zu wirken. Ein Kind, das Angst hat, beim
            Schultheater ausgelacht zu werden, steht vor etwas, das für es alles ist. Das Gefühl des
            Lesers für den Einsatz kommt aus dem Gefühl <em>der Figur</em> — nimmt sie es als Sache
            auf Leben und Tod, und kennen wir sie, dann tun wir es auch.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Einsatz-Messer",
      intro: (
        <>
          <p>Zwei Balken: wie viele Menschen die Handlung in Gefahr bringt und wie viel der Leser tatsächlich fühlt. Dreh an den Reglern und sieh zu, wie die beiden auseinanderlaufen.</p>
          <ul>
            <li>Beginne mit der ganzen Welt in Gefahr und nur zwei Seiten mit der Heldin. Riesige Zahl, kleines Gefühl.</li>
            <li>Wechsle zu „jemand, den die Heldin liebt“, gib dem Leser 15 Seiten mit ihnen und mach den Verlust endgültig.</li>
            <li>Geh zurück zur ganzen Welt und binde sie an den eigenen Wunsch der Heldin. Das ist der Trick der großen Geschichten.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was beantwortet der Einsatz einer Geschichte?",
        choices: [
          "Wo die Geschichte spielt",
          "Wer der Erzähler ist",
          "Wie lang die Geschichte wird",
          "Was verloren geht, wenn die Figur scheitert",
        ],
        answer: 3,
        explain:
          "Der Einsatz beantwortet das „Na und?“ des Lesers — was jedes Mal entgleitet, wenn die Figur aufgehalten wird.",
      },
      {
        q: "Warum kann „die ganze Welt geht unter“ schwächer wirken als „ihr Hund ist weggelaufen“?",
        choices: [
          "Leser mögen keine Science-Fiction",
          "Gefühlter Einsatz hängt davon ab, dass uns ein bestimmter Jemand kümmert, nicht von der Zahl der Gefährdeten",
          "Hunde sind immer interessanter als Menschen",
          "Weltuntergänge sind in literarischer Prosa verboten",
        ],
        answer: 1,
        explain:
          "Ein Planet ist eine Abstraktion; ein Gesicht nicht. Empathie und persönliche Bindung treiben den gefühlten Einsatz viel stärker als die Größenordnung.",
      },
      {
        q: "Welcher Verlust wiegt bei sonst gleichen Bedingungen am schwersten?",
        choices: [
          "Ein peinlicher Moment auf einer Party",
          "Ein verpasster Bus",
          "Eine Freundschaft, zerstört durch einen Verrat, der sich nicht zurücknehmen lässt",
          "Ein verspätetes Prüfungsergebnis",
        ],
        answer: 2,
        explain:
          "Unumkehrbarkeit wiegt schwer: Was sich später zurückholen lässt, kostet weniger als das, was für immer fort ist.",
      },
      {
        q: "Der öffentliche Einsatz eines Thrillers ist ein stadtweiter Stromausfall. Wie wird er fühlbar?",
        choices: [
          "Indem man ihn an etwas bindet, das der Heldin in der Stadt persönlich wichtig ist",
          "Indem man mehr Städte betroffen sein lässt",
          "Indem man das Stromnetz genauer erklärt",
          "Indem man die Heldin aus der Stadt herausnimmt",
        ],
        answer: 0,
        explain:
          "Schichte persönlichen auf öffentlichen Einsatz: Der Stromausfall zählt, weil ihr Vater in einem Krankenhaus ohne Notstrom am Beatmungsgerät hängt.",
      },
      {
        q: "Wo sollte der Einsatz in der Regel etabliert werden?",
        choices: [
          "Beim Höhepunkt, als Überraschung",
          "Erst im letzten Kapitel",
          "Nie ausdrücklich",
          "Früh, damit jedes spätere Hindernis etwas bedroht, das der Leser schon kennt",
        ],
        answer: 3,
        explain:
          "Ein spät enthüllter Einsatz kann die Szenen davor nicht nachträglich aufladen. Früh enthüllt, lässt er jede Gewitterwolke zählen.",
      },
    ],
  },

  /* ================================================================ */
  voice: {
    Theory: () => (
      <>
        <h2>Stimme ist eine Reihe wiederholter Entscheidungen</h2>
        <p>
          Leser sagen, ein Buch habe „eine tolle Stimme“, als wäre das Magie. Ist es nicht. Stimme ist
          die Summe kleiner Entscheidungen, die <em>beständig</em> getroffen werden: zu welchen Wörtern
          jemand greift, wie lange der Atem reicht, bevor er absetzt, welche Haltung alles färbt, was
          er wahrnimmt. Ändere diese Entscheidungen, und dasselbe Ereignis wird zur Geschichte eines
          anderen Menschen. Drei Regler leisten die meiste Arbeit:
        </p>
        <ul>
          <li><strong>Wortwahl</strong> — schlicht oder gedrechselt, fachsprachlich oder volkstümlich, förmlich oder salopp, Fremdwort („initiieren“) oder Erbwort („anfangen“).</li>
          <li><strong>Rhythmus</strong> — Satzlänge und Satzbau. Knapp. Bruchstückhaft. Oder lang, rollend, Nebensatz an Nebensatz, ein Satz, der weiterläuft, weil die Sprecherin nicht aufhören kann.</li>
          <li><strong>Haltung</strong> — die Gefühlslage gegenüber dem Beschriebenen: warm, trocken-ironisch, verbittert, ängstlich, selbstgefällig.</li>
        </ul>

        <h2>Stimme ist, was die Figur bemerkt</h2>
        <p>
          Wortwahl und Rhythmus liegen an der Oberfläche; darunter liegt die <strong>Auswahl</strong>.
          Ein Klempner, der eine überflutete Küche betritt, sieht eine Quetschverschraubung; eine
          Dichterin sieht eine Fläche zitternden Lichts; ein Mieter, der drei Monatsmieten im
          Rückstand ist, sieht das Gesicht des Vermieters. Was eine Stimme <em>bemerkt</em> — und was
          sie demonstrativ übersieht —, verrät dem Leser, wer spricht, bevor es irgendein Adjektiv tut.
          Darum ist Stimme eine Lektion über Figuren, nicht über Stil: Die Stimme ist der Kopf der
          Figur, hörbar gemacht.
        </p>

        <h2>Stimmen im Dialog</h2>
        <p>
          Im Dialog lassen unterscheidbare Stimmen den Leser einem Gespräch auch ohne Redebegleitsätze
          folgen. Ein nützlicher Test: Deck die Namen ab und lies nur die Repliken. Kannst du nicht
          sagen, wer spricht, teilen die Figuren eine Stimme — deine. Gib jeder eine Gewohnheit: Eine
          spricht in Fragen, einer beendet nie einen Satz, eine nennt alle beim vollen Namen, einer
          beantwortet Fragen, die niemand gestellt hat. Gewohnheiten sind billig, und sie wirken.
        </p>
        <div className="callout note">
          <span className="co-title">Mundart mit leichter Hand</span>
          <p>
            Einen Dialekt lautgetreu auszuschreiben („Isch hab dat jesacht“) ermüdet Leser schnell und
            kann wie Spott wirken. Zeig eine regionale oder soziale Stimme lieber über Wortwahl,
            Satzstellung und Rhythmus, mit höchstens gelegentlich einem ausgeschriebenen Wort.
          </p>
        </div>

        <h2>Auch der Erzähler hat eine Stimme</h2>
        <p>
          Selbst ein Er-/Sie-Erzähler, der nie „ich“ sagt, hat Wortwahl, Rhythmus und Haltung. Ein
          ironischer Erzähler lässt den Leser an einem Witz teilhaben, den die Figuren nicht teilen;
          ein schlichter, leiser lässt furchtbare Ereignisse für sich selbst sprechen. Wähle ihn so
          bewusst wie die Stimme einer Figur — und halte ihn beständig, denn ein Erzähler, dessen
          Stimme wackelt, wirkt wie eine Autorin, die sich nicht entschieden hat.
        </p>
        <p>
          Achte im Labor noch auf einen Hebel: die Zeitform. Die saloppen Stimmen erzählen im Präsens
          („also, ich komm nach Hause…“), so wie Menschen Anekdoten tatsächlich mündlich erzählen. Die
          Zeitform gehört dazu, wie eine Stimme klingt.
        </p>
      </>
    ),
    lab: {
      title: "Das Stimmen-Mischpult",
      intro: (
        <>
          <p>Ein Moment — spät heimkommen und die Küche steht unter Wasser —, erzählt von neun verschiedenen Menschen. Wähle Wortwahl und Haltung, stell den Rhythmus ein und sieh zu, wie der Fingerabdruck misst, was du hörst.</p>
          <ul>
            <li>Lass die Haltung fest und wechsle die Wortwahl: Was macht „gedrechselt“ mit den Buchstaben pro Wort?</li>
            <li>Lass die Wörter fest und schieb den Rhythmus von knapp zu einem langen Atemzug. Was wirkt ruhiger? Was gehetzter?</li>
            <li>Vergleiche, was jede Stimme <em>bemerkt</em>: die Katze, den Vermieter, die Farbe des Abends. Diese Auswahl ist Figur.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche drei Regler machen im Modell dieser Lektion den Großteil einer Stimme aus?",
        choices: [
          "Handlung, Schauplatz und Thema",
          "Wortwahl, Rhythmus und Haltung",
          "Zeitform, Person und Kapitellänge",
          "Dialog, Beschreibung und Handlung",
        ],
        answer: 1,
        explain:
          "Wortwahl, Satzbau und Gefühlshaltung — beständig wiederholt — hört der Leser als Stimme.",
      },
      {
        q: "Ein Klempner, eine Dichterin und ein besorgter Mieter betreten dieselbe überflutete Küche. Was verrät am meisten, wer spricht?",
        choices: [
          "Die Länge des Absatzes",
          "Ob der Text im Präteritum oder Präsens steht",
          "Die Zahl der Adjektive",
          "Was jeder von ihnen bemerkt",
        ],
        answer: 3,
        explain:
          "Auswahl kommt vor Stil: die Verschraubung, das Licht auf dem Wasser, das Gesicht des Vermieters. Was eine Stimme bemerkt, ist der Kopf der Figur, hörbar gemacht.",
      },
      {
        q: "Du deckst in einem Dialog die Namen ab und kannst nicht sagen, wer was sagt. Was deutet das an?",
        choices: [
          "Die Figuren teilen eine Stimme — die der Autorin",
          "Der Dialog ist gut ausbalanciert",
          "Die Szene braucht mehr Redebegleitsätze",
          "Die Szene ist zu kurz",
        ],
        answer: 0,
        explain:
          "Unterschiedliche Figuren klingen unterschiedlich. Gib jeder Sprechgewohnheiten und eine eigene Sicht, damit die Repliken sie verraten.",
      },
      {
        q: "Was ist der übliche Rat für das Schreiben eines Dialekts?",
        choices: [
          "Jedes Wort lautgetreu ausschreiben, der Echtheit wegen",
          "Figuren aus Regionen ganz vermeiden",
          "Ihn vor allem über Wortwahl, Satzstellung und Rhythmus zeigen, mit sehr wenig Lautschrift",
          "Den Dialekt nur in die Erzählerstimme legen",
        ],
        answer: 2,
        explain:
          "Viel Lautschrift ermüdet und kann wie Spott wirken. Wortschatz und Satzbau tragen eine Stimme eleganter.",
      },
      {
        q: "Hat ein Er-/Sie-Erzähler, der nie „ich“ sagt, eine Stimme?",
        choices: [
          "Nein — Stimme haben nur Ich-Erzähler",
          "Nur im Dialog",
          "Nur, wenn der Erzähler eine Figur der Geschichte ist",
          "Ja — Wortwahl, Rhythmus und Haltung prägen trotzdem jeden Satz",
        ],
        answer: 3,
        explain:
          "Jedes Erzählen trifft Entscheidungen. Ein ironischer oder ein leiser Erzähler färbt dieselben Ereignisse verschieden — und sollte es beständig tun.",
      },
    ],
  },
};

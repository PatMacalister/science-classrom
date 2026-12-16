import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "the-zeiss-refractor": {
    Theory: () => (
      <>
        <h2>Du stehst unter der Ostkuppel</h2>
        <p>
          In der östlichen Kuppel auf dem Dach steht ein Linsenfernrohr von Zeiss mit einer Linse von 12 Zoll Durchmesser, das sind 305&nbsp;mm. Es ist dort, seit das Haus 1935 eröffnet wurde, und es wurde für die
          Öffentlichkeit aufgestellt: An klaren Abenden dürfen Besucher kostenlos hindurchschauen.
          Mehrere Millionen Menschen haben das getan; unsere Quelle nennt es das Fernrohr, durch das
          weltweit die meisten Menschen geschaut haben. Sieh auf der Website der Sternwarte nach, ob
          und wann es geöffnet ist, bevor du einen Besuch planst.
        </p>
        <p>
          Die Öffnung ist die einzige Zahl des echten Instruments, die wir verwenden. Die Brennweite
          und die Okulare im Labor sind <strong>unser Modell</strong>.
        </p>

        <h2>Eine Achse, die zum Pol zeigt</h2>
        <p>
          Der Himmel dreht sich um den Himmelspol. Eine Fernrohrmontierung, bei der eine Achse auf
          diesen Pol gerichtet ist, die <strong>Polachse</strong> (Stundenachse), kann jedem Stern
          folgen, indem sie sich nur um diese Achse dreht, gleichmäßig einmal am Tag. Eine solche
          Montierung heißt <strong>parallaktisch</strong> (äquatorial). Die Polachse ist gegen den
          Boden um die Breite des Ortes geneigt: 34° in Los Angeles. Die zweite Achse, im rechten
          Winkel dazu, stellt die Deklination ein und bleibt dann fest.
        </p>
        <p>
          Die <strong>Nachführung</strong> (ein Uhrwerksantrieb) dreht die Polachse im Tempo des Himmels, 15° pro Stunde. Ohne sie trägt die Erddrehung jedes Ziel aus dem Blick. Am Himmelsäquator
          wandert der Himmel in jeder Zeitsekunde um 15 Bogensekunden. In einem Okular, das ein
          Viertelgrad zeigt, durchquert ein Planet das ganze Feld in einer Minute.
        </p>

        <h2>Vergrößerung und Gesichtsfeld</h2>
        <div className="formula">
          Vergrößerung = Brennweite des Objektivs ÷ Brennweite des Okulars
          <span className="note">wahres Gesichtsfeld ≈ scheinbares Gesichtsfeld des Okulars ÷ Vergrößerung</span>
        </div>
        <p>
          Mit dem Okular wechselt die Vergrößerung. Eine höhere zeigt ein kleineres Stück Himmel,
          verteilt dasselbe Licht auf ein größeres Bild und macht es dadurch dunkler, und sie
          vergrößert jedes Zittern der Montierung und der Luft mit.
        </p>

        <h2>Zwei Grenzen für die Feinheit</h2>
        <p>
          Die erste Grenze ist die Linse: Die Beugung verwischt jeden Stern zu einem winzigen
          Scheibchen. Bei 305&nbsp;mm Öffnung liegt das feinste Detail bei etwa 0,45 Bogensekunden. Die
          zweite Grenze ist die Luft. Warme und kalte Luftpakete brechen das Licht mal so, mal so,
          und das Bild flimmert: Astronomen nennen das <strong>Seeing</strong>. In einer gewöhnlichen
          Nacht verwischt es alles auf 1 bis 3 Bogensekunden, um ein Mehrfaches schlechter, als die Linse erlaubt. Mehr Vergrößerung zeigt dann nur einen größeren Fleck.
        </p>
        <p>
          Deshalb hat man Sternwarten auf Berge gebaut, und deshalb nimmt man ein Fernrohr in der
          Stadt für Mond, Planeten und Doppelsterne: Ziele, die hell genug sind, um dem
          aufgehellten Himmel zu trotzen. Jupiter ist etwa 40 Bogensekunden breit, Saturn mit seinen
          Ringen etwa ebenso, der Mond 1.800.
        </p>
      </>
    ),
    lab: {
      title: "Am Okular",
      intro: (
        <>
          <p>
            Links steht unser Modellrefraktor auf seiner Montierung; rechts ist der Blick durchs
            Okular. Die Ziele sind Zeichnungen, keine Fotos.
          </p>
          <ul>
            <li>Schalte die Nachführung aus. Wie lange bleibt Saturn mit dem 25-mm-Okular im Bild, und wie lange mit dem 6-mm-Okular?</li>
            <li>Hol ein wegdriftendes Ziel mit den Feinbewegungen zurück. Welche der beiden Achsen brauchst du?</li>
            <li>Trenne den Doppelstern: mit welchem Okular, und wie ruhig muss die Luft sein?</li>
            <li>Stell das Seeing auf 3 Bogensekunden. Zeigt ein kürzeres Okular dann noch mehr?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wohin zeigt die Polachse einer parallaktischen Montierung?",
        choices: [
          "Senkrecht nach oben zum Zenit",
          "Zum Himmelspol",
          "Zum Mond",
          "Genau nach Süden zum Horizont",
        ],
        answer: 1,
        explain: "Sie liegt parallel zur Erdachse; eine gleichmäßige Drehung um sie folgt dem Himmel.",
      },
      {
        q: "Was tut die Nachführung?",
        choices: [
          "Es dreht das Fernrohr im Tempo des Himmels, damit das Ziel im Bild bleibt",
          "Es öffnet bei Sonnenuntergang die Kuppel",
          "Es stellt das Okular scharf",
          "Es zeigt dem Beobachter die genaue Uhrzeit an, damit jede Beobachtung notiert werden kann",
        ],
        answer: 0,
        explain: "Die Erde dreht sich um 15° pro Stunde. Die Nachführung dreht die Polachse im selben Tempo dagegen.",
      },
      {
        q: "Ein Fernrohr mit 5.000\u00a0mm Brennweite wird mit einem 25-mm-Okular benutzt. Wie stark vergrößert es?",
        choices: ["25-fach", "125-fach", "500-fach", "200-fach"],
        answer: 3,
        explain: "5.000 ÷ 25 = 200.",
      },
      {
        q: "Was ist mit „Seeing“ gemeint?",
        choices: [
          "Die Sehschärfe des Beobachters",
          "Die Helligkeit der Stadtlichter unterhalb der Sternwarte",
          "Das Verwischen und Flimmern durch unruhige Luft",
          "Die Größe des Gesichtsfelds",
        ],
        answer: 2,
        explain: "Luftpakete verschiedener Temperatur brechen das Licht unregelmäßig. In den meisten Nächten begrenzt das die Feinheit.",
      },
      {
        q: "Du wechselst zu einem Okular mit halber Brennweite. Was geschieht?",
        choices: [
          "Doppelte Vergrößerung und doppeltes Gesichtsfeld",
          "Dasselbe Bild, nur heller",
          "Die halbe Vergrößerung und dazu ein deutlich schärferes Bild",
          "Doppelte Vergrößerung und halbes Gesichtsfeld",
        ],
        answer: 3,
        explain: "Die Vergrößerung verdoppelt sich; dasselbe Okularfeld zeigt den halben Winkel am Himmel, und das Bild wird dunkler.",
      },
    ],
  },

  /* ================================================================ */
  "the-planetarium": {
    Theory: () => (
      <>
        <h2>Du stehst unter der mittleren Kuppel</h2>
        <p>
          Die große Kuppel in der Mitte des Gebäudes ist das Planetarium, von Anfang an Teil des
          Plans: Bei der Eröffnung 1935 war es das dritte in den Vereinigten Staaten. Im Zweiten
          Weltkrieg lernten Piloten hier, nach den Sternen zu navigieren, und in den 1960er-Jahren
          übten Apollo-Astronauten unter derselben Kuppel für die ersten Flüge zum Mond.
        </p>
        <p>
          Der Sternprojektor in der Mitte stammt von Zeiss. Ein Mark IV wurde 1964 eingebaut; 2006 trat ein Mark IX Universarium an seine Stelle. Die ältere
          Maschine ist im unterirdischen Teil des Hauses ausgestellt, den wir in der letzten Einheit
          erreichen.
        </p>

        <h2>Eine Himmelsmaschine</h2>
        <p>
          Ein klassischer Planetariumsprojektor trägt seine Sterne in einer Kugel mit vielen Linsen (bei den älteren Zeiss-Geräten in zwei Kugeln, eine für jede Himmelshälfte); jede Linse wirft ein Stück des Sternfelds von innen an die Kuppel. Weil die Sterne ihre Plätze zueinander behalten, geben drei langsame Drehungen des ganzen Sternprojektors jede Bewegung des Sternhimmels
          wieder:
        </p>
        <ul>
          <li><strong>Tägliche Bewegung</strong>: Eine Drehung um die Polachse lässt die Sterne auf- und untergehen.</li>
          <li><strong>Breite</strong>: Neigt man diese Achse, hebt oder senkt sich der Himmelspol, als reiste man nach Norden oder Süden.</li>
          <li><strong>Präzession</strong>: Eine Drehung um den Pol der Ekliptik verschiebt den Himmelspol zwischen den Sternen, wie es das Schwenken der Erdachse in 25.800 Jahren tut.</li>
        </ul>
        <p>
          Sonne, Mond und Planeten wandern zwischen den Sternen und brauchen eigene Projektoren.
        </p>

        <h2>Welche Sterne stehen am Himmel?</h2>
        <p>
          Die Sterne kehren nach 23 Stunden 56 Minuten an denselben Ort zurück, vier Minuten weniger
          als ein Tag, weil die Erde inzwischen auf ihrer Bahn weitergezogen ist. Jeder Stern geht
          deshalb jede Nacht vier Minuten früher auf, jeden Monat zwei Stunden früher, und nach einem
          Jahr schließt sich der Kreis. Deshalb ist Orion ein Wintersternbild und das Sommerdreieck
          eines des Sommers: Vor jedem von ihnen steht einen Teil des Jahres die Sonne.
        </p>

        <h2>Polarstern auf Zeit</h2>
        <p>
          Heute liegt der Himmelsnordpol weniger als ein Grad vom Polarstern entfernt. Die
          Präzession führt ihn auf einem Kreis mit 23,4° Radius über den Himmel. Als die Pyramiden
          gebaut wurden, markierte der Stern Thuban im Drachen den Pol. In etwa 12.000 Jahren wird
          die strahlende Wega etwa fünf Grad von ihm entfernt stehen. Dieselbe Bewegung hat seit der
          Antike die Tierkreiszeichen gegen die Sternbilder verschoben, wie du an der Decke der
          Rotunde gesehen hast.
        </p>
        <div className="callout note">
          <span className="co-title">Was das Labor weglässt</span>
          <p>
            Unsere Kuppel zeigt 42 helle Sterne an gerundeten Positionen. Über Jahrtausende bewegen sich die Sterne auch selbst, was das Labor nicht berücksichtigt; für die hellsten Sterne
            und die gezeigten Zeiten bleibt das Muster erkennbar.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Himmel an der Kuppel",
      intro: (
        <>
          <p>
            Das linke Feld ist die Kuppel von unten gesehen, mit dem Horizont als Rand; das rechte
            schaut auf den Himmel über einem Horizont. Stell die Breite, das Datum, die Uhrzeit und
            das Jahrhundert ein.
          </p>
          <ul>
            <li>Finde den Polarstern. Wie hoch steht er auf 34° Breite, auf 60°, am Äquator?</li>
            <li>Lass die Uhrzeit auf 22:00 Uhr stehen und geh durch die Monate. Wann steht Orion am Abendhimmel?</li>
            <li>Lass die Nacht laufen. Welche Sterne gehen nie unter?</li>
            <li>Dreh die Präzession vor und zurück. Welcher helle Stern steht in 12.000 Jahren dem Pol am nächsten, und welcher vor 4.700 Jahren?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie zeigt ein Planetarium den Himmel einer anderen Breite?",
        choices: [
          "Durch Austausch der Sternplatten",
          "Durch Umsetzen der Zuschauer",
          "Durch Neigen der Achse, um die sich das Sternfeld dreht",
          "Durch Abdunkeln der Sterne am Horizont und Aufhellen der Sterne im Zenit",
        ],
        answer: 2,
        explain: "Die Höhe des Himmelspols ist gleich der Breite. Neigt man die Achse, folgt der ganze Himmel.",
      },
      {
        q: "Um wie viel früher geht ein Stern von einer Nacht zur nächsten auf?",
        choices: ["Etwa 4 Minuten", "Etwa 50 Minuten", "Etwa 1 Stunde", "Gar nicht"],
        answer: 0,
        explain: "Die Sterne laufen in 23\u00a0h 56\u00a0min um. Die vier Minuten summieren sich zu zwei Stunden im Monat und einem ganzen Tag im Jahr.",
      },
      {
        q: "Warum ist Orion nicht das ganze Jahr am Abendhimmel zu sehen?",
        choices: [
          "Weil Orion um die Sonne läuft",
          "Weil einen Teil des Jahres die Sonne in dieser Richtung steht und Orion am Tag am Himmel ist",
          "Weil Orions Sterne im Sommer erlöschen",
          "Weil der Mond vor dem Orion vorbeizieht und ihn etwa die Hälfte jedes Jahres vor unserem Blick verbirgt",
        ],
        answer: 1,
        explain: "Während die Erde um die Sonne läuft, blickt die Nachtseite in jeder Jahreszeit in eine andere Richtung.",
      },
      {
        q: "Was ist die Präzession?",
        choices: [
          "Die tägliche Drehung der Erde",
          "Der jährliche Weg der Sonne durch die zwölf Sternbilder des Tierkreises, Monat für Monat",
          "Das Flimmern der Sterne",
          "Ein langsames Schwenken der Erdachse mit einer Periode von etwa 26.000 Jahren",
        ],
        answer: 3,
        explain: "Die Achse behält ihre Neigung, schwenkt aber herum wie die eines Kreisels, einmal in 25.800 Jahren.",
      },
      {
        q: "Welcher helle Stern steht in etwa 12.000 Jahren nahe dem Himmelsnordpol?",
        choices: ["Sirius", "Beteigeuze", "Wega", "Antares"],
        answer: 2,
        explain: "Der Kreis des Pols führt etwa fünf Grad an der Wega vorbei. Der Polarstern ist nur in unserer Epoche Polstern.",
      },
    ],
  },
};

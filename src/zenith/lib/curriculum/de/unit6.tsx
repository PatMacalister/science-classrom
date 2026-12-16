import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "planets-to-scale": {
    Theory: () => (
      <>
        <h2>Du stehst ganz unten im Gebäude</h2>
        <p>
          Die Halle „Gunther Depths of Space“ (Depths of Space: Tiefen des Weltraums) ist die untere Ebene der Sternwarte. Sie zeigt
          maßstäbliche Modelle der Planeten, Pluto eingeschlossen. Ihre Größen sind an einer Sonne
          gemessen, die so groß ist wie einer der Theatersäle des Hauses: Sein Durchmesser steht für
          den der Sonne. Unter jedem Modell stehen Angaben zum Planeten und eine Waage, die zeigt,
          was du dort wiegen würdest.
        </p>
        <p>
          Draußen ist ein zweites Modell in den Gehweg vor dem Gebäude eingelassen. Dort beträgt der Maßstab 1&nbsp;:&nbsp;105&nbsp;Milliarden: Die Sonne misst 1,3&nbsp;cm, die Erde ist ein Körnchen von 0,12&nbsp;mm
          in 1,42&nbsp;m Abstand, und Pluto liegt 56&nbsp;m entfernt.
        </p>

        <h2>Warum zwei Modelle?</h2>
        <p>
          Weil eines allein nicht geht. Die Sonne ist 109-mal so breit wie die Erde, und der Abstand
          zwischen ihnen ist das 107-Fache der Breite der Sonne. Ist die Sonne eine Kugel von 1&nbsp;m,
          dann ist die Erde eine Erbse von 9&nbsp;mm, gut 100&nbsp;m entfernt; Jupiter ist eine Orange von
          10&nbsp;cm in 560&nbsp;m, und Neptun eine Pflaume in 3,2&nbsp;km. Ein Modell, in dem man die Planeten
          sehen kann, kann ihre Abstände nicht in einem Raum zeigen, und ein Modell, das die
          Abstände in einen Raum bringt, macht aus den Planeten Staub. Das Sonnensystem ist fast
          ganz leerer Raum.
        </p>
        <div className="formula">
          Modellgröße = wahre Größe × (Modellsonne ÷ wahre Sonne)
          <span className="note">wahre Sonne: 1.391.400&nbsp;km Durchmesser. Abstand Sonne–Erde: 149,6 Millionen km, eine Astronomische Einheit (AE).</span>
        </div>

        <h2>Zwei Familien und der Rest</h2>
        <p>
          Merkur, Venus, Erde und Mars sind klein und bestehen aus Gestein und Metall. Jupiter und
          Saturn sind Riesen aus Wasserstoff und Helium, Uranus und Neptun etwas kleinere Riesen,
          reich an Wasser, Ammoniak und Methan. Pluto ist kleiner als unser Mond. Seit 2006 gilt er
          als <strong>Zwergplanet</strong>, einer von vielen eisigen Körpern jenseits des Neptun.
        </p>

        <h2>Was du wiegen würdest</h2>
        <p>
          Deine Masse, die Menge an Materie in dir, ist überall dieselbe. Dein
          <strong> Gewicht</strong> ist die Kraft, mit der eine Welt an dieser Masse zieht, und es
          hängt von Masse und Radius der Welt ab.
        </p>
        <div className="formula">
          Gewicht dort = Gewicht auf der Erde × (Schwerebeschleunigung dort ÷ 9,81&nbsp;m/s²)
        </div>
        <p>
          Eine Personenwaage misst eine Kraft, ist aber für die Erde in Kilogramm beschriftet. Auf
          dem Mars (3,72&nbsp;m/s²) würde sie 38&nbsp;% des gewohnten Werts anzeigen, auf dem Mond ein
          Sechstel. Saturn überrascht: 95 Erdmassen, aber so groß, dass die Schwerkraft an seiner Wolkenobergrenze nur wenig stärker ist als zu Hause. Die Riesenplaneten haben keinen festen
          Boden. Bei ihnen gilt der Wert für die Höhe, in der der Luftdruck 1&nbsp;bar beträgt, wie auf
          der Erde auf Meereshöhe.
        </p>
      </>
    ),
    lab: {
      title: "Ein Sonnensystem, das passt",
      intro: (
        <>
          <p>
            Wähle die Größe deiner Modellsonne. Das linke Feld zeigt die Planeten vor dem Rand der
            Sonne, alle im selben Größenmaßstab; das rechte ihre Abstände entlang einer Straße. Die
            kleinste Einstellung ist das Gehwegmodell mit 1,32&nbsp;cm.
          </p>
          <ul>
            <li>Bei einer Sonne von 1&nbsp;m: Wie groß ist die Erde, wie weit ist sie entfernt, und wo liegt Neptun?</li>
            <li>Wie groß darf die Sonne sein, damit Pluto auf einen Vorplatz von 56&nbsp;m passt?</li>
            <li>Wie lange braucht das Sonnenlicht bis zu jeder Welt?</li>
            <li>Gib deine Masse ein. Auf welchen Welten würde die Waage mehr anzeigen als auf der Erde?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie viele Erden passen ungefähr nebeneinander quer über die Sonne?",
        choices: ["11", "1.000", "109", "12"],
        answer: 2,
        explain: "Der Durchmesser der Sonne ist das 109-Fache des Erddurchmessers.",
      },
      {
        q: "Warum benutzen Modelle des Sonnensystems meist einen Maßstab für die Größen und einen anderen für die Abstände?",
        choices: [
          "Weil die Abstände so viel größer sind als die Körper",
          "Weil die Entfernungen zwischen den Planeten nicht genau genug bekannt sind",
          "Weil die Planeten ihre Größe ändern",
          "Wegen einer Regel unter Museen",
        ],
        answer: 0,
        explain: "Bei einer Sonne von 1\u00a0m ist die Erde eine Erbse in 100\u00a0m Abstand. In einen einzigen Raum passt mit einem einzigen Maßstab nichts, was man noch sehen könnte.",
      },
      {
        q: "Was ist der Unterschied zwischen Masse und Gewicht?",
        choices: [
          "Es gibt keinen",
          "Masse ist das, was eine Waage in der Luft anzeigt, und Gewicht das, was dieselbe Waage im Vakuum anzeigt",
          "Gewicht ist die Menge an Materie, Masse die Kraft",
          "Masse ist die Menge an Materie; Gewicht ist die Kraft, mit der eine Welt daran zieht",
        ],
        answer: 3,
        explain: "Die Masse bleibt überall gleich; das Gewicht ändert sich mit der Schwerkraft vor Ort.",
      },
      {
        q: "Eine Waage zeigt auf der Erde 60\u00a0kg. Was würde sie auf dem Mars zeigen (3,72\u00a0m/s² gegenüber 9,81\u00a0m/s²)?",
        choices: ["60\u00a0kg", "Etwa 23\u00a0kg", "Etwa 159\u00a0kg", "Etwa 10\u00a0kg"],
        answer: 1,
        explain: "60 × 3,72 ÷ 9,81 ≈ 22,8.",
      },
      {
        q: "Jupiter hat keine feste Oberfläche. Für welche Höhe wird seine „Oberflächenschwere“ angegeben?",
        choices: [
          "Für seinen Mittelpunkt",
          "Für die Bahn seines innersten Mondes",
          "Für die Höhe, in der der Druck 1\u00a0bar beträgt",
          "Für den Gipfel seines höchsten bekannten Berges",
        ],
        answer: 2,
        explain: "Nach Übereinkunft die Höhe von 1\u00a0bar, dem Luftdruck auf Meereshöhe der Erde.",
      },
    ],
    problems: [
      {
        prompt: "In einem Modell ist die Sonne 1\u00a0m groß (wirklich: 1.391.400\u00a0km). Wie groß ist die Erde (wirklich: 12.742\u00a0km), in Millimetern?",
        answer: 9.16,
        unit: "mm",
        hint: "12.742 ÷ 1.391.400 eines Meters.",
        explain: "12.742 / 1.391.400 = 0,00916\u00a0m = 9,16\u00a0mm.",
      },
      {
        prompt: "Wie weit ist die Erde im selben Modell von der Sonne entfernt (wirklich: 149,6 Millionen km), in Metern?",
        answer: 107.5,
        unit: "m",
        hint: "149.600.000 ÷ 1.391.400.",
        explain: "149,6 Millionen / 1,3914 Millionen = 107,5\u00a0m.",
      },
      {
        prompt: "Im Maßstab 1\u00a0:\u00a0105\u00a0Milliarden liegt Pluto 56\u00a0m von der Sonne entfernt. Wie weit ist das in Wirklichkeit, in Milliarden Kilometern?",
        answer: 5.88,
        unit: "Mrd. km",
        hint: "56\u00a0m × 105 Milliarden, dann Meter in Kilometer umrechnen.",
        explain: "56 × 105 × 10⁹ m = 5,88 × 10¹² m = 5,88 Milliarden km.",
      },
    ],
  },

  /* ================================================================ */
  "the-big-picture": {
    Theory: () => (
      <>
        <h2>Du stehst vor der Nordwand</h2>
        <p>
          Die Nordwand der Halle ist ein einziges Foto, etwa 150 Fuß breit und 20 Fuß hoch (46&nbsp;m mal
          6&nbsp;m), „The Big Picture“ (Das große Bild) genannt. Es zeigt einen Teil des Virgo-Galaxienhaufens, im Maßstab
          von einem Zehntelgrad Himmel pro Fuß Wand. Aufgenommen wurde es in elf Nächten mit dem
          Samuel-Oschin-Teleskop auf dem Palomar Mountain, einem Weitwinkel-Kamerateleskop mit 48
          Zoll Öffnung. Auf einer Bank in der Halle sitzt ein bronzener Albert Einstein und hält
          einen Finger etwa einen Fuß vor seine Augen: So wenig Himmel deckt die ganze Wand ab.
        </p>
        <div className="callout note">
          <span className="co-title">Unser Bild ist ein Platzhalter</span>
          <p>
            Das Foto gehört seinen Urhebern, und wir zeigen es nicht. Das Labor unten zeichnet ein
            <strong> erzeugtes</strong> Feld mit erfundenen Galaxien und Sternen, im selben Format
            von 15° mal 2°. Es kann zeigen, wie man ein solches Bild liest. Eine Karte des
            Virgo-Haufens ist es nicht.
          </p>
        </div>

        <h2>Größen am Himmel sind Winkel</h2>
        <p>
          Am Himmel messen wir keine Längen, sondern Winkel. Der Vollmond ist ein halbes Grad breit.
          Ein Finger am ausgestreckten Arm verdeckt etwa ein Grad, eine Faust etwa zehn. Kleine Winkel
          teilt man weiter: Ein Grad hat 60 Bogenminuten, eine Bogenminute 60 Bogensekunden.
        </p>
        <div className="formula">
          Winkel in Grad ≈ 57,3 × Größe ÷ Entfernung
          <span className="note">ein 1,5&nbsp;cm breiter Finger in 60&nbsp;cm Abstand: 57,3 × 1,5 ÷ 60 ≈ 1,4°</span>
        </div>
        <p>
          Die Wand zeigt 150 × 0,1° = 15° Himmel in der Breite und 2° in der Höhe, 30 Quadratgrad.
          Der ganze Himmel hat etwa 41.253 Quadratgrad. Das Bild ist weniger als ein Tausendstel
          davon.
        </p>

        <h2>Was in einem tiefen Bild steckt</h2>
        <ul>
          <li><strong>Vordergrundsterne</strong> unserer eigenen Milchstraße: scharfe Punkte, einige hundert bis einige tausend Lichtjahre entfernt.</li>
          <li><strong>Galaxien</strong>: jede ein eigenes System mit Milliarden von Sternen. Es gibt <strong>elliptische</strong>, glatt und rund bis oval, und <strong>Spiralgalaxien</strong>, flache Scheiben mit Armen, die je nach Blickrichtung wie ein Kreis oder wie ein Strich aussehen. Schwache und ferne sind bloße Pünktchen, schwer von Sternen zu unterscheiden.</li>
        </ul>
        <p>
          Der Virgo-Haufen ist ein großer Galaxienhaufen mit weit über tausend Mitgliedern,
          die die Schwerkraft zusammenhält, in rund 54 Millionen Lichtjahren Entfernung. Das Licht
          auf der Wand ist etwa zwölf Millionen Jahre nach dem Aussterben der Dinosaurier
          aufgebrochen. Hinter dem Haufen scheinen weit fernere Galaxien durch.
        </p>

        <h2>Warum elf Nächte?</h2>
        <p>
          Eine schwache Galaxie schickt nur ein Rinnsal an Licht. Je länger die Belichtung und je
          größer die Öffnung, desto mehr davon wird gesammelt und desto schwächere Dinge heben sich
          vom Leuchten des Nachthimmels ab. Und ein breiter Streifen Himmel muss aus vielen Feldern
          zusammengesetzt werden. Die Fernrohre auf der Empore sind für den letzten
          Schritt da: die Wand so zu betrachten, wie Astronomen den Himmel betrachten, und Galaxien
          herauszusuchen, die das bloße Auge als Punkte sieht.
        </p>
      </>
    ),
    lab: {
      title: "Eine Wand voller Galaxien",
      intro: (
        <>
          <p>
            Links ist der ganze erzeugte Streifen, 15° mal 2°, mit einem markierten Fenster. Rechts
            ist das Fenster vergrößert, als hättest du ein Fernrohr auf die Wand gerichtet.
          </p>
          <ul>
            <li>Beginne mit dem weitesten Fenster. Was kannst du über die Punkte sagen?</li>
            <li>Mach das Fenster enger. Ab welcher Breite kannst du Galaxien von Sternen unterscheiden und Spiralgalaxien von elliptischen?</li>
            <li>Geh an der Wand entlang. Ist das Feld überall gleich? Wo drängen sich die Galaxien?</li>
            <li>Zähle die Galaxien in einem Fenster von 1° und schätze die Zahl für die ganze Wand.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie misst man Größen am Himmel?",
        choices: ["In Kilometern", "In Winkeln", "In Lichtjahren", "In Kilogramm"],
        answer: 1,
        explain: "Wir sehen nur Richtungen. Der Vollmond zum Beispiel ist ein halbes Grad breit.",
      },
      {
        q: "Eine Wand zeigt den Himmel mit 0,1° pro Fuß und ist 150 Fuß breit. Wie viel Himmel überspannt sie?",
        choices: ["1,5°", "150°", "0,1°", "15°"],
        answer: 3,
        explain: "150 × 0,1° = 15°.",
      },
      {
        q: "Was ist eine Galaxie?",
        choices: [
          "Ein System aus Milliarden von Sternen, das die Schwerkraft zusammenhält",
          "Ein Stern mit Planeten",
          "Eine leuchtende Gaswolke in der oberen Atmosphäre der Erde, die nachts zu sehen ist",
          "Ein sehr heller einzelner Stern",
        ],
        answer: 0,
        explain: "Unsere Milchstraße ist eine; der Virgo-Haufen enthält weit über tausend.",
      },
      {
        q: "Auf einem tiefen Himmelsfoto gibt es scharfe Punkte und kleine verwaschene Flecken. Was sind die scharfen Punkte am ehesten?",
        choices: [
          "Ferne Galaxien",
          "Planeten des Sonnensystems, die mit aufs Bild geraten sind",
          "Sterne unserer eigenen Milchstraße im Vordergrund",
          "Fehler der Kamera",
        ],
        answer: 2,
        explain: "Sterne sind im Winkel so klein, dass sie Punkte bleiben. Galaxien zeigen eine Größe und eine Form.",
      },
      {
        q: "Warum braucht ein Bild schwacher Galaxien eine lange Belichtung?",
        choices: [
          "Weil sich Galaxien schnell bewegen",
          "Weil so wenig Licht ankommt, dass man es lange sammeln muss",
          "Weil das Teleskop warmlaufen muss",
          "Weil die Galaxien jede Nacht nur für wenige Minuten um Mitternacht herum sichtbar sind",
        ],
        answer: 1,
        explain: "Mehr Zeit und mehr Öffnung heißen mehr gesammeltes Licht, und schwächere Objekte heben sich vom Himmelsleuchten ab.",
      },
    ],
  },

  /* ================================================================ */
  "the-ground-beneath": {
    Theory: () => (
      <>
        <h2>Du stehst in einem kleinen Raum unter der Erde</h2>
        <p>
          Unter dem Modell der Erde in der großen Halle liegt ein kleiner Raum. Darin stehen ein
          großer Erdglobus, der ältere Zeiss-Projektor des Planetariums und eine Reihe von
          Seismografentrommeln. Eine davon zeichnet die Bewegung des Raums selbst auf, verursacht
          von den Menschen darin. Die anderen sind mit Geräten auf dem Felsuntergrund verbunden und
          zeigen echte Erdbeben. Los Angeles liegt in einem Erdbebengebiet, auch hier wird also ein
          Planet beobachtet.
        </p>

        <h2>Wie man einen schwankenden Boden misst</h2>
        <p>
          Wer die Bewegung des Bodens messen will, hat ein Problem: Der Maßstab bewegt sich mit. Der
          Ausweg ist die <strong>Trägheit</strong>. Eine schwere Masse, an einer weichen Feder oder
          als Pendel aufgehängt, bleibt gern, wo sie ist, wenn ihr Rahmen einen Ruck bekommt. Ein
          Stift an der Masse schreibt auf eine Trommel, die am Rahmen befestigt ist, und zeichnet so
          die Bewegung des Bodens relativ zur Masse auf. Das ist ein <strong>Seismometer</strong>;
          mit der Schreibtrommel ist es ein <strong>Seismograf</strong>.
        </p>
        <p>
          Das funktioniert nur für Erschütterungen, die schneller sind als die Eigenschwingung der
          Masse. Bewegt sich der Boden langsam, geht die Masse einfach mit, und der Stift schreibt
          nichts. Für die langsamen Wellen ferner Erdbeben, mit Perioden von vielen Sekunden, braucht
          das Gerät selbst eine lange Eigenperiode. Und es braucht <strong>Dämpfung</strong>, sonst
          würde die Masse noch lange in ihrer Eigenperiode weiterschwingen, nachdem der Boden zur
          Ruhe gekommen ist, und ihre eigene Handschrift über die Aufzeichnung legen.
        </p>

        <h2>Zwei Wellen, eine Entfernung</h2>
        <p>
          Ein Erdbeben schickt zwei Arten von Wellen durch das Gestein. <strong>P-Wellen</strong>
          stauchen und dehnen das Gestein entlang ihres Wegs, wie Schall, und laufen in der Kruste
          mit etwa 6&nbsp;km/s. <strong>S-Wellen</strong> schütteln es seitwärts, sind langsamer, etwa
          3,5&nbsp;km/s, und meist stärker. Beide starten gemeinsam; je weiter sie laufen, desto weiter
          fällt die S-Welle zurück. Es ist dieselbe Idee wie das Zählen der Sekunden zwischen Blitz
          und Donner.
        </p>
        <div className="formula">
          Entfernung ≈ 8,4&nbsp;km/s × (Zeit zwischen P und S)
          <span className="note">aus 1 ÷ (1/3,5 − 1/6) = 8,4, für unsere gerundeten Geschwindigkeiten in der Kruste</span>
        </div>
        <p>
          Eine Station liefert eine Entfernung und damit einen Kreis auf der Karte. Drei Stationen
          liefern drei Kreise, die sich in einem Punkt treffen: dem Epizentrum.
        </p>
      </>
    ),
    lab: {
      title: "Eine Masse, die zurückbleibt",
      intro: (
        <>
          <p>
            Das linke Feld zeigt unseren Seismografen im Umriss; das rechte oben die wahre Bewegung
            des Bodens und unten die Aufzeichnung des Stifts. Das Gerät ist eine Masse an einer Feder
            mit Dämpfung, Schritt für Schritt berechnet.
          </p>
          <ul>
            <li>Lass jemanden daneben springen. Welche Eigenperiode der Masse zeichnet den Ruck am besten auf?</li>
            <li>Nimm das ferne Erdbeben. Lies den Abstand zwischen P und S ab und berechne die Entfernung. Ändere dann die Entfernung.</li>
            <li>Gib der Masse eine kurze Periode von 0,2&nbsp;s. Was macht der Stift aus der langsamen S-Welle?</li>
            <li>Stell die Dämpfung auf den kleinsten Wert. Was zeigt die Aufzeichnung, wenn der Boden wieder ruhig ist?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Worauf beruht ein Seismograf?",
        choices: [
          "Auf dem Magnetismus des Gesteins",
          "Auf dem Echo von Schall im Boden",
          "Auf der Wärme, die jedes noch so kleine Erdbeben tief im Boden freisetzt und die ein Fühler misst",
          "Auf der Trägheit einer aufgehängten Masse, die zurückbleibt, wenn sich der Boden bewegt",
        ],
        answer: 3,
        explain: "Der Rahmen geht mit dem Boden mit, die Masse bleibt zurück, und der Stift zeichnet den Unterschied auf.",
      },
      {
        q: "Welche Wellen eines Erdbebens kommen zuerst an?",
        choices: ["P-Wellen", "S-Wellen", "Beide gleichzeitig", "Die jeweils stärkere"],
        answer: 0,
        explain: "P-Wellen laufen in der Kruste mit etwa 6\u00a0km/s, S-Wellen mit etwa 3,5\u00a0km/s.",
      },
      {
        q: "Die S-Welle kommt 20 Sekunden nach der P-Welle an. Wie weit war das Erdbeben ungefähr entfernt (Faktor 8,4\u00a0km/s)?",
        choices: ["20\u00a0km", "70\u00a0km", "170\u00a0km", "1.700\u00a0km"],
        answer: 2,
        explain: "8,4\u00a0km/s × 20\u00a0s = 168\u00a0km.",
      },
      {
        q: "Warum braucht ein Seismograf Dämpfung?",
        choices: [
          "Damit er nicht zu heiß wird",
          "Damit die Masse nicht in ihrer Eigenperiode weiterschwingt, wenn der Boden schon ruht",
          "Damit der Stift fester auf das Papier drückt und eine dunklere Linie hinterlässt, die sich später leichter lesen lässt",
          "Damit die P-Wellen schneller werden",
        ],
        answer: 1,
        explain: "Ohne Dämpfung würde die Eigenschwingung des Geräts die Aufzeichnung beherrschen.",
      },
      {
        q: "Wie viele Stationen braucht man, um ein Epizentrum aus P-S-Abständen zu orten?",
        choices: ["Eine", "Zwei", "Drei", "Zehn"],
        answer: 2,
        explain: "Jede liefert einen Kreis möglicher Orte. Zwei Kreise treffen sich in zwei Punkten, der dritte entscheidet.",
      },
    ],
  },

  /* ================================================================ */
  "observing-night": {
    Theory: () => (
      <>
        <h2>Du stehst vor dem Gebäude, und es wird dunkel</h2>
        <p>
          Der Mann, der dieses Haus bezahlt hat, wollte, dass die Astronomie allen offensteht. Am
          besten ehrt man das ganz ohne Gebäude. Dieses Projekt ist ein geplanter Abend unter dem
          Himmel, wo immer du wohnst. Du brauchst eine klare Nacht, warme Kleidung, etwas zum
          Schreiben und eine Taschenlampe, die mit roter Folie oder rotem Papier abgedeckt ist.
        </p>

        <h2>Wann ist es dunkel?</h2>
        <p>
          Nicht bei Sonnenuntergang. Der Himmel bleibt hell, solange die Sonne weniger als 18° unter
          dem Horizont steht: Das ist die <strong>Dämmerung</strong>. Erst danach ist der Himmel so
          dunkel, wie er wird, in der <strong>astronomischen Dunkelheit</strong>. Nahe dem Äquator
          dauert das wenig mehr als eine Stunde. In mittleren Breiten dauert es im Sommer viel
          länger, und nördlich von etwa 48,5° gibt es um die Sonnenwende im Juni Wochen, in denen die Sonne nie 18° unter den Horizont sinkt und die Nacht nie ganz dunkel wird.
        </p>

        <h2>Der Mond bestimmt das Programm</h2>
        <p>
          Ein heller Mond hellt den ganzen Himmel auf und überstrahlt schwache Sterne und die Milchstraße. Aus der Lektion über die Phasen kennst du seinen Fahrplan: Der Vollmond steht
          die ganze Nacht am Himmel, der Mond im ersten Viertel geht gegen Mitternacht unter, der im
          letzten Viertel geht gegen Mitternacht auf, und um Neumond gehört die Nacht den Sternen.
          Wer den Mond selbst ansehen will, nimmt am besten die Tage um das erste Viertel: Entlang
          der Grenze zwischen Licht und Schatten werfen die Krater lange Schatten.
        </p>

        <h2>Deine Augen sind das Instrument</h2>
        <p>
          Im Dunkeln öffnet sich die Pupille in Sekunden, aber die Netzhaut braucht 20 bis 30
          Minuten, bis sie ihre volle Empfindlichkeit erreicht. Ein Blick auf ein Handy oder in eine
          weiße Taschenlampe wirft sie zurück. Rotes Licht stört sie am wenigsten. Die Lichter der
          Stadt sind die andere Grenze: Aus einem Stadtzentrum siehst du vielleicht ein paar Dutzend
          Sterne, von einem wirklich dunklen Ort etwa 3.000 zugleich.
        </p>
        <div className="callout note">
          <span className="co-title">Nachts draußen</span>
          <p>
            Wähle einen Ort, den du kennst, sag jemandem, wohin du gehst, oder nimm jemanden mit, und
            halte dich von Straßen fern. Wenn du unter 16 bist, geh mit einem Erwachsenen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Nachtplaner",
      intro: (
        <>
          <p>
            Stell deine Breite, das Datum und den Tag des Mondmonats ein (schlag das Datum des
            letzten Neumonds nach und zähle von dort weiter). Das Labor berechnet den
            Sonnenuntergang, die Stunden voller Dunkelheit und die Stunden, in denen auch der Mond
            unter dem Horizont ist. Die Zeiten sind wahre Ortszeit, die von deiner Uhr um eine Stunde
            oder mehr abweichen kann; die Zeiten des Mondes stimmen auf etwa eine Stunde genau.
          </p>
          <ul>
            <li>Wie lange dauert die Dämmerung an deinem Datum, und wie ändert sich das im Lauf des Jahres?</li>
            <li>An welchen Tagen des Mondmonats ist der Abend dunkel?</li>
            <li>Finde eine Einstellung, bei der die Nacht nie ganz dunkel wird.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "obn-plan", text: "Den Planer für meine Breite und mein Datum benutzt und Sonnenuntergang, Beginn der vollen Dunkelheit und die Zeiten des Mondes aufgeschrieben." },
      { id: "obn-place", text: "Einen sicheren Beobachtungsplatz mit möglichst wenig direktem Licht gewählt und jemandem gesagt, wo ich bin." },
      { id: "obn-adapt", text: "20 Minuten im Dunkeln geblieben, ohne auf einen Bildschirm zu schauen, und notiert, wie die Zahl der sichtbaren Sterne wuchs." },
      { id: "obn-pole", text: "Den Himmelspol gefunden (im Norden der Polarstern), seine Höhe in Fäusten geschätzt und mit meiner Breite verglichen." },
      { id: "obn-turn", text: "Den Ort eines hellen Sterns an einem Dach oder Baum gemerkt und nach 30 Minuten wieder geprüft: Wohin und wie weit ist er gewandert?" },
      { id: "obn-three", text: "Drei Sternbilder oder helle Sterne bestimmt, mithilfe des Planetariumslabors, eingestellt auf meinen Ort und meine Zeit." },
      { id: "obn-moon", text: "Den Mond mit seiner Phase und seinen dunklen Flecken skizziert oder notiert, warum er nicht am Himmel stand." },
      { id: "obn-colour", text: "Zwei Sterne von deutlich verschiedener Farbe gefunden und gesagt, welcher die heißere Oberfläche hat." },
      { id: "obn-count", text: "Die Sterne in einem festen Himmelsfeld gezählt (zum Beispiel in einem großen Dreieck aus hellen Sternen), als Maß dafür, wie dunkel mein Himmel ist." },
      { id: "obn-report", text: "Eine halbe Seite geschrieben: Plan, was ich gesehen habe, was vom Plan abwich und was ich mir als Nächstes im Fernrohr ansehen würde." },
    ],
  },
};

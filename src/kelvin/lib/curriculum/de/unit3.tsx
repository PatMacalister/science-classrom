import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "heat-engines": {
    Theory: () => (
      <>
        <h2>Arbeit aus Wärme</h2>
        <p>
          Arbeit in Wärme zu verwandeln ist leicht: Reib die Hände. Das Umgekehrte gelang erst im
          18. Jahrhundert. Eine <strong>Wärmekraftmaschine</strong> ist jedes Gerät, das dies
          fortlaufend tut, und alle haben denselben Aufbau. Ein Arbeitsstoff (Dampf, Luft,
          verbranntes Gas) durchläuft einen geschlossenen Kreisprozess. Unterwegs nimmt er Wärme
          Q<sub>zu</sub> von etwas Heißem auf, gibt Arbeit W ab und gibt Wärme Q<sub>ab</sub> an etwas
          Kaltes ab. Nach einem Umlauf ist der Stoff wieder dort, wo er begann, seine innere Energie
          ist also unverändert, und vom ersten Hauptsatz bleibt
        </p>
        <div className="formula">
          W = Q_zu − Q_ab &nbsp;&nbsp;&nbsp; Wirkungsgrad η = W / Q_zu = 1 − Q_ab / Q_zu
          <span className="note">Q_zu: pro Umlauf aufgenommene Wärme; Q_ab: pro Umlauf abgegebene Wärme; hier beide positiv gezählt</span>
        </div>
        <p>
          Der <strong>Wirkungsgrad</strong> ist der Anteil der zugeführten Wärme, der als Arbeit
          herauskommt. Im p-V-Diagramm ist der Kreisprozess eine geschlossene Schleife, im
          Uhrzeigersinn durchlaufen, und die Arbeit ist die Fläche, die sie umschließt (letzte
          Lektion). Die abgegebene Wärme ist kein Versehen der Ingenieure. Jede Maschine hat einen
          Auspuff, einen Kondensator oder einen Kühler, und die nächste Lektion zeigt, dass sie das
          muss.
        </p>

        <h2>Dampf</h2>
        <p>
          Thomas Newcomens Maschine von 1712 pumpte Wasser aus Bergwerken. Sie ließ Dampf in einen
          Zylinder und kondensierte ihn dann mit einem Strahl kalten Wassers, sodass der Luftdruck
          von außen den Kolben hinunterdrückte. Sie funktionierte, verwandelte aber weniger als ein Prozent der Wärme ihrer Kohle in Arbeit, weil der ganze Zylinder bei jedem
          Hub aufgeheizt und wieder abgekühlt wurde. James Watts Verbesserung, 1769 patentiert,
          bestand darin, den Dampf in einem getrennten Gefäß zu kondensieren, das kalt blieb, während
          der Zylinder heiß blieb. Diese eine Idee senkte den Kohlebedarf für dieselbe Arbeit um mehr als die Hälfte und machte Dampfkraft auch außerhalb von Kohlegruben lohnend. Die Thermodynamik als Wissenschaft
          begann als Versuch zu verstehen, wie viel besser solche Maschinen noch werden können.
        </p>

        <h2>Der Otto-Prozess</h2>
        <p>
          Im Benzinmotor verbrennt der Kraftstoff im Zylinder selbst. Nikolaus Otto baute 1876 den
          ersten erfolgreichen Viertaktmotor. Sein idealisierter Kreisprozess hat vier Schritte:
        </p>
        <ol>
          <li><strong>Verdichten.</strong> Der Kolben presst das Kraftstoff-Luft-Gemisch schnell zusammen, ohne Zeit für Wärmeaustausch (adiabatisch). Druck und Temperatur steigen.</li>
          <li><strong>Zünden.</strong> Der Funke löst die Verbrennung so schnell aus, dass sich der Kolben kaum bewegt: Erwärmung bei konstantem Volumen. Hier kommt Q<sub>zu</sub> hinein.</li>
          <li><strong>Arbeitstakt.</strong> Das heiße Gas dehnt sich adiabatisch aus und schiebt den Kolben. Hier kommt die Arbeit heraus.</li>
          <li><strong>Ausstoßen.</strong> Das Ventil öffnet, und der Druck fällt bei konstantem Volumen: Q<sub>ab</sub> geht mit dem Abgas hinaus. (Die beiden übrigen Takte des echten Motors tauschen nur verbranntes Gas gegen frisches Gemisch.)</li>
        </ol>
        <p>
          Rechnet man die vier Schritte mit den Formeln der letzten Lektion durch, kommt ein
          verblüffend einfaches Ergebnis heraus. Der Wirkungsgrad hängt nur vom
          <strong> Verdichtungsverhältnis</strong> r ab, dem größten Zylindervolumen geteilt durch das
          kleinste:
        </p>
        <div className="formula">
          η_Otto = 1 − 1 / r^(γ−1)
          <span className="note">γ = 1,4 für Luft; r = 10 ergibt η = 60&nbsp;%</span>
        </div>
        <p>
          Höhere Verdichtung heißt höherer Wirkungsgrad, und Motorenbauer haben r ein Jahrhundert
          lang hochgetrieben. Die Grenze ist das <strong>Klopfen</strong>: Verdichtet man das Gemisch
          zu stark, wird es heiß genug, sich selbst zu entzünden, zu früh und zu heftig.
          Benzinmotoren bleiben deshalb bei Verhältnissen von etwa 8 bis 12.
        </p>

        <h2>Der Diesel-Prozess</h2>
        <p>
          Rudolf Diesels Motor (1897 erstmals gelaufen) umgeht das Klopfen, indem er nur Luft
          verdichtet, auf ein Verhältnis von 14 bis 22. Das erhitzt die Luft über die Zündtemperatur
          des Kraftstoffs, der dann eingespritzt wird und beim Eintritt verbrennt, während sich der
          Kolben schon nach außen bewegt: Erwärmung bei ungefähr konstantem Druck statt konstantem
          Volumen. Bei gleichem Verdichtungsverhältnis ist ein Diesel-Prozess etwas weniger effizient
          als ein Otto-Prozess, aber er kann ein viel höheres Verhältnis nutzen, und in der Praxis
          gewinnt er.
        </p>

        <h2>Ideal und real</h2>
        <p>
          Die Formel verspricht 60&nbsp;% bei r = 10. Ein echter Benzinmotor liefert 25 bis 35&nbsp;% der
          Kraftstoffenergie an der Kurbelwelle, ein guter Diesel 40 bis 45&nbsp;%. Der ideale Prozess
          lässt die Wärmeverluste an die Zylinderwände aus, die Reibung, die Dauer der Verbrennung,
          die Arbeit für den Gaswechsel und die Tatsache, dass heißes verbranntes Gas ein kleineres γ
          hat als kalte Luft. Den letzten dieser Effekte zeigt das Labor; die anderen sind das
          tägliche Brot der Motorenentwicklung.
        </p>
      </>
    ),
    lab: {
      title: "Der Otto-Prozess",
      intro: (
        <>
          <p>
            Ein idealer Otto-Prozess für einen halben Liter Gas, das bei 300&nbsp;K und 1&nbsp;bar startet.
            Jeder Zustand wird aus den Gasgleichungen berechnet; der Wirkungsgrad in der Anzeige ist
            die Arbeit der Schleife geteilt durch die aufgenommene Wärme, und die Formel steht zum
            Vergleich daneben.
          </p>
          <ul>
            <li>Beobachte einen Umlauf. In welchem Schritt springt der Druck, und in welchem kommt die Arbeit heraus?</li>
            <li>Erhöhe das Verdichtungsverhältnis von 4 auf 14. Wie ändert sich der Wirkungsgrad? Stimmt der berechnete Wert jedes Mal mit der Formel überein?</li>
            <li>Ändere die Höchsttemperatur. Was geschieht mit der Arbeit pro Umlauf, was mit dem Wirkungsgrad? Erkläre den Unterschied.</li>
            <li>Schalte auf heißes verbranntes Gas (γ = 1,30). Wie viele Prozentpunkte kostet das bei einem Verhältnis von 10?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Eine Maschine nimmt pro Umlauf 2.000\u00a0J Wärme auf und gibt 1.300\u00a0J ab. Wie groß ist ihr Wirkungsgrad in Prozent?",
        answer: 35,
        unit: "%",
        hint: "W = Q_zu − Q_ab, dann η = W / Q_zu.",
        explain: "W = 700\u00a0J; 700 / 2.000 = 0,35 = 35\u00a0%.",
      },
      {
        prompt: "Wie groß ist der Wirkungsgrad (in Prozent) eines idealen Otto-Prozesses mit Verdichtungsverhältnis 10 und γ = 1,4?",
        answer: 60.2,
        unit: "%",
        tolerancePct: 1,
        hint: "η = 1 − 1 / r^0,4, und 10^0,4 ≈ 2,512.",
        explain: "1 − 1 / 2,512 = 0,602, etwa 60\u00a0%.",
      },
      {
        prompt:
          "Ein Automotor liefert 30\u00a0kW bei einem Wirkungsgrad von 30\u00a0%. Benzin setzt etwa 32\u00a0MJ pro Liter frei. Wie viele Liter verbrennt der Motor pro Stunde?",
        answer: 11.25,
        unit: "L",
        tolerancePct: 3,
        hint: "Nötige Wärme pro Sekunde = 30\u00a0kW / 0,30. Mit 3.600\u00a0s malnehmen und durch 32\u00a0MJ/L teilen.",
        explain: "100\u00a0kW Wärme · 3.600\u00a0s = 360\u00a0MJ pro Stunde; 360 / 32 = 11,25\u00a0L.",
      },
    ],
    quiz: [
      {
        q: "Eine Maschine nimmt pro Umlauf 800\u00a0J Wärme auf und gibt 200\u00a0J Arbeit ab. Wie viel Wärme gibt sie ab?",
        choices: ["200\u00a0J", "600\u00a0J", "800\u00a0J", "1.000\u00a0J"],
        answer: 1,
        explain: "Nach einem vollen Umlauf ist die innere Energie unverändert, also Q_ab = Q_zu − W = 600\u00a0J.",
      },
      {
        q: "Was war James Watts entscheidende Verbesserung der Dampfmaschine?",
        choices: [
          "Er ersetzte Dampf durch brennendes Benzin",
          "Er erfand den Kolben",
          "Er erhöhte die Kesseltemperatur auf 1.000\u00a0°C",
          "Er kondensierte den Dampf in einem getrennten Gefäß, sodass der Zylinder heiß bleiben konnte",
        ],
        answer: 3,
        explain: "Newcomens Maschine verschwendete den meisten Dampf darauf, den Zylinder bei jedem Hub wieder aufzuheizen. Der getrennte Kondensator beendete das.",
      },
      {
        q: "Wovon hängt der Wirkungsgrad des idealen Otto-Prozesses ab?",
        choices: [
          "Vom Verdichtungsverhältnis (und vom γ des Gases)",
          "Von der Kraftstoffmenge, die pro Umlauf verbrannt wird",
          "Von der Drehzahl des Motors",
          "Von der Größe des Zylinders",
        ],
        answer: 0,
        explain: "η = 1 − 1/r^(γ−1). Mehr Kraftstoff gibt mehr Arbeit pro Umlauf, aber denselben Anteil der Wärme.",
      },
      {
        q: "Warum kann ein Dieselmotor ein viel höheres Verdichtungsverhältnis nutzen als ein Benzinmotor?",
        choices: [
          "Diesel verbrennt viel kühler als Benzin, es überhitzt also nichts dabei",
          "Seine Zylinderwände sind dünner",
          "Er verdichtet nur Luft, es kann sich also nichts zu früh entzünden",
          "Er läuft mit höheren Drehzahlen",
        ],
        answer: 2,
        explain: "Ohne Kraftstoff im Zylinder gibt es beim Verdichten kein Klopfen. Der Kraftstoff wird in Luft eingespritzt, die schon heiß genug ist, ihn zu zünden.",
      },
      {
        q: "In welchem Schritt des Otto-Prozesses verrichtet das Gas Arbeit am Kolben?",
        choices: [
          "Beim Zünden bei konstantem Volumen",
          "Beim Verdichten",
          "Beim Ausstoßen, wenn der Druck bei konstantem Volumen fällt",
          "Bei der adiabatischen Ausdehnung nach dem Zünden",
        ],
        answer: 3,
        explain: "Bei konstantem Volumen wird gar keine Arbeit verrichtet. Verdichten kostet Arbeit; die Ausdehnung gibt mehr zurück.",
      },
    ],
  },

  /* ================================================================ */
  "carnot-and-the-second-law": {
    Theory: () => (
      <>
        <h2>Carnots Frage</h2>
        <p>
          1824 veröffentlichte ein 28-jähriger französischer Ingenieur, Sadi Carnot, ein kurzes Buch
          mit langem Titel, <em>Betrachtungen über die bewegende Kraft des Feuers</em>.
          Dampfmaschinen wurden Jahr für Jahr besser, und er fragte, ob das ewig so weitergehen
          könne. Gibt es eine Grenze dafür, wie viel Arbeit eine gegebene Wärmemenge liefern kann,
          und hängt sie vom Arbeitsstoff ab?
        </p>
        <p>
          Seine Antwort: Eine Maschine arbeitet, weil Wärme von einer hohen Temperatur zu einer
          niedrigen <em>fällt</em>, so wie ein Wasserrad arbeitet, weil Wasser fällt. Worauf es
          ankommt, sind die beiden Temperaturen. Und es gibt eine bestmögliche Maschine, eine, in der
          nichts geschieht, was sich nicht rückwärts abspielen ließe: keine Reibung und nie Wärme,
          die über einen Temperaturunterschied fließt, ohne Arbeit zu verrichten.
        </p>

        <h2>Der Carnot-Prozess</h2>
        <p>
          Eine solche Maschine nimmt all ihre Wärme bei einer Temperatur T<sub>h</sub> auf und gibt
          alle bei einer Temperatur T<sub>k</sub> ab. Dazwischen muss das Gas seine Temperatur
          ändern, ohne Wärme auszutauschen. Das ergibt vier Schritte: isotherme Ausdehnung bei
          T<sub>h</sub>, adiabatische Ausdehnung hinunter auf T<sub>k</sub>, isotherme Verdichtung bei
          T<sub>k</sub>, adiabatische Verdichtung wieder hinauf. Beim idealen Gas stehen die Wärmen
          entlang der beiden Isothermen im Verhältnis der Temperaturen,
          Q<sub>ab</sub> / Q<sub>zu</sub> = T<sub>k</sub> / T<sub>h</sub>, und so
        </p>
        <div className="formula">
          η_Carnot = 1 − T_k / T_h
          <span className="note">Temperaturen in Kelvin; das ist die Obergrenze für JEDE Maschine zwischen diesen beiden Temperaturen</span>
        </div>
        <p>
          Ein Kraftwerk mit Dampf von 600&nbsp;°C (873&nbsp;K) und Kühlwasser von 30&nbsp;°C (303&nbsp;K) kann
          bestenfalls 1 − 303/873 = 65&nbsp;% erreichen. Echte Kraftwerke schaffen etwa 45&nbsp;%. Eine Maschine, die mit
          den 20&nbsp;K Unterschied zwischen warmem Oberflächenwasser und dem kalten tiefen Ozean
          arbeitet, ist auf unter 7&nbsp;% begrenzt, was immer ihre Erbauer tun. Um mehr Arbeit aus Wärme
          zu holen, gibt es nur zwei Hebel: eine heißere heiße Seite oder eine kältere kalte Seite.
        </p>

        <h2>Der zweite Hauptsatz</h2>
        <p>
          Warum kann keine Maschine besser sein? Weil eine bessere, gekoppelt mit einer rückwärts
          laufenden Carnot-Maschine, zusammen ein Gerät ergäbe, das Wärme von kalt nach warm schafft,
          ohne dass sich sonst etwas ändert. Und das geschieht nie. Diese Erfahrungstatsache ist der
          <strong> zweite Hauptsatz der Thermodynamik</strong>. Er hat zwei klassische Fassungen, die
          sich als gleichwertig erweisen lassen:
        </p>
        <ul>
          <li>
            <strong>Clausius (1850):</strong> Wärme fließt nicht von selbst von einem kälteren zu
            einem heißeren Körper.
          </li>
          <li>
            <strong>Kelvin (1851):</strong> Keine periodisch arbeitende Maschine kann einem einzigen
            Reservoir Wärme entnehmen und sie vollständig in Arbeit verwandeln.
          </li>
        </ul>
        <p>
          Lies Kelvins Fassung zweimal. Sie verbietet nicht, Wärme in Arbeit zu verwandeln; das tun
          Maschinen. Sie verbietet, es <em>vollständig</em> und <em>im Kreisprozess</em> zu tun. Ein
          Teil der Wärme muss an etwas Kälteres weitergereicht werden. Die abgegebene Wärme der
          letzten Lektion ist das Eintrittsgeld.
        </p>

        <h2>Zwei Arten unmöglicher Maschinen</h2>
        <p>
          Ein <strong>Perpetuum mobile erster Art</strong> würde Arbeit aus dem Nichts liefern. Es
          verletzt den ersten Hauptsatz, und niemand hat je eines gebaut. Ein
          <strong> Perpetuum mobile zweiter Art</strong> ist raffinierter. Es würde die
          Energieerhaltung einhalten: ein Schiff etwa, das dem Meer Wärme entzieht, sie in Arbeit für
          seine Schraube verwandelt und ein Kielwasser aus etwas kühlerem Wasser hinterlässt. Die
          Ozeane enthalten genug innere Energie, um die Zivilisation über Zeitalter hinweg zu versorgen. Der
          zweite Hauptsatz ist der Grund, warum das nicht geht: Mit nur einer Temperatur gibt es
          nichts, wohin die Wärme fallen könnte.
        </p>

        <h2>Wo echte Maschinen verlieren</h2>
        <p>
          Jede Abweichung von Carnots Ideal kostet Arbeit, und alle haben denselben Charakter: Es
          geschieht etwas, das von selbst nicht rückwärts liefe.
        </p>
        <ul>
          <li>Wärme überquert ein Temperaturgefälle: Die Flamme ist viel heißer als der Dampf, der Kondensator wärmer als der Fluss. Im Labor kannst du dieses Gefälle einstellen.</li>
          <li>Reibung verwandelt Arbeit direkt zurück in Wärme.</li>
          <li>Gas dehnt sich aus, ohne etwas zu schieben, oder heißes und kaltes Gas mischen sich.</li>
        </ul>
        <p>
          Eine Maschine ganz ohne Gefälle würde Carnots Grenze erreichen und gäbe keine Leistung ab, denn
          Wärme fließt nur über einen Temperaturunterschied mit brauchbarer Rate. Jede echte Konstruktion
          ist ein Kompromiss zwischen Wirkungsgrad und Leistung, immer unterhalb von Carnots Linie. In
          Einheit 4 bekommen diese Verluste einen Namen und eine Zahl: Entropie.
        </p>
      </>
    ),
    lab: {
      title: "Die bestmögliche Maschine",
      intro: (
        <>
          <p>
            Ein Carnot-Prozess zwischen zwei Reservoiren, gezeigt in p-V-Achsen und in T-S-Achsen
            (Temperatur gegen die Entropie des Gases, erklärt in Einheit 4; lies das grüne Rechteck
            fürs Erste als die Arbeit und die Fläche darunter als die abgegebene Wärme). Stehen beide
            Verlustregler auf null, liegt die Maschine genau auf Carnots Grenze.
          </p>
          <ul>
            <li>Stell 600&nbsp;K und 300&nbsp;K ein. Welchen Wirkungsgrad liest du ab? Prüfe ihn mit 1 − T_k/T_h.</li>
            <li>Was hilft mehr: das heiße Reservoir um 100&nbsp;K anzuheben oder das kalte um 100&nbsp;K abzusenken?</li>
            <li>Gib jedem Wärmeübertrager ein Gefälle von 50&nbsp;K. Was geschieht mit dem Rechteck und mit dem Wirkungsgrad?</li>
            <li>Füge Reibung hinzu. Welche Anzeige verrät, dass etwas Irreversibles geschieht?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie groß ist der Carnot-Wirkungsgrad (in Prozent) zwischen Reservoiren von 600\u00a0K und 300\u00a0K?",
        answer: 50,
        unit: "%",
        hint: "η = 1 − T_k / T_h.",
        explain: "1 − 300/600 = 0,5 = 50\u00a0%.",
      },
      {
        prompt: "Ein Kraftwerk nutzt Dampf von 565\u00a0°C und Kühlwasser von 25\u00a0°C. Welchen Wirkungsgrad könnte irgendeine Maschine zwischen diesen Temperaturen höchstens erreichen, in Prozent?",
        answer: 64.4,
        unit: "%",
        tolerancePct: 1,
        hint: "Erst in Kelvin umrechnen: 838,15\u00a0K und 298,15\u00a0K.",
        explain: "1 − 298,15 / 838,15 = 0,644, etwa 64\u00a0%.",
      },
      {
        prompt: "Eine Maschine entnimmt einem Reservoir von 500\u00a0K die Wärme 1.000\u00a0J und gibt Wärme bei 300\u00a0K ab. Wie viel Wärme muss sie mindestens abgeben, in J?",
        answer: 600,
        unit: "J",
        hint: "Bestenfalls gilt Q_ab / Q_zu = T_k / T_h.",
        explain: "Q_ab ≥ 1.000\u00a0J · 300/500 = 600\u00a0J. Höchstens 400\u00a0J können zu Arbeit werden.",
      },
    ],
    quiz: [
      {
        q: "Was bestimmt den höchsten Wirkungsgrad, den eine Wärmekraftmaschine erreichen kann?",
        choices: [
          "Der Arbeitsstoff: Dampf schneidet grundsätzlich besser ab als Luft",
          "Größe und Drehzahl der Maschine",
          "Die Temperaturen ihres heißen und ihres kalten Reservoirs",
          "Allein die Güte der Schmierung",
        ],
        answer: 2,
        explain: "η ≤ 1 − T_k / T_h, gleich welcher Stoff oder welche Bauart.",
      },
      {
        q: "Eine Maschine arbeitet zwischen 800\u00a0K und 200\u00a0K. Wie groß ist ihre Carnot-Grenze?",
        choices: ["75\u00a0%", "25\u00a0%", "60\u00a0%", "100\u00a0%"],
        answer: 0,
        explain: "1 − 200/800 = 0,75.",
      },
      {
        q: "Welche Maschine würde den zweiten Hauptsatz verletzen, den ersten aber nicht?",
        choices: [
          "Ein Rad, das sich nach einem Anstoß ewig dreht und einen Generator antreibt, ganz ohne Energiezufuhr von außen",
          "Ein Schiff, das sich antreibt, indem es dem Meer Wärme entzieht und kühleres Wasser zurücklässt",
          "Ein Kraftwerk mit 45\u00a0% Wirkungsgrad",
          "Ein Kühlschrank, der Strom braucht",
        ],
        answer: 1,
        explain: "Das Schiff hält die Energieerhaltung ein, würde aber Wärme aus einem einzigen Reservoir vollständig in Arbeit verwandeln: ein Perpetuum mobile zweiter Art.",
      },
      {
        q: "Clausius’ Fassung des zweiten Hauptsatzes sagt, dass …",
        choices: [
          "Energie bei jedem Vorgang erhalten bleibt, was auch geschieht",
          "alle Maschinen denselben Wirkungsgrad haben",
          "Arbeit nie in Wärme verwandelt werden kann",
          "Wärme nicht von selbst von kalt nach warm fließt",
        ],
        answer: 3,
        explain: "Ein Kühlschrank schafft Wärme von kalt nach warm, aber nicht von selbst: Er braucht Arbeit.",
      },
      {
        q: "Warum bleibt eine echte Maschine unter dem Carnot-Wirkungsgrad?",
        choices: [
          "Weil echte Maschinen den ersten Hauptsatz nicht genau einhalten und Energie verlieren",
          "Weil Wärme Temperaturgefälle überquert und Reibung Arbeit in Wärme verwandelt",
          "Weil Carnots Formel nur für Dampf gilt",
          "Weil echte Brennstoffe zu wenig Energie enthalten",
        ],
        answer: 1,
        explain: "Jeder irreversible Vorgang – Wärmefluss über ein endliches Gefälle, Reibung, ungebremste Ausdehnung – kostet Arbeit, die der ideale Prozess geliefert hätte.",
      },
    ],
  },

  /* ================================================================ */
  "fridges-and-heat-pumps": {
    Theory: () => (
      <>
        <h2>Die Maschine rückwärts laufen lassen</h2>
        <p>
          Wärme fließt nicht von selbst von kalt nach warm, aber man kann sie dazu bringen. Lass eine
          Wärmekraftmaschine rückwärts laufen: Steck Arbeit W hinein, und die Maschine entnimmt einem
          kalten Ort die Wärme Q<sub>k</sub> und liefert einem warmen Ort die Wärme Q<sub>h</sub>.
          Der erste Hauptsatz legt die Bilanz fest:
        </p>
        <div className="formula">
          Q_h = Q_k + W
          <span className="note">auf der warmen Seite kommt alles an, was der kalten Seite entnommen wurde, plus die hineingesteckte Arbeit</span>
        </div>
        <p>
          Dieselbe Maschine hat zwei Namen, je nachdem, welche Seite einen interessiert. Geht es um
          die kalte Seite, ist sie ein <strong>Kühlschrank</strong> oder eine Klimaanlage. Geht es um
          die warme Seite, ist sie eine <strong>Wärmepumpe</strong>.
        </p>

        <h2>Die Leistungszahl</h2>
        <p>
          Ein Wirkungsgrad im Sinn der Kraftmaschine ergibt hier keinen Sinn; die Kennzahl ist „was
          man will, geteilt durch das, was man bezahlt“, die <strong>Leistungszahl</strong>
          (englisch coefficient of performance, COP):
        </p>
        <div className="formula">
          COP_Kühlen = Q_k / W &nbsp;&nbsp;&nbsp; COP_Heizen = Q_h / W = COP_Kühlen + 1
        </div>
        <p>
          Beide können größer als 1 sein und sind es meist. Das bricht kein Gesetz. Eine Wärmepumpe
          mit einer Leistungszahl von 4 erzeugt keine Energie: Sie <em>verschiebt</em> drei Einheiten
          Wärme von draußen und fügt die eine Einheit elektrischer Arbeit hinzu, die ebenfalls als
          Wärme im Haus landet. Ein Elektroheizer macht aus einer Einheit Strom eine Einheit Wärme.
          Die Wärmepumpe liefert für dasselbe Geld vier, weil drei davon gratis waren und nur
          angehoben werden mussten.
        </p>
        <p>Der zweite Hauptsatz setzt die Obergrenze, mit demselben Argument wie bei den Kraftmaschinen:</p>
        <div className="formula">
          COP_Heizen ≤ T_h / (T_h − T_k) &nbsp;&nbsp;&nbsp; COP_Kühlen ≤ T_k / (T_h − T_k)
          <span className="note">Temperaturen in Kelvin</span>
        </div>
        <p>
          Je kleiner der Temperaturhub, desto besser. Von 0&nbsp;°C draußen auf 35&nbsp;°C Fußbodenheizung
          liegt die Grenze bei 308/35 ≈ 8,8; auf 60&nbsp;°C für Heizkörper bei 333/60 ≈ 5,6. Echte
          Maschinen erreichen grob die Hälfte der Grenze; typische Jahresmittel sind 3 bis 4 für eine
          gut abgestimmte Anlage und deutlich weniger für eine, die an kalten Tagen heiße Heizkörper
          versorgen muss. Deshalb gehören Wärmepumpen und große, lauwarme Heizflächen zusammen.
        </p>

        <h2>Wie der Kreislauf arbeitet</h2>
        <p>
          Fast jeder Kühlschrank und jede Wärmepumpe nutzt denselben Trick, und er stützt sich auf
          die Umwandlungswärme aus Einheit 0. Ein <strong>Kältemittel</strong>, ein Stoff, der bei
          einer passenden Temperatur siedet, läuft durch einen geschlossenen Kreislauf aus vier
          Teilen:
        </p>
        <ol>
          <li><strong>Verdampfer</strong> (kalte Seite). Bei niedrigem Druck siedet das Kältemittel bei, sagen wir, −10&nbsp;°C. Sieden braucht Umwandlungswärme, und die nimmt es aus dem, was das Rohr umgibt: dem Inneren des Kühlschranks oder der Außenluft.</li>
          <li><strong>Verdichter.</strong> Der kalte Dampf wird verdichtet. Hier geht die elektrische Arbeit hinein; der Dampf kommt mit hohem Druck und heiß heraus.</li>
          <li><strong>Verflüssiger</strong> (warme Seite). Bei hohem Druck kondensiert der Dampf bei, sagen wir, +45&nbsp;°C und gibt seine Umwandlungswärme ab: an die Küche über das Gitter auf der Rückseite des Kühlschranks oder an das Heizwasser.</li>
          <li><strong>Expansionsventil.</strong> Die Flüssigkeit strömt durch eine enge Öffnung auf niedrigen Druck. Ein Teil verdampft schlagartig, und der Strom kühlt stark ab. Dann beginnt die Runde von vorn.</li>
        </ol>
        <p>
          Der Druck ist der Hebel: Einheit 0 hat gezeigt, dass er den Siedepunkt verschiebt. Der
          Verdichter lässt denselben Stoff dort sieden, wo es kalt ist, und dort kondensieren, wo es
          warm ist. Beachte die beiden Gefälle: Das Kältemittel muss kälter sein als die kalte Seite
          und wärmer als die warme, sonst flösse keine Wärme. Diese Gefälle sind ein Teil des Grundes,
          warum echte Maschinen hinter Carnots Grenze zurückbleiben.
        </p>

        <h2>Der offene Kühlschrank</h2>
        <p>
          Kann man eine Küche kühlen, indem man die Kühlschranktür offen lässt? Einen Moment lang
          fällt kalte Luft heraus. Aber der Kühlschrank entnimmt nun dem Raum die Wärme Q<sub>k</sub>
          und gibt Q<sub>k</sub> + W über seine Rückseite an denselben Raum zurück. Unter dem Strich
          kommt die elektrische Arbeit W als Wärme in die Küche, und die Küche wird wärmer. Eine
          Klimaanlage kühlt einen Raum nur, weil ihr Verflüssiger draußen sitzt.
        </p>
        <div className="callout note">
          <span className="co-title">Kältemittel</span>
          <p>
            Die verwendeten Stoffe haben sich aus gutem Grund geändert. Die bis in die 1980er-Jahre
            üblichen FCKW schädigen die Ozonschicht und wurden mit dem Montrealer Protokoll von 1987
            schrittweise abgeschafft; viele ihrer Nachfolger erwiesen sich als starke Treibhausgase.
            Haushaltskühlschränke nutzen heute meist einige zehn Gramm Isobutan. Ein
            Kältemittelkreislauf wird zu Hause niemals geöffnet.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Kreislauf einer Wärmepumpe",
      intro: (
        <>
          <p>
            Ein schematischer Kaltdampf-Kreislauf. Die Punkte sind Kältemittel, nach Temperatur
            gefärbt; die Zahlen sind seine Temperatur an vier Stellen. Die drei Pfeile sind
            maßstäblich gezeichnet, mit dem Strom als Einheit. Die Leistungszahl wird geschätzt als
            Carnot-Wert zwischen den beiden Temperaturen des Kältemittels mal dem Gütegrad, den du
            einstellst; das Datenblatt einer echten Maschine ersetzt diese Schätzung.
          </p>
          <ul>
            <li>Vergleiche „Fußbodenheizung“ mit „alte Heizkörper“. Wie viel Strom braucht jede für dieselbe Wärme?</li>
            <li>Stell die kalte Seite auf −15&nbsp;°C. Was geschieht mit der Leistungszahl der Wärmepumpe an den kältesten Tagen, gerade wenn am meisten Wärme gebraucht wird?</li>
            <li>Kühl- und Gefrierschrank stehen in derselben Küche. Welcher hat die kleinere Leistungszahl fürs Kühlen, und warum?</li>
            <li>Stell den Gütegrad auf 100&nbsp;%. Warum liegt die Leistungszahl immer noch unter der Carnot-Grenze zwischen den beiden Seiten?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Eine Wärmepumpe liefert 8\u00a0kW Wärme und nimmt dabei 2\u00a0kW elektrische Leistung auf. Wie groß ist ihre Leistungszahl fürs Heizen?",
        answer: 4,
        unit: "",
        hint: "Leistungszahl = gelieferte Wärme / hineingesteckte Arbeit.",
        explain: "8\u00a0kW / 2\u00a0kW = 4. Die übrigen 6\u00a0kW kommen aus der Umgebung.",
      },
      {
        prompt: "Wie groß ist die Carnot-Grenze der Leistungszahl fürs Heizen bei einer Wärmepumpe, die zwischen 0\u00a0°C und 35\u00a0°C arbeitet?",
        answer: 8.8,
        unit: "",
        tolerancePct: 2,
        hint: "COP ≤ T_h / (T_h − T_k), mit T_h = 308,15\u00a0K.",
        explain: "308,15 / 35 ≈ 8,8.",
      },
      {
        prompt: "Ein Kühlschrank mit einer Leistungszahl fürs Kühlen von 2,5 entzieht seinem Inneren 500\u00a0kJ Wärme. Wie viel Wärme (in kJ) gibt er an die Küche ab?",
        answer: 700,
        unit: "kJ",
        hint: "W = Q_k / COP, und Q_h = Q_k + W.",
        explain: "W = 500 / 2,5 = 200\u00a0kJ; Q_h = 500 + 200 = 700\u00a0kJ.",
      },
    ],
    quiz: [
      {
        q: "Eine Wärmepumpe hat eine Leistungszahl fürs Heizen von 4. Was bedeutet das?",
        choices: [
          "Sie macht aus Strom mit 400\u00a0% Wirkungsgrad Wärme, indem sie Energie erzeugt",
          "Sie braucht vier Einheiten Strom pro Einheit Wärme",
          "Für eine Einheit elektrischer Arbeit liefert sie vier Einheiten Wärme, drei davon aus der Umgebung",
          "Sie arbeitet nur oberhalb von 4\u00a0°C Außentemperatur",
        ],
        answer: 2,
        explain: "Q_h = Q_k + W: Eine Einheit Arbeit hebt drei Einheiten Umgebungswärme an, und alle vier kommen im Haus an.",
      },
      {
        q: "In welchem Teil des Kreislaufs nimmt das Kältemittel Wärme von der kalten Seite auf?",
        choices: ["Im Verdampfer, wo es bei niedrigem Druck siedet", "Im Verdichter", "Im Verflüssiger", "Im Expansionsventil, wo sein Druck plötzlich abfällt"],
        answer: 0,
        explain: "Sieden braucht Umwandlungswärme, und die wird der Umgebung des Verdampfers entzogen.",
      },
      {
        q: "Warum arbeitet eine Wärmepumpe mit Fußbodenheizung bei 35\u00a0°C besser als mit Heizkörpern bei 60\u00a0°C?",
        choices: [
          "Fußböden haben eine deutlich größere Wärmekapazität als Heizkörper",
          "Wasser von 35\u00a0°C fließt leichter durch Rohre",
          "Heizkörper verlieren mehr Wärme durch die Fenster",
          "Der kleinere Temperaturhub erlaubt eine höhere Leistungszahl",
        ],
        answer: 3,
        explain: "Die Grenze T_h/(T_h − T_k) wächst, wenn der Unterschied schrumpft, und echte Maschinen folgen demselben Trend.",
      },
      {
        q: "Ein Kühlschrank steht in einer geschlossenen, gedämmten Küche mit weit offener Tür und läuft stundenlang. Was geschieht mit der Raumtemperatur?",
        choices: [
          "Sie sinkt, weil der Kühlschrank Kälte erzeugt und die offene Tür sie hinauslässt",
          "Sie steigt, weil die elektrische Arbeit als Wärme im Raum landet",
          "Sie bleibt genau gleich",
          "Sie sinkt erst und bleibt dann dauerhaft niedrig",
        ],
        answer: 1,
        explain: "Der Kühlschrank entnimmt dem Raum Q_k und gibt ihm Q_k + W zurück. Der Nettogewinn ist W.",
      },
      {
        q: "Warum kann das Kältemittel im kalten Verdampfer sieden und im warmen Verflüssiger kondensieren?",
        choices: [
          "Weil in den beiden Teilen zwei verschiedene Stoffe verwendet werden, ein leicht siedender und ein schwer siedender",
          "Weil der Verdichter den Druck ändert und der Siedepunkt vom Druck abhängt",
          "Weil das Ventil die Flüssigkeit erwärmt",
          "Weil das Kältemittel keine Umwandlungswärme hat",
        ],
        answer: 1,
        explain: "Niedriger Druck: Sieden bei niedriger Temperatur. Hoher Druck: Kondensieren bei hoher. Der Verdichter schafft den Unterschied.",
      },
    ],
  },

  /* ================================================================ */
  "kitchen-calorimetry": {
    Theory: () => (
      <>
        <h2>Die Aufgabe</h2>
        <p>
          Du hast Mischtemperaturen berechnet. Jetzt miss eine. Der Versuch ist einfach, und darin
          liegt sein Wert: Mit nichts als einer Küchenwaage, einem Thermometer und einem Becher
          kannst du ein Gesetz der Physik auf ein Grad genau prüfen, und der Teil, der nicht stimmt,
          lehrt dich mehr als der, der stimmt.
        </p>

        <h2>Was du brauchst</h2>
        <ul>
          <li>Ein Küchenthermometer, das auf mindestens 1&nbsp;°C genau anzeigt (ein digitales Einstichthermometer ist ideal).</li>
          <li>Eine Küchenwaage, einen Becher, ein zweites Gefäß, einen Löffel zum Rühren, Stift und Papier.</li>
          <li>Kaltes und warmes Leitungswasser.</li>
        </ul>
        <div className="callout warn">
          <span className="co-title">Sicherheit</span>
          <p>
            Nimm warmes Wasser aus dem Hahn, nicht aus dem Wasserkocher: 45 bis 50&nbsp;°C reichen für ein
            klares Ergebnis völlig, und Wasser über 60&nbsp;°C verbrüht binnen Sekunden. Arbeite auf einer
            stabilen Unterlage, weg von der Kante. Wisch Verschüttetes sofort auf. Kinder machen
            diesen Versuch zusammen mit einem Erwachsenen. Erhitze nichts in einem verschlossenen
            Gefäß, und verwende zu Hause kein Trockeneis und keine anderen sehr kalten Stoffe.
          </p>
        </div>

        <h2>Das Vorgehen</h2>
        <ol>
          <li>Wiege den leeren Becher. Gieß etwa 150&nbsp;g kaltes Wasser hinein, wiege erneut und notiere die Masse des Wassers.</li>
          <li>Wiege etwa 150&nbsp;g warmes Wasser in das zweite Gefäß.</li>
          <li>Miss beide Temperaturen unter sanftem Rühren und schreib sie auf. Warte jedes Mal, bis die Anzeige ruhig steht.</li>
          <li><strong>Vor dem Mischen</strong> berechnest du die erwartete Temperatur: das mit den Massen gewichtete Mittel der beiden Temperaturen. Schreib die Vorhersage auf.</li>
          <li>Gieß das warme Wasser in den Becher, rühre zehn Sekunden und lies die höchste stabile Temperatur ab.</li>
          <li>Trag deine Zahlen unten in die Werkbank ein. Wiederhole den ganzen Versuch mindestens zweimal.</li>
        </ol>

        <h2>Das Ergebnis lesen</h2>
        <p>
          Die gemessene Temperatur wird fast sicher etwas unter der Vorhersage liegen. Das warme
          Wasser hat mehr Wärme abgegeben, als das kalte aufgenommen hat. Der Unterschied ging in den
          Becher (der kalt war und eine eigene Wärmekapazität hat), in die Luft und ins Verdunsten.
          Teilt man die fehlende Wärme durch den Temperaturanstieg der kalten Seite, erhält man eine
          wirksame Wärmekapazität für „alles außer dem Wasser“, in J/K. Kommt sie bei jeder
          Wiederholung ungefähr gleich heraus, hast du eine Eigenschaft deines Bechers gemessen.
          Streut sie wild, sieh dir deine Thermometerablesungen an: Ein Fehler von 1&nbsp;K bei einer
          davon verschiebt das Ergebnis stark, und das abzuschätzen gehört zur Aufgabe.
        </p>
        <p>
          Ändere dann eine Sache und sag vorher, was sie bewirkt: Wärm den Becher vor, nimm
          stattdessen einen dünnen Plastikbecher oder die doppelte Wassermenge.
        </p>
      </>
    ),
    lab: {
      title: "Die Kalorimetrie-Werkbank",
      intro: (
        <>
          <p>
            Trag deine eigenen Massen und Temperaturen mit den Reglern ein. Die Werkbank berechnet
            die verlustfreie Vorhersage, die Wärme, die jede Seite abgegeben oder aufgenommen hat,
            und was fehlt. Die Zahlen am Anfang sind ein erfundenes Beispiel.
          </p>
          <ul>
            <li>Liegt deine gemessene Temperatur jedes Mal unter der Vorhersage?</li>
            <li>Wie stark ändert sich die „Wärmekapazität von Becher und Verlusten“, wenn du die gemessene Temperatur um ein halbes Grad änderst? Was sagt das über die Unsicherheit deines Ergebnisses?</li>
            <li>Vergleiche einen Keramikbecher mit einem dünnen Plastikbecher.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "kc-safety", text: "Den Sicherheitshinweis gelesen: nur warmes Leitungswasser (höchstens etwa 50\u00a0°C), eine stabile Unterlage, Kinder mit einem Erwachsenen." },
      { id: "kc-kit", text: "Thermometer, Küchenwaage, Becher, zweites Gefäß, Löffel, Stift und Papier bereitgelegt." },
      { id: "kc-weigh", text: "Das kalte Wasser im Becher und das warme Wasser im zweiten Gefäß gewogen und beide Massen notiert." },
      { id: "kc-temps", text: "Beide Anfangstemperaturen nach dem Rühren gemessen und notiert." },
      { id: "kc-predict", text: "Die erwartete Mischtemperatur berechnet und vor dem Mischen aufgeschrieben." },
      { id: "kc-mix", text: "Das warme Wasser in den Becher gegossen, gerührt und die höchste stabile Temperatur festgehalten." },
      { id: "kc-bench", text: "Die Zahlen in die Werkbank eingetragen und die fehlende Wärme und die wirksame Wärmekapazität notiert." },
      { id: "kc-repeat", text: "Den Versuch mindestens zweimal wiederholt und die drei Ergebnisse verglichen." },
      { id: "kc-change", text: "Eine Sache geändert (vorgewärmter Becher, Plastikbecher oder doppelte Wassermenge), die Wirkung vorhergesagt und geprüft." },
      { id: "kc-report", text: "Eine halbe Seite geschrieben: Vorgehen, Messtabelle, Vorhersage gegen Ergebnis, wohin die Wärme ging und wie sicher die Zahlen sind." },
    ],
  },
};

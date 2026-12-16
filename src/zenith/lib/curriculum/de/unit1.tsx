import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "camera-obscura": {
    Theory: () => (
      <>
        <h2>Du stehst im Ostflügel, im Dunkeln</h2>
        <p>
          Von der Rotunde biegst du in die „Hall of the Eye“ ab, die Halle des Auges. Ihr Thema sind die Werkzeuge der
          Astronomie, vor allem Fernrohre, und wie sie sich entwickelt haben, damit Menschen weiter
          sehen konnten. Eines der Mitmach-Exponate ist eine Camera obscura, die laut unserer Quelle
          mit Spiegeln und Linsen Licht auf eine ebene Fläche bündelt. Unsere ist ein Modell des
          Prinzips: ein dunkler Raum, eine Öffnung und ein Schirm.
        </p>

        <h2>Licht läuft geradeaus</h2>
        <p>
          Jeder Punkt einer sonnenbeschienenen Landschaft streut Licht in alle Richtungen. Eine Wand
          mit einem kleinen Loch lässt von jedem Punkt nur ein schmales Strahlenbündel durch, und
          jedes Bündel landet auf seinem eigenen Fleck des Schirms dahinter. Fleck für Fleck entsteht
          ein Bild. Weil sich die Strahlen im Loch kreuzen, landet das Licht von der Spitze eines
          Baums unten auf dem Schirm und das von links kommt rechts an: Das Bild steht
          <strong> kopf und ist seitenverkehrt</strong>. <em>Camera obscura</em> ist Latein für
          „dunkle Kammer“; die Fotokamera hat den Namen geerbt.
        </p>

        <h2>Scharf oder hell: Das Loch entscheidet</h2>
        <p>
          Ein Punkt draußen wird auf dem Schirm kein Punkt, sondern ein Scheibchen, etwa so breit
          wie das Loch. Ein großes Loch gibt große, überlappende Scheibchen und ein verwaschenes
          Bild. Ein kleineres Loch gibt ein schärferes Bild, und ein dunkleres, weil weniger Licht
          hindurchkommt. Die Helligkeit hängt vom <strong>Öffnungsverhältnis</strong> ab, der Tiefe
          des Raums geteilt durch die Breite des Lochs: Halbiert man die Breite des Lochs, sinkt die Helligkeit des Bildes auf ein Viertel.
        </p>
        <p>
          Die Schärfe wächst nicht unbegrenzt. Licht ist eine Welle, und eine Welle, die durch eine
          winzige Öffnung gezwängt wird, läuft dahinter wieder auseinander: Das ist
          <strong> Beugung</strong>. Unterhalb einer bestimmten Größe macht ein kleineres Loch den
          Fleck größer, nicht kleiner.
        </p>
        <div className="formula">
          schärfstes Loch: d ≈ √(2,44 × λ × L)
          <span className="note">λ ist die Wellenlänge des Lichts (etwa 0,00055&nbsp;mm für Grün), L die Tiefe des Raums; für L = 3&nbsp;m ergibt das etwa 2&nbsp;mm</span>
        </div>

        <h2>Was eine Linse ändert</h2>
        <p>
          Eine Linse in der Öffnung lenkt alle Strahlen von einem Punkt draußen wieder auf einen
          Punkt des Schirms, wenn der Schirm im richtigen Abstand steht. Jetzt darf die Öffnung
          weit und das Bild hell sein, und es ist trotzdem scharf. Das ist der Schritt vom Loch zum
          Fernrohrobjektiv und zum Kameraobjektiv. Ein Spiegel über der Öffnung kann den Blick zur
          Seite lenken, sodass ein Türmchen auf dem Dach ein Bild der Umgebung hinunter auf einen
          Tisch wirft.
        </p>
        <div className="callout warn">
          <span className="co-title">Die Sonne, aber sicher</span>
          <p>
            Ein Loch ist der sichere Weg, die Sonne anzusehen: Lass ihr Bild auf Papier fallen und
            schau auf das Papier. Schau nie durch das Loch zur Sonne, und richte nie ein Fernglas
            oder Fernrohr auf sie.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein dunkler Raum mit Aussicht",
      intro: (
        <>
          <p>
            Das linke Feld zeigt unseren Modellraum von der Seite, das rechte das Bild auf seinem
            Schirm. Die Landschaft ist erfunden. Der Unschärfefleck wird aus der Größe der Öffnung
            und aus der Beugung berechnet, die Helligkeit aus dem Öffnungsverhältnis.
          </p>
          <ul>
            <li>Geh Schritt für Schritt vom 50-mm-Loch zum 0,5-mm-Loch. Wo ist das Bild am schärfsten? Was geschieht mit der Helligkeit?</li>
            <li>Vergleiche die Anzeige „schärfstes einfaches Loch“ für einen Raum von 1&nbsp;m und einen von 5&nbsp;m Tiefe.</li>
            <li>Setz bei der größten Öffnung die Linse ein. Was macht sie mit Schärfe und Helligkeit?</li>
            <li>Mach den Raum tiefer. Was geschieht mit der Breite des Blickfelds und mit der Helligkeit?</li>
            <li>Dreh das Türmchen einmal rundherum und finde den Mast, die Stadt und das Meer.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum steht das Bild in einer Camera obscura auf dem Kopf?",
        choices: [
          "Weil der Schirm das Licht spiegelt",
          "Weil sich die Strahlen von oben und unten in der Öffnung kreuzen",
          "Weil das Auge jedes Bild umdreht",
          "Weil das kleine Loch das Licht auf dieselbe Weise bricht, wie es eine Linse tut",
        ],
        answer: 1,
        explain: "Licht läuft geradeaus: Ein Strahl von oben geht durch das Loch und landet unten auf dem Schirm.",
      },
      {
        q: "Du halbierst den Durchmesser des Lochs. Was geschieht mit der Helligkeit des Bildes?",
        choices: ["Sie bleibt gleich", "Sie halbiert sich", "Sie verdoppelt sich", "Sie sinkt auf ein Viertel"],
        answer: 3,
        explain: "Die durchgelassene Lichtmenge wächst mit der Fläche des Lochs und die Fläche mit dem Quadrat des Durchmessers.",
      },
      {
        q: "Warum wird das Bild wieder unschärfer, wenn das Loch sehr klein wird?",
        choices: [
          "Wegen der Beugung: Licht läuft hinter einer winzigen Öffnung auseinander",
          "Weil zu wenig Licht übrig bleibt, als dass das Auge überhaupt noch ein Bild erkennen könnte",
          "Weil das Loch anfängt, wie eine Linse zu wirken",
          "Weil sich die Strahlen nicht mehr kreuzen",
        ],
        answer: 0,
        explain: "Licht ist eine Welle. Je enger die Öffnung, desto stärker läuft es dahinter auseinander.",
      },
      {
        q: "Welchen Vorteil hat eine Linse in der Öffnung?",
        choices: [
          "Das Bild auf dem Schirm wird wieder aufrecht gedreht",
          "Der Raum darf beleuchtet sein",
          "Eine weite Öffnung kann ein scharfes Bild geben",
          "Die Farben werden kräftiger",
        ],
        answer: 2,
        explain: "Eine Linse bringt alle Strahlen von einem Punkt wieder zusammen; die Öffnung darf groß sein, das Bild hell und scharf.",
      },
      {
        q: "Wie sieht man die Sonne mit einem Loch sicher an?",
        choices: [
          "Mit einem Auge durch das Loch schauen",
          "Das Bild auf Papier fallen lassen und auf das Papier schauen",
          "Das Loch vor ein Fernglas halten",
          "Mit zwei Sonnenbrillen übereinander direkt durch das Loch schauen",
        ],
        answer: 1,
        explain: "Nur Projektion. Nie direkt in die Sonne schauen, mit oder ohne Instrument.",
      },
    ],
  },

  /* ================================================================ */
  telescopes: {
    Theory: () => (
      <>
        <h2>Du stehst zwischen den Fernrohren des Ostflügels</h2>
        <p>
          Die „Hall of the Eye“ (Halle des Auges) trägt das Auge im Namen, das älteste astronomische Instrument überhaupt, und folgt den Werkzeugen, die es erweitert haben. Unsere Quelle zählt die einzelnen Schaustücke nicht
          auf; diese Station ist deshalb unsere eigene Zusammenfassung des Themas der Halle, mit
          einem Modellfernrohr zum Ausprobieren.
        </p>

        <h2>Das Auge als Empfänger</h2>
        <p>
          Licht tritt durch die <strong>Pupille</strong> ins Auge. Bei Tageslicht ist sie 2 bis 3&nbsp;mm
          weit; im Dunkeln öffnet sie sich bei jungen Menschen auf etwa 7&nbsp;mm. Wichtiger ist eine
          chemische Umstellung der Netzhaut, die 20 bis 30 Minuten dauert: die
          <strong> Dunkeladaptation</strong>. Die Netzhaut hat zwei Arten von Sinneszellen.
          <strong> Zapfen</strong> sehen Farben und feine Einzelheiten und sitzen in der Mitte des
          Blickfelds am dichtesten, brauchen aber viel Licht. <strong>Stäbchen</strong> arbeiten bei
          schwachem Licht, sehen keine Farben und fehlen genau in der Mitte. Deshalb kann ein
          schwacher Stern verschwinden, wenn man ihn direkt ansieht, und wieder auftauchen, wenn man
          ein wenig daneben blickt.
        </p>
        <p>
          Unter dunklem Himmel erreicht das angepasste Auge Sterne von etwa 6. Größe. Die Skala der
          <strong> Größenklassen</strong> (Magnituden) läuft rückwärts: Größere Zahlen sind
          schwächer, und fünf Größenklassen sind ein Faktor 100 in der Helligkeit.
        </p>

        <h2>Eine größere Pupille</h2>
        <p>
          Ein Fernrohr sammelt Licht über eine weite <strong>Öffnung</strong> und drückt es zu einem
          Bündel zusammen, das schmal genug für das Auge ist. Der Gewinn ist das Verhältnis der
          Flächen:
        </p>
        <div className="formula">
          gesammeltes Licht = (D / 7&nbsp;mm)² × Licht des Auges
          <span className="note">D ist der Durchmesser der Öffnung; ein 100-mm-Fernrohr sammelt etwa 200-mal so viel wie ein dunkeladaptiertes Auge</span>
        </div>
        <p>
          Die Öffnung bestimmt auch die feinsten Einzelheiten. Wegen der Beugung wird ein Lichtpunkt
          zu einem winzigen Scheibchen, und zwei Sterne, die enger stehen als ein bestimmter Winkel,
          verschmelzen zu einem:
        </p>
        <div className="formula">
          Auflösungsgrenze ≈ 138″ / D
          <span className="note">D in Millimetern, das Ergebnis in Bogensekunden (1″ = 1/3600 Grad), für grünes Licht; die unruhige Luft begrenzt die Feinheit ohnehin meist auf etwa 1″</span>
        </div>

        <h2>Refraktor und Reflektor</h2>
        <p>
          Im <strong>Refraktor</strong> (Linsenfernrohr) entwirft eine Linse vorn, das
          <strong> Objektiv</strong>, in ihrem Brennpunkt ein Bild, und eine kleine Linse, das
          <strong> Okular</strong>, ist die Lupe, mit der man dieses Bild betrachtet. Galilei
          richtete 1609 ein solches Instrument auf den Himmel. Im <strong>Reflektor</strong>
          (Spiegelteleskop), zuerst von Newton gebaut, übernimmt ein gewölbter Spiegel die Arbeit des
          Objektivs. Spiegel lassen sich viel größer bauen als Linsen, weil man sie von hinten
          stützen kann und sie alle Farben im selben Brennpunkt vereinen; jedes große
          Forschungsteleskop ist heute ein Reflektor.
        </p>

        <h2>Vergrößerung</h2>
        <div className="formula">
          Vergrößerung = Brennweite des Objektivs / Brennweite des Okulars
        </div>
        <p>
          Mit dem Okular wechselt man die Vergrößerung nach Belieben, sie sagt also wenig über ein
          Fernrohr. Das Bündel, das aus dem Okular tritt, die <strong>Austrittspupille</strong>, ist
          so breit wie die Öffnung geteilt durch die Vergrößerung. Ist sie breiter als deine eigene
          Pupille, geht Licht verloren; ist sie schmaler als etwa ein halber Millimeter, wird das
          Bild groß, dunkel und zeigt nichts Neues. Einzelheiten, die die Öffnung nicht aufgelöst
          hat, lassen sich nicht herbeivergrößern.
        </p>
      </>
    ),
    lab: {
      title: "Öffnung, Okular und ein Doppelstern",
      intro: (
        <>
          <p>
            Das linke Feld zeigt einen schematischen Strahlengang, das rechte einen Doppelstern in
            der Mitte des Gesichtsfelds. Die Anzeigen folgen den Formeln dieser Lektion.
          </p>
          <ul>
            <li>Stell den Doppelstern auf 1″ und die Öffnung auf 50&nbsp;mm. Trennt ihn irgendein Okular? Welche Öffnung schafft es?</li>
            <li>Geh bei 200&nbsp;mm Öffnung und 2″ Abstand vom 40-mm- zum 6-mm-Okular. Was bringt die Vergrößerung, und ab wann hilft sie nicht mehr?</li>
            <li>Beobachte die Austrittspupille. Bei welchen Einstellungen ist sie breiter als 7&nbsp;mm, und was bedeutet das?</li>
            <li>Wievielmal so viel Licht wie das Auge sammelt die 305-mm-Öffnung, und wie schwache Sterne zeigt sie?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum kann ein schwacher Stern verschwinden, wenn man ihn direkt ansieht?",
        choices: [
          "Die Pupille schließt sich, wenn man sich konzentriert",
          "Die Nase verdeckt das Licht des Sterns",
          "In der Mitte der Netzhaut fehlen die Stäbchen, die Sinneszellen für schwaches Licht",
          "Das Auge verliert seine Dunkeladaptation sofort, sobald es einen einzelnen Lichtpunkt fixiert",
        ],
        answer: 2,
        explain: "Die Zapfen in der Mitte brauchen mehr Licht. Blickt man leicht daneben, fällt der Stern auf die Stäbchen.",
      },
      {
        q: "Welche Eigenschaft eines Fernrohrs entscheidet, wie schwache Sterne es zeigt?",
        choices: ["Seine Öffnung", "Seine Vergrößerung", "Seine Länge", "Die Farbe seines Tubus"],
        answer: 0,
        explain: "Das gesammelte Licht wächst mit der Fläche der Öffnung.",
      },
      {
        q: "Ein Fernrohr hat ein Objektiv mit 1.000\u00a0mm Brennweite und ein Okular mit 25\u00a0mm. Wie stark vergrößert es?",
        choices: ["25-fach", "1.025-fach", "250-fach", "40-fach"],
        answer: 3,
        explain: "1.000\u00a0mm ÷ 25\u00a0mm = 40.",
      },
      {
        q: "Warum sind alle großen Forschungsteleskope Reflektoren?",
        choices: [
          "Spiegel vergrößern stärker als Linsen",
          "Ein Spiegel lässt sich von hinten stützen und hat keinen Farbfehler",
          "Linsen dieser Größe lassen sich nicht zum Himmel richten, ohne dabei zu zerbrechen",
          "Spiegel muss man nicht reinigen",
        ],
        answer: 1,
        explain: "Eine große Linse biegt sich unter ihrem Gewicht durch und spaltet Farben auf; ein Spiegel tut beides nicht.",
      },
      {
        q: "Zwei Sterne stehen 0,5″ auseinander. Ein Fernrohr hat eine Auflösungsgrenze von 1,4″. Was bewirkt eine stärkere Vergrößerung?",
        choices: [
          "Sie trennt das Paar bei etwa 300-facher Vergrößerung",
          "Sie trennt das Paar, wenn die Nacht dunkel genug ist",
          "Einen größeren Fleck, aber keine zwei Sterne",
          "Ein helleres Bild des Paars",
        ],
        answer: 2,
        explain: "Vergrößerung macht nur größer, was die Öffnung aufgelöst hat.",
      },
    ],
    problems: [
      {
        prompt: "Wievielmal so viel Licht wie ein dunkeladaptiertes Auge (Pupille 7\u00a0mm) sammelt ein Fernrohr mit 70\u00a0mm Öffnung?",
        answer: 100,
        unit: "×",
        hint: "Das Verhältnis der Durchmesser, quadriert.",
        explain: "(70 / 7)² = 10² = 100.",
      },
      {
        prompt: "Ein Refraktor hat 100\u00a0mm Öffnung und 900\u00a0mm Brennweite. Mit einem 10-mm-Okular: Wie breit ist die Austrittspupille in Millimetern?",
        answer: 1.11,
        unit: "mm",
        hint: "Erst die Vergrößerung, dann Öffnung ÷ Vergrößerung.",
        explain: "Vergrößerung 900 / 10 = 90; Austrittspupille 100\u00a0mm / 90 = 1,11\u00a0mm.",
      },
      {
        prompt: "Wie groß ist die Auflösungsgrenze eines 305-mm-Fernrohrs in Bogensekunden nach der Regel 138″ / D?",
        answer: 0.45,
        unit: "″",
        tolerancePct: 3,
        hint: "Teile 138 durch die Öffnung in Millimetern.",
        explain: "138 / 305 = 0,45″. So viel lässt die Luft selten zu.",
      },
    ],
  },

  /* ================================================================ */
  "tesla-coil": {
    Theory: () => (
      <>
        <h2>Du stehst vor einer hohen Spule</h2>
        <p>
          Ausgestellt ist hier eine große Teslaspule. Sie hat eine eigene Geschichte: Sie ist eine
          von zweien, die Earle Ovington 1910 baute. Er stellte Hochspannungsgeneratoren für
          medizinische Röntgengeräte her und wurde später als Flieger bekannt. Er entwarf sie, um
          eine Spule von 1893 zu übertreffen, die einen 64 Zoll langen Funken geworfen hatte, und
          zeigte sie auf einer Elektroausstellung im Madison Square Garden unter dem
          Namen „Million Volt Oscillator“; ein Ingenieur der Zeit schätzte ihre Entladungen auf 1,3
          Millionen Volt oder mehr. 1937 wurde das Paar der Sternwarte geschenkt. Platz war für
          eine. Da fehlten schon Teile, und sie wurde mit Hilfe von Kenneth Strickfaden restauriert,
          der die elektrischen Effekte für den Film <em>Frankenstein</em> gebaut hatte.
        </p>

        <h2>Ein Kreis, der schwingt</h2>
        <p>
          Ein <strong>Kondensator</strong> speichert Energie in einem elektrischen Feld, eine
          <strong> Spule</strong> in einem magnetischen. Verbindet man einen geladenen Kondensator
          mit einer Spule, wandert die Energie zwischen beiden hin und her wie bei einem Pendel zwischen Höhe und Tempo. Der Kreis schwingt mit seiner eigenen Frequenz:
        </p>
        <div className="formula">
          f = 1 / (2π × √(L × C))
          <span className="note">L ist die Induktivität der Spule, C die Kapazität</span>
        </div>

        <h2>Zwei Kreise, ein Ton</h2>
        <p>
          Eine Teslaspule, 1891 von Nikola Tesla erfunden, hat zwei solche Kreise. Der
          <strong> Primärkreis</strong> hat einen großen Kondensator und eine Spule aus wenigen
          dicken Windungen. Der <strong>Sekundärkreis</strong> ist eine hohe Spule aus sehr vielen
          dünnen Windungen; sein Kondensator ist winzig, nämlich nur die Metallkugel oder der Ring
          an der Spitze gegenüber der Umgebung. Der Primärkondensator wird auf einige tausend Volt
          geladen, bis eine <strong>Funkenstrecke</strong> durchschlägt und den Kreis schließt. Der
          Primärkreis schwingt, und sein wechselndes Magnetfeld stößt den Sekundärkreis bei jeder
          Schwingung ein wenig an.
        </p>
        <p>
          Schwingen beide Kreise mit derselben Frequenz, kommen die Stöße im Takt, wie beim
          Anschubsen einer Schaukel, und nach wenigen Schwingungen ist fast die ganze Energie
          hinübergewandert. Das ist <strong>Resonanz</strong>. Dieselbe Energie sitzt nun in einem
          viel kleineren Kondensator, und das erfordert eine viel höhere Spannung:
        </p>
        <div className="formula">
          V₂ ≈ V₁ × √(C₁ / C₂)
          <span className="note">die Obergrenze, ohne Verluste und bei perfekter Abstimmung; sie folgt aus ½ C₁ V₁² = ½ C₂ V₂²</span>
        </div>
        <p>
          Verstimmt man den Primärkreis um wenige Prozent, kommt nur ein Teil der Energie an.
        </p>

        <h2>Wenn die Luft nachgibt</h2>
        <p>
          Luft ist ein Isolator, bis das elektrische Feld etwa drei Millionen Volt pro Meter
          erreicht. Dann werden Elektronen aus den Molekülen gerissen, die Luft leitet, und ein
          Funke springt über. In unserem Modell steht die Spule in einem geerdeten Metallkäfig, der den Funken ein Ziel gibt und die Felder innen hält.
        </p>
        <div className="callout warn">
          <span className="co-title">Kein Bastelprojekt</span>
          <p>
            Eine Teslaspule wird aus einer Quelle gespeist, die töten kann, ihre Funken entzünden
            Brände, und ihre Felder stören Herzschrittmacher und Elektronik. Sieh dir eine im
            Museum an. Bau keine.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Stimm die Spule ab",
      intro: (
        <>
          <p>
            Unser Modell hat einen Primärkondensator von 20&nbsp;nF, der auf 20.000 Volt geladen ist,
            eine Sekundärspule von 50&nbsp;mH und eine Kugel von 30&nbsp;pF. Du wählst, wie viele Windungen
            der Primärspule in Gebrauch sind. Die beiden Kreisgleichungen werden Schritt für Schritt
            integriert; die Kurven zeigen das erste Fünftel einer tausendstel Sekunde nach dem
            Zünden der Funkenstrecke. Die Käfigschwelle von 400&nbsp;kV haben wir selbst gewählt, und die
            echte Funkenstrecke, die nach einer Weile nicht mehr leitet, ist weggelassen.
          </p>
          <ul>
            <li>Das Labor startet mit abgestimmten Kreisen. Sieh zu, wie die Primärspannung abklingt, während die sekundäre wächst: Wo ist die Energie nach etwa vier Schwingungen?</li>
            <li>Nimm Windungen heraus, bis der Primärkreis 10&nbsp;% zu schnell schwingt. Was bleibt von der Spitzenspannung?</li>
            <li>Finde den Abstimmbereich, in dem die Entladung den Käfig noch erreicht.</li>
            <li>Vergleiche die Spitze mit der „Grenze ohne Verluste“. Wo ist der Rest geblieben?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bestimmt die Frequenz, mit der ein Kreis aus Spule und Kondensator schwingt?",
        choices: [
          "Die Spannung, auf die der Kondensator geladen wurde",
          "Die Länge des Funkens",
          "Allein die Dicke des Drahts",
          "Die Induktivität der Spule und die Kapazität",
        ],
        answer: 3,
        explain: "f = 1 / (2π√(LC)). Die Spannung entscheidet, wie stark er schwingt, nicht wie schnell.",
      },
      {
        q: "Warum müssen Primär- und Sekundärkreis einer Teslaspule mit derselben Frequenz schwingen?",
        choices: [
          "Damit die Stöße im Takt kommen und die Energie hinüberwandert",
          "Damit die Funken beider Kreise genau dieselbe Farbe und dieselbe Länge haben",
          "Damit die Spule kühl bleibt",
          "Damit man den Käfig nicht braucht",
        ],
        answer: 0,
        explain: "Resonanz: Kleine Stöße im Takt summieren sich, wie bei einer Schaukel.",
      },
      {
        q: "Warum ist die Spannung im Sekundärkreis so viel höher als im Primärkreis?",
        choices: [
          "Weil die Sekundärspule dickeren Draht hat",
          "Weil dieselbe Energie in einer viel kleineren Kapazität sitzt",
          "Weil die Sekundärspule näher an der Decke ist",
          "Weil in der Funkenstrecke bei jedem Zünden zusätzliche Energie erzeugt wird",
        ],
        answer: 1,
        explain: "½CV² bleibt gleich; eine mehrere Hundert Mal kleinere Kapazität braucht eine viel höhere Spannung.",
      },
      {
        q: "Wann beginnt Luft zu leiten?",
        choices: [
          "Wenn sie völlig trocken ist",
          "Bei jeder Spannung über 230 Volt",
          "Wenn das elektrische Feld stark genug ist, Elektronen aus ihren Molekülen zu reißen",
          "Nur wenn sie bis zum Glühen erhitzt wurde, ganz gleich, welche Spannung an ihr anliegt",
        ],
        answer: 2,
        explain: "Bei etwa drei Millionen Volt pro Meter schlägt die Luft durch, und ein Funke entsteht.",
      },
      {
        q: "Welche Aussage über die Teslaspule der Sternwarte stützt unsere Quelle?",
        choices: [
          "Nikola Tesla hat sie im Jahr 1893 selbst gebaut",
          "Sie wurde 1910 gebaut und 1937 gestiftet",
          "Sie wurde zur Eröffnung 1935 gebaut",
          "Sie ist ein moderner Nachbau",
        ],
        answer: 1,
        explain: "Earle Ovington baute 1910 ein Paar; 1937 kam es an die Sternwarte, und eine der beiden ist ausgestellt.",
      },
    ],
  },
};

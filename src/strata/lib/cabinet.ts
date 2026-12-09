/**
 * The Rock & Mineral Cabinet — Strata Academy's signature reference, the
 * counterpart to Catalyst's periodic table, Helix's genetic code and Vector's
 * SI table.
 *
 * Geology starts with a small drawer of recurring specimens: the minerals that
 * build almost every rock, and the rocks of the three families — igneous,
 * sedimentary, metamorphic. Each entry carries the one identifying fact worth
 * remembering (Mohs hardness and a tell-tale test for minerals, texture and
 * origin for rocks) and a memory hook (`*stars*` mark the load-bearing words),
 * because "which one fizzes?" and "which one streaks red?" are exactly the
 * facts that fade without one.
 *
 * Every entry has a unique `id`; the review deck keys drill cards as
 * `rc:<id>`.
 */

export type SpecimenKind = "mineral" | "igneous" | "sedimentary" | "metamorphic";

export interface SpecimenEntry {
  /** Unique across the dataset — used in review-deck keys. */
  id: string;
  /**
   * Tile face. Minerals show their Mohs hardness ("H 7"); rocks show a
   * language-neutral texture mark (▦ coarse, ▪ fine, ◆ glassy, ◌ bubbly,
   * ∴ grains, ≡ layered, ≋ foliated, ✳ crystalline).
   */
  glyph: string;
  name: string;
  nameDe: string;
  /** The identifying fact, in one clause. */
  fact: string;
  factDe: string;
  kind: SpecimenKind;
  /** English memory hook; `*stars*` mark the emphasised parts. */
  hook: string;
  /** German Eselsbrücke, same convention. */
  esel: string;
}

export const SPECIMEN_ENTRIES: SpecimenEntry[] = [
  /* ---- minerals: the building blocks ---- */
  { id: "talc", glyph: "H 1", name: "talc", nameDe: "Talk", kind: "mineral",
    fact: "Mohs 1 — the softest mineral, soapy to the touch; Mg₃Si₄O₁₀(OH)₂", factDe: "Mohs 1 — das weichste Mineral, fühlt sich seifig an; Mg₃Si₄O₁₀(OH)₂",
    hook: "Number one on the scale and the base of *talcum powder*: so soft your fingernail carves it, and it feels like soap.",
    esel: "Platz eins der Skala und Grundstoff des *Talkumpuders*: so weich, dass der Fingernagel ihn schnitzt — er fühlt sich an wie Seife." },
  { id: "gypsum", glyph: "H 2", name: "gypsum", nameDe: "Gips", kind: "mineral",
    fact: "Mohs 2 — a fingernail scratches it; CaSO₄·2H₂O, the raw material of plaster", factDe: "Mohs 2 — mit dem Fingernagel ritzbar; CaSO₄·2H₂O, der Rohstoff für Gipsputz",
    hook: "Your *fingernail (2.5) beats gypsum (2)* — the first test on the bench. Heat it, drive off most of its water, and you have plaster of Paris.",
    esel: "Dein *Fingernagel (2,5) schlägt Gips (2)* — der erste Test auf der Werkbank. Erhitzt man ihn, entweicht der Großteil des Wassers, und übrig bleibt Stuckgips." },
  { id: "halite", glyph: "H 2.5", name: "halite", nameDe: "Halit (Steinsalz)", kind: "mineral",
    fact: "Mohs 2–2.5 — cubic cleavage, dissolves in water, tastes salty; NaCl", factDe: "Mohs 2–2,5 — würfelige Spaltbarkeit, wasserlöslich, schmeckt salzig; NaCl",
    hook: "Table salt as a mineral: it breaks into *little cubes*, dissolves in a glass of water and is the one specimen in the drawer known by its *taste*.",
    esel: "Kochsalz als Mineral: Es bricht in *kleine Würfel*, löst sich im Wasserglas auf und ist das einzige Stück in der Schublade, das man am *Geschmack* erkennt." },
  { id: "calcite", glyph: "H 3", name: "calcite", nameDe: "Calcit (Kalkspat)", kind: "mineral",
    fact: "Mohs 3 — fizzes in cold dilute acid, rhombohedral cleavage, doubles images; CaCO₃", factDe: "Mohs 3 — braust in kalter verdünnter Säure, rhomboedrische Spaltbarkeit, Doppelbrechung; CaCO₃",
    hook: "The mineral that *fizzes*: a drop of acid releases CO₂ bubbles. Clear crystals even show you *double* — write a word, look through, read it twice.",
    esel: "Das Mineral, das *braust*: Ein Tropfen Säure setzt CO₂-Bläschen frei. Klare Kristalle zeigen sogar *doppelt* — schreib ein Wort, schau hindurch, lies es zweimal." },
  { id: "fluorite", glyph: "H 4", name: "fluorite", nameDe: "Fluorit (Flussspat)", kind: "mineral",
    fact: "Mohs 4 — cubic crystals, octahedral cleavage, often purple or green; CaF₂", factDe: "Mohs 4 — würfelige Kristalle, oktaedrische Spaltbarkeit, oft violett oder grün; CaF₂",
    hook: "Many specimens glow under UV light — and the glow is named after it: *fluorescence* is literally 'doing what fluorite does'.",
    esel: "Viele Stücke leuchten unter UV-Licht — und das Leuchten ist nach ihm benannt: *Fluoreszenz* heißt wörtlich „tun, was Fluorit tut“." },
  { id: "apatite", glyph: "H 5", name: "apatite", nameDe: "Apatit", kind: "mineral",
    fact: "Mohs 5 — six-sided crystals; Ca₅(PO₄)₃(F,Cl,OH), the mineral of teeth and bones", factDe: "Mohs 5 — sechseckige Kristalle; Ca₅(PO₄)₃(F,Cl,OH), das Mineral von Zähnen und Knochen",
    hook: "You carry it in your mouth: *tooth enamel is apatite*. A steel knife (about 5.5) just scratches it — the knife marks the line.",
    esel: "Du trägst ihn im Mund: *Zahnschmelz ist Apatit*. Ein Stahlmesser (etwa 5,5) ritzt ihn gerade so — das Messer markiert die Grenze." },
  { id: "orthoclase", glyph: "H 6", name: "orthoclase (K-feldspar)", nameDe: "Orthoklas (Kalifeldspat)", kind: "mineral",
    fact: "Mohs 6 — two cleavages at 90°, often pink in granite; KAlSi₃O₈", factDe: "Mohs 6 — zwei Spaltflächen im rechten Winkel, im Granit oft rosa; KAlSi₃O₈",
    hook: "*Ortho-clase* means 'straight break': its two cleavages meet at a right angle. The *pink* crystals in a granite worktop are usually this.",
    esel: "*Ortho-klas* heißt „gerader Bruch“: Seine zwei Spaltflächen treffen sich im rechten Winkel. Die *rosa* Kristalle in einer Granit-Arbeitsplatte sind meist er." },
  { id: "plagioclase", glyph: "H 6", name: "plagioclase feldspar", nameDe: "Plagioklas", kind: "mineral",
    fact: "Mohs 6–6.5 — fine parallel striations on cleavage faces; NaAlSi₃O₈ to CaAl₂Si₂O₈", factDe: "Mohs 6–6,5 — feine parallele Riefen auf den Spaltflächen; NaAlSi₃O₈ bis CaAl₂Si₂O₈",
    hook: "The *pinstriped* feldspar: tilt a cleavage face in the light and fine parallel lines appear. Feldspars together make up roughly *half the crust*.",
    esel: "Der *Nadelstreifen*-Feldspat: Kipp eine Spaltfläche ins Licht, und feine parallele Linien erscheinen. Feldspäte zusammen bilden etwa *die halbe Kruste*." },
  { id: "quartz", glyph: "H 7", name: "quartz", nameDe: "Quarz", kind: "mineral",
    fact: "Mohs 7 — scratches glass, no cleavage, shell-shaped (conchoidal) fracture; SiO₂", factDe: "Mohs 7 — ritzt Glas, keine Spaltbarkeit, muscheliger Bruch; SiO₂",
    hook: "Hard, stubborn, everywhere: quartz *scratches glass*, refuses to cleave and survives weathering so well that most *beach sand* is quartz.",
    esel: "Hart, stur, überall: Quarz *ritzt Glas*, verweigert die Spaltbarkeit und übersteht die Verwitterung so gut, dass der meiste *Strandsand* Quarz ist." },
  { id: "corundum", glyph: "H 9", name: "corundum", nameDe: "Korund", kind: "mineral",
    fact: "Mohs 9 — barrel-shaped six-sided crystals, dense (4.0 g/cm³); Al₂O₃", factDe: "Mohs 9 — tonnenförmige sechseckige Kristalle, schwer (4,0 g/cm³); Al₂O₃",
    hook: "Plain aluminium oxide — until a trace of chromium makes it *ruby* or iron and titanium make it *sapphire*. Only diamond is harder.",
    esel: "Schlichtes Aluminiumoxid — bis eine Spur Chrom ihn zum *Rubin* macht oder Eisen und Titan zum *Saphir*. Nur Diamant ist härter." },
  { id: "diamond", glyph: "H 10", name: "diamond", nameDe: "Diamant", kind: "mineral",
    fact: "Mohs 10 — the hardest natural mineral; pure carbon, formed deeper than about 150 km", factDe: "Mohs 10 — das härteste natürliche Mineral; reiner Kohlenstoff, gebildet tiefer als etwa 150 km",
    hook: "Same carbon as pencil *graphite* (Mohs 1–2) — only the *lattice* differs. Proof that a mineral is its atoms *and* their arrangement.",
    esel: "Derselbe Kohlenstoff wie der *Graphit* im Bleistift (Mohs 1–2) — nur das *Gitter* ist anders. Der Beweis, dass ein Mineral aus Atomen *und* ihrer Anordnung besteht." },
  { id: "mica", glyph: "H 2.5", name: "mica (muscovite, biotite)", nameDe: "Glimmer (Muskovit, Biotit)", kind: "mineral",
    fact: "Mohs 2–3 — one perfect cleavage: peels into thin, flexible sheets", factDe: "Mohs 2–3 — eine vollkommene Spaltbarkeit: lässt sich in dünne, biegsame Blättchen spalten",
    hook: "A *book of pages* you can peel with a fingernail. Pale muscovite once glazed stove windows; dark biotite is the *black glitter* in granite.",
    esel: "Ein *Buch mit Seiten*, das du mit dem Fingernagel aufblättern kannst. Heller Muskovit verglaste einst Ofenfenster; dunkler Biotit ist das *schwarze Glitzern* im Granit — Glimmer glimmert." },
  { id: "olivine", glyph: "H 6.5", name: "olivine", nameDe: "Olivin", kind: "mineral",
    fact: "Mohs 6.5–7 — olive-green glassy grains; (Mg,Fe)₂SiO₄, the main mineral of the upper mantle", factDe: "Mohs 6,5–7 — olivgrüne glasige Körner; (Mg,Fe)₂SiO₄, das Hauptmineral des oberen Mantels",
    hook: "Named for its *olive* colour. It crystallises *first* from a basalt melt — and breaks down first at the surface, which is why green sand beaches are rare.",
    esel: "Benannt nach seiner *Oliven*farbe. Er kristallisiert als *Erster* aus einer Basaltschmelze — und verwittert an der Oberfläche als Erster, darum sind grüne Sandstrände selten." },
  { id: "garnet", glyph: "H 7", name: "garnet", nameDe: "Granat", kind: "mineral",
    fact: "Mohs 6.5–7.5 — round twelve-faced crystals, no cleavage; typical of schist", factDe: "Mohs 6,5–7,5 — rundliche zwölfflächige Kristalle, keine Spaltbarkeit; typisch für Glimmerschiefer",
    hook: "From Latin *granatum*, the *pomegranate* — deep red crystals packed like seeds in schist, and a sign the rock was cooked under pressure.",
    esel: "Von lateinisch *granatum*, dem *Granatapfel* — tiefrote Kristalle wie Kerne im Schiefer, und ein Zeichen, dass das Gestein unter Druck gegart wurde." },
  { id: "pyrite", glyph: "H 6", name: "pyrite", nameDe: "Pyrit", kind: "mineral",
    fact: "Mohs 6–6.5 — brassy cubes with a greenish-black streak; FeS₂", factDe: "Mohs 6–6,5 — messinggelbe Würfel mit grünlich-schwarzem Strich; FeS₂",
    hook: "*Fool's gold*. Real gold is soft (2.5–3) with a *gold* streak; pyrite is hard and streaks *black*. Struck on steel it sparks — *pyr* is Greek for fire.",
    esel: "*Katzengold* oder Narrengold. Echtes Gold ist weich (2,5–3) mit *goldenem* Strich; Pyrit ist hart und streicht *schwarz*. Auf Stahl geschlagen funkt er — *pyr* ist griechisch für Feuer." },
  { id: "magnetite", glyph: "H 6", name: "magnetite", nameDe: "Magnetit", kind: "mineral",
    fact: "Mohs 5.5–6.5 — black, black streak, attracts a magnet; Fe₃O₄", factDe: "Mohs 5,5–6,5 — schwarz, schwarzer Strich, zieht Magnete an; Fe₃O₄",
    hook: "The only common mineral that *grabs a fridge magnet*. Natural lodestone made the first compasses.",
    esel: "Das einzige häufige Mineral, das einen *Kühlschrankmagneten packt*. Natürlicher Magneteisenstein lieferte die ersten Kompassnadeln." },
  { id: "hematite", glyph: "H 6", name: "hematite", nameDe: "Hämatit (Blutstein)", kind: "mineral",
    fact: "Mohs 5.5–6.5 — always a red-brown streak, even when the specimen is silver-black; Fe₂O₃", factDe: "Mohs 5,5–6,5 — immer rotbrauner Strich, auch wenn das Stück silbrig-schwarz ist; Fe₂O₃",
    hook: "*Haima* is Greek for blood: however metallic it looks, rub it on a streak plate and it *bleeds red*. Iron oxides are why Mars is red.",
    esel: "*Haima* ist griechisch für Blut: So metallisch er aussieht, auf der Strichtafel *blutet er rot*. Eisenoxide sind der Grund, warum der Mars rot ist." },
  { id: "galena", glyph: "H 2.5", name: "galena", nameDe: "Galenit (Bleiglanz)", kind: "mineral",
    fact: "Mohs 2.5 — very heavy (7.5 g/cm³), silvery cubes with cubic cleavage; PbS", factDe: "Mohs 2,5 — sehr schwer (7,5 g/cm³), silbrige Würfel mit würfeliger Spaltbarkeit; PbS",
    hook: "The *heavy* one: pick it up and your hand drops — nearly three times the density of quartz, because it is the main ore of *lead*.",
    esel: "Der *Schwere*: Heb ihn hoch, und die Hand sackt ab — fast die dreifache Dichte von Quarz, denn er ist das wichtigste *Bleierz*. Bleiglanz: Blei, das glänzt." },

  /* ---- igneous rocks: born from melt ---- */
  { id: "granite", glyph: "▦", name: "granite", nameDe: "Granit", kind: "igneous",
    fact: "coarse-grained, felsic; cooled slowly deep underground — quartz, feldspar, mica", factDe: "grobkörnig, felsisch; tief im Untergrund langsam abgekühlt — Quarz, Feldspat, Glimmer",
    hook: "*Granum* means grain: every crystal is big enough to see, because the melt had *many thousands of years* to cool. The stuff continents are made of.",
    esel: "*Granum* heißt Korn: Jeder Kristall ist mit bloßem Auge sichtbar, weil die Schmelze *viele Jahrtausende* zum Abkühlen hatte. „Feldspat, Quarz und Glimmer, die drei vergess ich nimmer.“" },
  { id: "rhyolite", glyph: "▪", name: "rhyolite", nameDe: "Rhyolith", kind: "igneous",
    fact: "fine-grained, felsic; the volcanic twin of granite, from sticky, explosive magma", factDe: "feinkörnig, felsisch; der vulkanische Zwilling des Granits, aus zähem, explosivem Magma",
    hook: "*Granite that reached the surface*: the same silica-rich recipe, but erupted and chilled too fast for big crystals. Its magma is so stiff it tends to *explode* rather than flow.",
    esel: "*Granit, der es nach oben geschafft hat*: dasselbe kieselsäurereiche Rezept, aber ausgebrochen und zu schnell erstarrt für große Kristalle. Sein Magma ist so zäh, dass es eher *explodiert* als fließt." },
  { id: "andesite", glyph: "▪", name: "andesite", nameDe: "Andesit", kind: "igneous",
    fact: "fine-grained, intermediate; the typical lava of volcanoes above subduction zones", factDe: "feinkörnig, intermediär; die typische Lava der Vulkane über Subduktionszonen",
    hook: "Named after the *Andes* — the classic rock of the volcanic chains where an ocean plate dives under a continent.",
    esel: "Benannt nach den *Anden* — das klassische Gestein der Vulkanketten, wo eine ozeanische Platte unter einen Kontinent abtaucht." },
  { id: "basalt", glyph: "▪", name: "basalt", nameDe: "Basalt", kind: "igneous",
    fact: "fine-grained, mafic, dark; the rock of the ocean floor and of runny lava flows", factDe: "feinkörnig, mafisch, dunkel; das Gestein des Ozeanbodens und dünnflüssiger Lavaströme",
    hook: "The *ocean floor* is basalt, and so are Hawaii and Iceland. Thick flows shrink as they cool and crack into *six-sided columns* — the Giant's Causeway.",
    esel: "Der *Ozeanboden* ist Basalt, ebenso Hawaii und Island. Dicke Ströme schrumpfen beim Abkühlen und reißen zu *sechseckigen Säulen* — wie am Giant's Causeway." },
  { id: "gabbro", glyph: "▦", name: "gabbro", nameDe: "Gabbro", kind: "igneous",
    fact: "coarse-grained, mafic; basalt's chemistry cooled slowly at depth", factDe: "grobkörnig, mafisch; Basalt-Chemie, in der Tiefe langsam abgekühlt",
    hook: "*Basalt's slow twin*: same dark minerals, big crystals. It forms the lower layer of oceanic crust, beneath the basalt.",
    esel: "*Basalts langsamer Zwilling*: dieselben dunklen Minerale, große Kristalle. Er bildet die untere Lage der ozeanischen Kruste, unter dem Basalt." },
  { id: "obsidian", glyph: "◆", name: "obsidian", nameDe: "Obsidian", kind: "igneous",
    fact: "volcanic glass — cooled too fast for crystals; breaks with razor-sharp curved edges", factDe: "vulkanisches Glas — zu schnell abgekühlt für Kristalle; bricht mit rasiermesserscharfen, muscheligen Kanten",
    hook: "*No crystals at all*: lava frozen before its atoms could line up. A fresh edge is sharper than a steel scalpel — Stone Age blades were obsidian.",
    esel: "*Gar keine Kristalle*: Lava, erstarrt, bevor sich die Atome ordnen konnten. Eine frische Kante ist schärfer als ein Stahlskalpell — Steinzeitklingen waren aus Obsidian." },
  { id: "pumice", glyph: "◌", name: "pumice", nameDe: "Bims", kind: "igneous",
    fact: "frothy volcanic glass full of gas bubbles; light enough to float on water", factDe: "schaumiges vulkanisches Glas voller Gasblasen; leicht genug, um auf Wasser zu schwimmen",
    hook: "*Rock foam*: gas burst out of the magma as it erupted, freezing the bubbles in glass. The rock that *floats* — rafts of it drift across oceans.",
    esel: "*Gesteinsschaum*: Gas schäumte beim Ausbruch aus dem Magma und fror die Blasen im Glas ein. Das Gestein, das *schwimmt* — ganze Flöße treiben über Ozeane." },

  /* ---- sedimentary rocks: made at the surface ---- */
  { id: "conglomerate", glyph: "∴", name: "conglomerate", nameDe: "Konglomerat", kind: "sedimentary",
    fact: "rounded pebbles (over 2 mm) cemented in finer sand — laid down by fast water", factDe: "gerundete Gerölle (über 2 mm), in feinerem Sand verkittet — von schnellem Wasser abgelagert",
    hook: "*Nature's concrete*: round pebbles in a cement. *Round* means a long, rough ride in a river; sharp-edged pieces make *breccia* instead.",
    esel: "*Beton der Natur*: runde Kiesel in einem Zement. *Rund* heißt: lange, raue Reise im Fluss; kantige Bruchstücke ergeben stattdessen eine *Brekzie*." },
  { id: "sandstone", glyph: "∴", name: "sandstone", nameDe: "Sandstein", kind: "sedimentary",
    fact: "sand grains (1/16–2 mm), usually quartz, cemented together; gritty to the touch", factDe: "Sandkörner (1/16–2 mm), meist Quarz, miteinander verkittet; fühlt sich körnig an",
    hook: "*Fossil beaches and dunes*: rub it and grains come off on your finger. Many red churches of south-west Germany are built of *Buntsandstein*.",
    esel: "*Versteinerte Strände und Dünen*: Reib daran, und Körner bleiben am Finger. Viele rote Kirchen Südwestdeutschlands sind aus *Buntsandstein* gebaut." },
  { id: "shale", glyph: "≡", name: "shale", nameDe: "Tonstein (Schieferton)", kind: "sedimentary",
    fact: "compacted clay and mud (under 1/256 mm); splits into thin layers — the commonest sedimentary rock", factDe: "verfestigter Ton und Schlamm (unter 1/256 mm); spaltet in dünne Lagen — das häufigste Sedimentgestein",
    hook: "*Quiet water's rock*: only the finest mud settles where water barely moves. Fine grains, thin leaves — and the parent of *slate*.",
    esel: "*Das Gestein des stillen Wassers*: Nur feinster Schlamm sinkt dort ab, wo sich das Wasser kaum bewegt. Feine Körner, dünne Blätter — und die Mutter des *Tonschiefers*." },
  { id: "limestone", glyph: "≡", name: "limestone", nameDe: "Kalkstein", kind: "sedimentary",
    fact: "calcite (CaCO₃), mostly shells and skeletons of sea life; fizzes in acid", factDe: "Calcit (CaCO₃), meist aus Schalen und Skeletten von Meerestieren; braust in Säure",
    hook: "*A graveyard of the sea*: look closely and you often see shells. One drop of acid and it *fizzes* — the calcite test, in rock form.",
    esel: "*Ein Friedhof des Meeres*: Schau genau hin, und oft siehst du Muscheln. Ein Tropfen Säure, und er *braust* — der Calcit-Test als Gestein." },
  { id: "chalk", glyph: "≡", name: "chalk", nameDe: "Kreide", kind: "sedimentary",
    fact: "soft white limestone built of microscopic algal plates (coccoliths)", factDe: "weicher weißer Kalkstein aus mikroskopisch kleinen Algenplättchen (Coccolithen)",
    hook: "Latin *creta* means chalk and gave the *Cretaceous* its name. The white cliffs of Dover and Rügen are countless tiny algae.",
    esel: "Die *Kreidezeit* heißt nach ihr — lateinisch *creta*, Kreide. Die weißen Klippen von Rügen bestehen aus unzähligen winzigen Algenplättchen." },
  { id: "coal", glyph: "≡", name: "coal", nameDe: "Kohle", kind: "sedimentary",
    fact: "compressed plant remains: peat → lignite → bituminous coal → anthracite", factDe: "gepresste Pflanzenreste: Torf → Braunkohle → Steinkohle → Anthrazit",
    hook: "*Swamp forests, squeezed*: the *Carboniferous* period is literally 'coal-bearing'. Something like ten metres of peat press down to a single metre of coal.",
    esel: "*Gepresste Sumpfwälder*: Das *Karbon* heißt wörtlich „kohleführend“. Etwa zehn Meter Torf werden zu einem einzigen Meter Kohle zusammengepresst." },
  { id: "rock-salt", glyph: "✳", name: "rock salt", nameDe: "Steinsalz", kind: "sedimentary",
    fact: "an evaporite: halite left behind when seawater dried up in a closed basin", factDe: "ein Evaporit: Halit, zurückgeblieben, als Meerwasser in einem abgeschlossenen Becken eindampfte",
    hook: "*A dried-up sea*: evaporate a thousand-metre column of seawater and only about fifteen metres of salts remain. Northern Germany sits on *Zechstein* salt.",
    esel: "*Ein ausgetrocknetes Meer*: Dampf eine tausend Meter hohe Säule Meerwasser ein, und nur etwa fünfzehn Meter Salze bleiben. Norddeutschland liegt auf *Zechsteinsalz*." },

  /* ---- metamorphic rocks: changed without melting ---- */
  { id: "slate", glyph: "≋", name: "slate", nameDe: "Tonschiefer", kind: "metamorphic",
    fact: "low grade, from shale; splits into flat, even sheets along slaty cleavage", factDe: "niedriggradig, aus Tonstein; spaltet entlang der Schieferung in ebene, gleichmäßige Platten",
    hook: "*Squeezed shale*: tiny micas turned to face the pressure, so it splits clean — into *roof tiles* and old school *writing slates*.",
    esel: "*Gequetschter Tonstein*: Winzige Glimmer haben sich quer zum Druck gedreht, darum spaltet er sauber — zu *Dachschiefer* und alten *Schiefertafeln*." },
  { id: "phyllite", glyph: "≋", name: "phyllite", nameDe: "Phyllit", kind: "metamorphic",
    fact: "low-to-medium grade; a silky sheen from very fine mica, often wavy", factDe: "niedrig- bis mittelgradig; seidiger Glanz durch sehr feinen Glimmer, oft gewellt",
    hook: "*Slate with a satin finish*: one step hotter and the micas grow just big enough to *shine* — but still too small to see one by one.",
    esel: "*Schiefer mit Satin-Finish*: Eine Stufe heißer, und die Glimmer wachsen gerade groß genug zum *Schimmern* — aber noch zu klein, um sie einzeln zu sehen. *Phyllon* heißt Blatt." },
  { id: "schist", glyph: "≋", name: "schist", nameDe: "Glimmerschiefer", kind: "metamorphic",
    fact: "medium grade; visible glittering mica flakes, often studded with garnets", factDe: "mittelgradig; sichtbare glitzernde Glimmerschuppen, oft mit Granaten gespickt",
    hook: "*Glitter rock*: now the micas are big enough to see and the whole surface sparkles. Find *garnets* in it and you know it was cooked hard.",
    esel: "*Glitzergestein*: Jetzt sind die Glimmer groß genug zum Sehen, und die ganze Fläche funkelt. Findest du *Granate* darin, weißt du, dass es kräftig gegart wurde." },
  { id: "gneiss", glyph: "≋", name: "gneiss", nameDe: "Gneis", kind: "metamorphic",
    fact: "high grade; minerals separated into light and dark bands", factDe: "hochgradig; Minerale in helle und dunkle Bänder getrennt",
    hook: "*Striped like a zebra*: bands of light feldspar and dark mica, the last stop before melting. Earth's oldest known rocks, about *4 billion years* old, are gneisses.",
    esel: "*Gestreift wie ein Zebra*: helle Feldspat- und dunkle Glimmerbänder, die letzte Station vor dem Schmelzen. Die ältesten bekannten Gesteine der Erde, rund *4 Milliarden Jahre* alt, sind Gneise." },
  { id: "marble", glyph: "✳", name: "marble", nameDe: "Marmor", kind: "metamorphic",
    fact: "recrystallised limestone: interlocking calcite crystals, no foliation; fizzes in acid", factDe: "umkristallisierter Kalkstein: verzahnte Calcitkristalle, keine Schieferung; braust in Säure",
    hook: "*Limestone that grew up*: heat lets the calcite recrystallise into sugary, interlocking grains. Michelangelo's David is *Carrara marble* — and it would still fizz.",
    esel: "*Erwachsen gewordener Kalkstein*: Hitze lässt den Calcit zu zuckerkörnigen, verzahnten Kristallen umwachsen. Michelangelos David ist *Carrara-Marmor* — und würde immer noch brausen." },
  { id: "quartzite", glyph: "✳", name: "quartzite", nameDe: "Quarzit", kind: "metamorphic",
    fact: "recrystallised quartz sandstone; so tightly welded that it breaks through the grains", factDe: "umkristallisierter Quarzsandstein; so fest verschweißt, dass er durch die Körner bricht",
    hook: "*Sandstone welded shut*: sandstone breaks *around* its grains, quartzite breaks *through* them. One of the toughest rocks there is — and it scratches glass.",
    esel: "*Zugeschweißter Sandstein*: Sandstein bricht *um* seine Körner herum, Quarzit *durch* sie hindurch. Eines der zähesten Gesteine überhaupt — und er ritzt Glas." },
];

export const SPECIMEN_BY_ID: Record<string, SpecimenEntry> = Object.fromEntries(SPECIMEN_ENTRIES.map((e) => [e.id, e]));

export const KIND_ORDER: SpecimenKind[] = ["mineral", "igneous", "sedimentary", "metamorphic"];

export const KIND_VAR: Record<SpecimenKind, string> = {
  mineral: "--rc-mineral",
  igneous: "--rc-igneous",
  sedimentary: "--rc-sedimentary",
  metamorphic: "--rc-metamorphic",
};

export function kindVar(kind: SpecimenKind): string {
  return `var(${KIND_VAR[kind]})`;
}

/**
 * The Cloud Atlas — Nimbus Academy's signature reference, the counterpart to
 * Catalyst's periodic table, Helix's genetic code and Vector's SI table.
 *
 * Weather is read from a short list of things you meet again and again: the
 * ten cloud genera and a few striking cloud forms, what falls out of them,
 * the optical tricks sunlight plays in droplets and ice crystals, and the
 * systems that move all of it around. Each entry carries one fact worth
 * remembering, what it tells you about the coming weather where that is
 * real, and a memory hook (`*stars*` mark the load-bearing words), because
 * "which veil makes the halo, cirrostratus or altostratus?" is exactly the
 * kind of fact that fades without one.
 *
 * Weather-lore claims are only included where they hold up, and are worded as
 * the odds they are: a halo does not guarantee rain. Directional lore ("red
 * sky at night") assumes mid-latitude westerlies, which blow in both
 * hemispheres but not in the tropics; the entries say so.
 *
 * Every entry has a unique `id`; the review deck keys drill cards as
 * `ca:<id>`.
 */

export type CloudKind = "cloud" | "precipitation" | "optics" | "system";

export interface CloudEntry {
  /** Unique across the dataset — used in review-deck keys. */
  id: string;
  /**
   * Tile face. Cloud genera show their WMO abbreviation (Ci, Cb…);
   * hydrometeors their METAR code (RA, SN, GR…); optics the angle or a
   * symbol; systems their weather-map symbol.
   */
  glyph: string;
  /** German tile face, where German maps differ (L for a low is T in German). */
  glyphDe?: string;
  name: string;
  nameDe: string;
  /** The one fact worth remembering, in one clause. */
  fact: string;
  factDe: string;
  /** What it tells you about the weather to come, where that is real. */
  tells?: string;
  tellsDe?: string;
  kind: CloudKind;
  /** English memory hook; `*stars*` mark the emphasised words. */
  hook: string;
  /** German Eselsbrücke, same convention. */
  esel: string;
}

export const CLOUD_ENTRIES: CloudEntry[] = [
  /* ---- the ten cloud genera ---- */
  { id: "cirrus", glyph: "Ci", name: "Cirrus", nameDe: "Cirrus (Federwolke)", kind: "cloud",
    fact: "high, thin white streaks and hooks made entirely of ice crystals, usually above 6 km in mid-latitudes",
    factDe: "hohe, dünne weiße Fasern und Haken, ganz aus Eiskristallen, in mittleren Breiten meist über 6 km",
    tells: "scattered and unchanging: fair weather; thickening from the west into a veil: often the first sign of a warm front a day or so away",
    tellsDe: "vereinzelt und unverändert: schönes Wetter; von Westen zu einem Schleier verdichtend: oft das erste Zeichen einer Warmfront, etwa einen Tag entfernt",
    hook: "*Cirrus* is Latin for a *curl of hair*. The hooked ones are *mares' tails*: falling ice crystals dragged sideways by fast winds aloft.",
    esel: "*Cirrus* heißt auf Lateinisch *Haarlocke*; im Volksmund sind es *Federwolken*. Die hakenförmigen (*uncinus*) sind fallende Eiskristalle, von schnellem Höhenwind seitlich ausgezogen." },
  { id: "cirrocumulus", glyph: "Cc", name: "Cirrocumulus", nameDe: "Cirrocumulus", kind: "cloud",
    fact: "high sheets of tiny white grains or ripples, each smaller than a fingertip at arm's length, without shading",
    factDe: "hohe Felder aus winzigen weißen Körnchen oder Rippeln, jedes kleiner als eine Fingerkuppe bei ausgestrecktem Arm, ohne Schatten",
    tells: "often short-lived; with spreading cirrus it can mark moistening upper air ahead of a front",
    tellsDe: "oft kurzlebig; zusammen mit sich ausbreitendem Cirrus kann er feuchter werdende Höhenluft vor einer Front anzeigen",
    hook: "The *mackerel sky*: fish-scale ripples. Old sailors' rhyme: 'Mackerel sky and mares' tails make tall ships carry *low sails*.'",
    esel: "Der *Schäfchenhimmel* ganz oben: winzige Schuppen wie bei einer *Makrele*. Kleiner als dein *kleiner Finger* — sonst ist es Altocumulus." },
  { id: "cirrostratus", glyph: "Cs", name: "Cirrostratus", nameDe: "Cirrostratus", kind: "cloud",
    fact: "a thin, milky ice-crystal veil over the whole sky; the Sun stays sharp and shadows remain",
    factDe: "ein dünner, milchiger Schleier aus Eiskristallen über dem ganzen Himmel; die Sonne bleibt scharf, Schatten bleiben erhalten",
    tells: "a veil that thickens and lowers is the classic forerunner of warm-front rain, often 12 to 24 hours ahead",
    tellsDe: "ein Schleier, der dichter wird und absinkt, ist der klassische Vorbote von Warmfrontregen, oft 12 bis 24 Stunden vorher",
    hook: "The *halo maker*: only an ice veil gives the *22° ring*. If you see a halo, you are looking through cirrostratus.",
    esel: "Der *Halo-Macher*: Nur ein Eisschleier erzeugt den *22°-Ring*. Siehst du einen Halo, schaust du durch Cirrostratus." },
  { id: "altocumulus", glyph: "Ac", name: "Altocumulus", nameDe: "Altocumulus", kind: "cloud",
    fact: "mid-level (about 2–7 km) white or grey patches, rolls or rafts, each about a thumb-width at arm's length, usually with shaded sides",
    factDe: "mittelhohe (etwa 2–7 km) weiße oder graue Ballen, Walzen oder Felder, jedes etwa daumenbreit bei ausgestrecktem Arm, meist mit schattigen Seiten",
    tells: "turreted altocumulus (castellanus) on a humid summer morning is a good sign of thunderstorms by afternoon",
    tellsDe: "türmchenförmiger Altocumulus (castellanus) an einem schwülen Sommermorgen ist ein gutes Zeichen für Gewitter am Nachmittag",
    hook: "The *sheep in the sky*: bigger and shadier than cirrocumulus. Little *castles* on a sticky morning mean *storms by tea-time*.",
    esel: "Die klassischen *Schäfchenwolken*: größer und schattiger als Cirrocumulus. Kleine *Burgtürmchen* am schwülen Morgen: *Gewitter* am Nachmittag." },
  { id: "altostratus", glyph: "As", name: "Altostratus", nameDe: "Altostratus", kind: "cloud",
    fact: "a grey or bluish mid-level sheet; the Sun looks like a pale disc seen through ground glass, casts no shadows and makes no halo",
    factDe: "eine graue oder bläuliche mittelhohe Schicht; die Sonne erscheint als blasse Scheibe wie durch Milchglas, wirft keine Schatten und bildet keinen Halo",
    tells: "thickening altostratus after cirrostratus means the warm front's rain is usually only hours away",
    tellsDe: "dichter werdender Altostratus nach Cirrostratus heißt: Der Warmfrontregen ist meist nur noch wenige Stunden entfernt",
    hook: "The *watery sun*: the Sun is there but *blurred*, as if behind frosted glass. No shadows, *no halo* — that is how you tell it from cirrostratus.",
    esel: "Die *Milchglas-Sonne*: Sie ist da, aber *verschwommen*. Keine Schatten, *kein Halo* — daran unterscheidest du ihn von Cirrostratus." },
  { id: "nimbostratus", glyph: "Ns", name: "Nimbostratus", nameDe: "Nimbostratus", kind: "cloud",
    fact: "a thick, dark grey, featureless layer several kilometres deep with a low ragged base, hiding the Sun completely",
    factDe: "eine dicke, dunkelgraue, strukturlose Schicht, mehrere Kilometer mächtig, mit tiefer, zerfranster Untergrenze, die die Sonne völlig verdeckt",
    tells: "steady rain or snow for hours, typical ahead of and along a warm front",
    tellsDe: "stundenlanger gleichmäßiger Regen oder Schnee, typisch vor und an einer Warmfront",
    hook: "*Nimbus* means *rain cloud*: the grey lid of a *wet day*. No thunder, no gaps, just hours of steady rain.",
    esel: "*Nimbus* heißt *Regenwolke*: der graue Deckel eines *Regentags*. Kein Donner, keine Lücken, nur stundenlanger Landregen." },
  { id: "stratocumulus", glyph: "Sc", name: "Stratocumulus", nameDe: "Stratocumulus", kind: "cloud",
    fact: "a low grey-white layer of lumps or rolls with gaps or darker patches; the most widespread cloud type on Earth, especially over cool oceans",
    factDe: "eine tiefe grauweiße Schicht aus Ballen oder Walzen mit Lücken oder dunkleren Stellen; die verbreitetste Wolkenart der Erde, besonders über kühlen Ozeanen",
    tells: "mostly dry or a little drizzle; a grey but settled day",
    tellsDe: "meist trocken oder etwas Niesel; ein grauer, aber ruhiger Tag",
    hook: "A *lumpy grey duvet*: stratus that tried to be cumulus. Each lump is *bigger than your fist* at arm's length — that sets it below altocumulus.",
    esel: "Eine *klumpige graue Bettdecke*: Stratus, der Cumulus werden wollte. Jeder Ballen ist *größer als deine Faust* bei ausgestrecktem Arm — das macht ihn zur tiefen Wolke." },
  { id: "stratus", glyph: "St", name: "Stratus", nameDe: "Stratus (Hochnebel)", kind: "cloud",
    fact: "a uniform, low grey layer, often only a few hundred metres up; lifted fog, or fog that never reached the ground",
    factDe: "eine gleichförmige, tiefe graue Schicht, oft nur wenige hundert Meter hoch; gehobener Nebel oder Nebel, der den Boden nie erreicht hat",
    tells: "drizzle at most; in winter high pressure it can sit for days while the hills above enjoy sunshine",
    tellsDe: "höchstens Niesel; bei winterlichem Hochdruck kann er tagelang liegen, während die Berge darüber in der Sonne liegen",
    hook: "*Stratus* means *spread out*: a *flat grey ceiling*. Climb a hill on a grey winter day and you may break out above it into blue sky.",
    esel: "*Stratus* heißt *ausgebreitet*: eine *flache graue Zimmerdecke*. Im Winter heißt er *Hochnebel* — steig auf einen Berg, und du stehst darüber in der Sonne." },
  { id: "cumulus", glyph: "Cu", name: "Cumulus", nameDe: "Cumulus (Haufenwolke)", kind: "cloud",
    fact: "detached heaps with flat bases and bright cauliflower tops, built by rising thermals; the flat base marks the condensation level",
    factDe: "einzelne Haufen mit flacher Untergrenze und hellen Blumenkohl-Kuppen, gebaut von aufsteigender Warmluft; die flache Basis markiert das Kondensationsniveau",
    tells: "small and flat by midday: fair weather; tall and swelling by late morning: showers or storms later",
    tellsDe: "klein und flach am Mittag: Schönwetter; schon am Vormittag hoch und quellend: später Schauer oder Gewitter",
    hook: "*Cumulus* means *heap*. Every base sits at the *same height* because every thermal hits its *dew point* at the same level — a flat floor in the sky.",
    esel: "*Cumulus* heißt *Haufen*. Alle Basen liegen auf *gleicher Höhe*, weil jede Thermikblase in derselben Höhe ihren *Taupunkt* erreicht — ein flacher Fußboden am Himmel." },
  { id: "cumulonimbus", glyph: "Cb", name: "Cumulonimbus", nameDe: "Cumulonimbus (Gewitterwolke)", kind: "cloud",
    fact: "a towering storm cloud reaching the tropopause, often 10–16 km, its top spread into an anvil; the only cloud that makes thunder, lightning and large hail",
    factDe: "eine aufgetürmte Gewitterwolke bis zur Tropopause, oft 10–16 km hoch, deren Gipfel sich zu einem Amboss ausbreitet; die einzige Wolke mit Donner, Blitz und großem Hagel",
    tells: "heavy showers, lightning, gusts and possibly hail; when you hear thunder, go indoors",
    tellsDe: "Starkregen, Blitze, Böen und womöglich Hagel; wenn du Donner hörst, geh ins Haus",
    hook: "The *king of clouds* wears an *anvil*: the top hits the tropopause lid and spreads sideways. Heap + rain = cumulo-*nimbus*.",
    esel: "Der *König der Wolken* trägt einen *Amboss*: Der Gipfel stößt an den Tropopausen-Deckel und breitet sich seitlich aus. Haufen + Regen = Cumulo-*nimbus*." },

  /* ---- notable forms ---- */
  { id: "mammatus", glyph: "mam", name: "Mammatus", nameDe: "Mammatus", kind: "cloud",
    fact: "rounded pouches hanging from the underside of a cloud, most often a cumulonimbus anvil, where cold, cloudy air sinks into drier air below",
    factDe: "rundliche Beutel an der Unterseite einer Wolke, meist eines Cumulonimbus-Ambosses, wo kalte, wolkige Luft in trockenere Luft darunter absinkt",
    tells: "a sign of a strong storm nearby; the worst may already have passed, or be close — stay alert",
    tellsDe: "ein Zeichen für ein kräftiges Gewitter in der Nähe; das Schlimmste kann schon vorbei oder ganz nah sein — bleib aufmerksam",
    hook: "*Mamma* is Latin for *udder*: the sky's underside *turned upside down*, with clouds that sink instead of rise.",
    esel: "*Mamma* heißt *Euter*: die Wolkenunterseite *auf den Kopf gestellt* — Wolken, die sinken statt steigen." },
  { id: "lenticular", glyph: "len", name: "Lenticular cloud", nameDe: "Linsenwolke (lenticularis)", kind: "cloud",
    fact: "a smooth lens- or saucer-shaped cloud that stays put downwind of mountains, formed in the crest of a standing air wave",
    factDe: "eine glatte, linsen- oder untertassenförmige Wolke, die im Lee von Bergen ortsfest bleibt, gebildet im Kamm einer stehenden Luftwelle",
    tells: "strong winds aloft blowing across the ridge; in the Alps often a föhn situation",
    tellsDe: "starker Höhenwind quer über den Kamm; in den Alpen oft eine Föhnlage",
    hook: "The *UFO cloud*: air flows *through* it, condensing at the front and evaporating at the back, so the cloud *stands still* in a gale.",
    esel: "Die *UFO-Wolke*: Die Luft strömt *hindurch*, kondensiert vorn und verdunstet hinten — so *steht* die Wolke im Sturm still." },
  { id: "fog", glyph: "≡", name: "Fog", nameDe: "Nebel", kind: "cloud",
    fact: "cloud touching the ground, by definition when visibility drops below 1 km; radiation fog forms on clear, calm nights as the ground cools the air to its dew point",
    factDe: "Wolke, die den Boden berührt, per Definition, wenn die Sicht unter 1 km fällt; Strahlungsnebel bildet sich in klaren, windstillen Nächten, wenn der Boden die Luft auf den Taupunkt abkühlt",
    tells: "morning radiation fog that burns off by midday usually means a fine, settled day",
    tellsDe: "morgendlicher Strahlungsnebel, der sich bis Mittag auflöst, kündigt meist einen schönen, ruhigen Tag an",
    hook: "Fog is just a cloud that *lay down*. The map symbol is *three lines* — layers lying flat on the ground.",
    esel: "Nebel ist eine Wolke, die sich *hingelegt* hat. Das Kartensymbol sind *drei Striche* — Schichten, flach am Boden." },
  { id: "contrail", glyph: "✈", name: "Contrail", nameDe: "Kondensstreifen", kind: "cloud",
    fact: "a line cloud made when water vapour in aircraft exhaust condenses and freezes in air colder than about −40 °C",
    factDe: "eine Linienwolke, die entsteht, wenn Wasserdampf aus Triebwerksabgasen in Luft kälter als etwa −40 °C kondensiert und gefriert",
    tells: "vanishing quickly: dry air aloft; lingering and spreading into cirrus: moist upper air, which often comes before a front",
    tellsDe: "schnell verschwindend: trockene Höhenluft; lange bleibend und zu Cirrus zerfließend: feuchte Höhenluft, die oft einer Front vorausgeht",
    hook: "*Con*densation *trail*. *Short trails, dry skies; long trails, wet skies* — the plane only reveals how humid the air up there already is.",
    esel: "*Kurze Streifen, trockene Höhe; lange Streifen, feuchte Höhe* — das Flugzeug verrät nur, wie feucht die Luft dort oben schon ist." },

  /* ---- precipitation and deposits ---- */
  { id: "rain", glyph: "RA", name: "Rain", nameDe: "Regen", kind: "precipitation",
    fact: "liquid drops of 0.5 mm diameter or more; outside the tropics most rain starts as snow high in the cloud and melts on the way down",
    factDe: "flüssige Tropfen ab 0,5 mm Durchmesser; außerhalb der Tropen beginnt der meiste Regen als Schnee hoch in der Wolke und schmilzt auf dem Weg nach unten",
    hook: "Raindrops are *not teardrops*: small ones are spheres, big ones flatten into *burger buns*, and above about 5 mm they break apart.",
    esel: "Regentropfen sind *keine Tränen*: Kleine sind Kugeln, große platten sich zu *Hamburger-Brötchen* ab, und über etwa 5 mm zerplatzen sie." },
  { id: "drizzle", glyph: "DZ", name: "Drizzle", nameDe: "Sprühregen (Niesel)", kind: "precipitation",
    fact: "very small, closely spaced drops under 0.5 mm that seem to float; falls from low stratus, never from tall convective cloud",
    factDe: "sehr kleine, dicht fallende Tropfen unter 0,5 mm, die zu schweben scheinen; fällt aus tiefem Stratus, nie aus hoch aufgetürmten Quellwolken",
    hook: "*Drizzle* drifts, rain drops. Too small to bounce in a puddle: no *rings*, just a *mist that wets*.",
    esel: "*Niesel* schwebt, Regen fällt. Zu klein für Ringe in der Pfütze — ein *Nebel, der nass macht*." },
  { id: "snow", glyph: "SN", name: "Snow", nameDe: "Schnee", kind: "precipitation",
    fact: "ice crystals grown directly from vapour in the cloud, with six-fold symmetry from the shape of the ice lattice; flakes are largest near 0 °C, when wet crystals stick together",
    factDe: "Eiskristalle, direkt aus Dampf in der Wolke gewachsen, mit sechszähliger Symmetrie aus dem Bau des Eisgitters; Flocken sind nahe 0 °C am größten, wenn feuchte Kristalle verkleben",
    hook: "Always *six arms*, because water molecules lock into a *hexagon*. Giant fluffy flakes mean it is *barely freezing*.",
    esel: "Immer *sechs Arme*, weil sich Wassermoleküle zu einem *Sechseck* verbinden. Riesige Flocken heißen: Es ist *knapp unter null*." },
  { id: "sleet", glyph: "PL", name: "Ice pellets (US 'sleet')", nameDe: "Eiskörner", kind: "precipitation",
    fact: "small, clear, bouncing pellets: snow that melted in a warm layer aloft, then refroze in a deep freezing layer near the ground; in British English 'sleet' means a mix of rain and snow instead",
    factDe: "kleine, klare, springende Körner: Schnee, der in einer warmen Schicht in der Höhe schmolz und in einer mächtigen Frostschicht über dem Boden wieder gefror; im britischen Englisch meint „sleet“ dagegen Schneeregen",
    hook: "*Snow, melt, freeze again*: the pellet has been through *three layers*. It bounces and rattles on the window — rain does neither.",
    esel: "*Schnee, schmelzen, wieder gefrieren*: Das Korn ist durch *drei Schichten* gefallen. Es springt und prasselt am Fenster — Regen tut beides nicht." },
  { id: "freezing-rain", glyph: "FZRA", name: "Freezing rain", nameDe: "Gefrierender Regen", kind: "precipitation",
    fact: "supercooled liquid drops that freeze on contact with ground, roads and wires below 0 °C, coating everything in clear glaze ice",
    factDe: "unterkühlte flüssige Tropfen, die beim Auftreffen auf Boden, Straßen und Leitungen unter 0 °C gefrieren und alles mit klarem Eis überziehen",
    tells: "glaze ice on roads within minutes; one of the most dangerous kinds of winter weather",
    tellsDe: "Glatteis auf den Straßen binnen Minuten; eine der gefährlichsten Winterlagen",
    hook: "It falls as *liquid* and lands as *glass*. The freezing layer at the ground is too *thin* to turn it to pellets in time.",
    esel: "Er fällt *flüssig* und landet als *Glas*. Die Frostschicht am Boden ist zu *dünn*, um ihn rechtzeitig zu Körnern zu machen — *Blitzeis*." },
  { id: "hail", glyph: "GR", name: "Hail", nameDe: "Hagel", kind: "precipitation",
    fact: "lumps of ice 5 mm or more across, grown in layers as strong cumulonimbus updrafts carry them through supercooled water; the record stone (South Dakota, 2010) was 20 cm wide",
    factDe: "Eisbrocken ab 5 mm Durchmesser, schichtweise gewachsen, während starke Cumulonimbus-Aufwinde sie durch unterkühltes Wasser tragen; der Rekordstein (South Dakota, 2010) maß 20 cm",
    tells: "only from cumulonimbus; big hail means a very strong updraft, often a supercell",
    tellsDe: "nur aus Cumulonimbus; großer Hagel bedeutet einen sehr starken Aufwind, oft eine Superzelle",
    hook: "Cut a hailstone in half and count the *onion rings*: each layer is a trip through the cloud's *supercooled* water. Big stones need *big updrafts*.",
    esel: "Schneide ein Hagelkorn auf und zähle die *Zwiebelringe*: Jede Schicht ist eine Runde durch das *unterkühlte* Wasser der Wolke. Große Körner brauchen *starke Aufwinde*." },
  { id: "graupel", glyph: "GS", name: "Graupel", nameDe: "Graupel", kind: "precipitation",
    fact: "soft, white, crumbly pellets of 2–5 mm: snow crystals coated in frozen droplets (rime); common in cold showers and key to charging thunderclouds",
    factDe: "weiche, weiße, bröselige Körner von 2–5 mm: Schneekristalle, umhüllt von angefrorenen Tröpfchen (Raureif); häufig in kalten Schauern und entscheidend für die Aufladung von Gewitterwolken",
    tells: "cold air and showery, unstable conditions — typical April weather in Central Europe",
    tellsDe: "kalte Luft und schauerartige, labile Verhältnisse — typisches Aprilwetter",
    hook: "*Snow wearing a rime coat*: squash it between your fingers and it *crumbles*, unlike hard hail. Collisions of graupel and ice crystals *charge the storm*.",
    esel: "*Schnee im Reifmantel*: Zwischen den Fingern *zerbröselt* er, anders als harter Hagel. Typisch für *Aprilwetter* — und Zusammenstöße mit Eiskristallen *laden das Gewitter auf*." },
  { id: "dew", glyph: "Td", name: "Dew", nameDe: "Tau", kind: "precipitation",
    fact: "water condensing directly onto grass and cars that have cooled below the dew point by radiating heat to a clear night sky",
    factDe: "Wasser, das direkt auf Gras und Autos kondensiert, die sich durch Wärmeabstrahlung in einer klaren Nacht unter den Taupunkt abgekühlt haben",
    tells: "heavy dew means a clear, calm night — usually followed by a fine morning",
    tellsDe: "starker Tau bedeutet eine klare, windstille Nacht — meist folgt ein schöner Morgen",
    hook: "Dew does not fall; it *grows in place*. Its symbol Td is the *dew point*: cool any surface below it and water appears.",
    esel: "Tau fällt nicht, er *wächst an Ort und Stelle*. Td ist der *Taupunkt*: Kühl eine Fläche darunter ab, und Wasser erscheint. Tau ist *abgesetzter Niederschlag*." },
  { id: "frost", glyph: "❄", name: "Hoar frost", nameDe: "Reif", kind: "precipitation",
    fact: "feathery ice crystals that grow directly from water vapour (deposition) on surfaces below 0 °C when the dew point is below freezing",
    factDe: "fedrige Eiskristalle, die direkt aus Wasserdampf (Resublimation) auf Flächen unter 0 °C wachsen, wenn der Taupunkt unter dem Gefrierpunkt liegt",
    tells: "a clear, calm, cold night; ground frost can come when the air at head height is still a few degrees above zero",
    tellsDe: "eine klare, windstille, kalte Nacht; Bodenfrost kann kommen, wenn die Luft in Kopfhöhe noch ein paar Grad über null hat",
    hook: "*Frozen dew that skipped the water*: vapour straight to *ice feathers*. The ground freezes first, so the car roof can be white at +3 °C in the air.",
    esel: "*Tau, der das Wasser übersprungen hat*: Dampf direkt zu *Eisfedern*. Der Boden friert zuerst — das Autodach kann bei +3 °C Luft schon weiß sein." },

  /* ---- sky optics ---- */
  { id: "rainbow", glyph: "42°", name: "Rainbow", nameDe: "Regenbogen", kind: "optics",
    fact: "sunlight refracted and reflected once inside raindrops, forming a circle of 42° radius around the point opposite the Sun; red outside, violet inside",
    factDe: "Sonnenlicht, in Regentropfen gebrochen und einmal reflektiert, bildet einen Kreis von 42° Radius um den Punkt gegenüber der Sonne; Rot außen, Violett innen",
    tells: "the shower is on the side away from the Sun; in mid-latitude westerlies a morning rainbow in the west means rain is on its way",
    tellsDe: "der Schauer steht auf der sonnenabgewandten Seite; in den Westwinden mittlerer Breiten heißt ein Morgenregenbogen im Westen: Der Regen ist unterwegs",
    hook: "*Sun at your back, rain in front*. The bow is always *42°* from your shadow's head, so the Sun must be *lower than 42°* to see one.",
    esel: "*Sonne im Rücken, Regen vor dir*. Der Bogen liegt immer *42°* vom Schatten deines Kopfes entfernt — die Sonne muss *tiefer als 42°* stehen." },
  { id: "halo", glyph: "22°", name: "22° halo", nameDe: "22°-Halo", kind: "optics",
    fact: "a ring of 22° radius around the Sun or Moon, made by sunlight refracting through hexagonal ice crystals in cirrostratus",
    factDe: "ein Ring von 22° Radius um Sonne oder Mond, entstanden durch Lichtbrechung in sechseckigen Eiskristallen im Cirrostratus",
    tells: "often, though not always, the herald of a warm front's rain within a day",
    tellsDe: "oft, wenn auch nicht immer, der Vorbote des Warmfrontregens innerhalb eines Tages",
    hook: "A *spread hand* at arm's length is about 22°: thumb at the Sun's edge, little finger on the ring. *Ring around the Moon, rain soon.* Hide the Sun behind a building — never look at it.",
    esel: "Eine *gespreizte Hand* bei ausgestrecktem Arm misst etwa 22°: Daumen am Sonnenrand, kleiner Finger am Ring. *Ring um den Mond, Regen kommt schon.* Versteck die Sonne hinter einem Gebäude — nie hineinschauen." },
  { id: "sundog", glyph: "☼ ☼", name: "Sun dog", nameDe: "Nebensonne", kind: "optics",
    fact: "a bright, often coloured spot about 22° to the left or right of the Sun at the same height, made by flat plate-shaped ice crystals drifting horizontally",
    factDe: "ein heller, oft farbiger Fleck etwa 22° links oder rechts der Sonne in gleicher Höhe, erzeugt von flachen, plattenförmigen Eiskristallen, die waagerecht schweben",
    tells: "ice crystals aloft, as with the halo; most vivid with a low Sun",
    tellsDe: "Eiskristalle in der Höhe, wie beim Halo; am kräftigsten bei tief stehender Sonne",
    hook: "Two *dogs* following their master at *heel*: same height as the Sun, one hand-span either side, red side towards the Sun.",
    esel: "Zwei *Hunde*, die ihrem Herrn *bei Fuß* folgen: gleiche Höhe wie die Sonne, eine Handspanne daneben, die rote Seite zur Sonne." },
  { id: "corona", glyph: "◎", name: "Corona", nameDe: "Kranz (Korona)", kind: "optics",
    fact: "small coloured rings hugging the Moon or Sun, made by diffraction around tiny water droplets in thin cloud; the smaller the droplets, the bigger the rings",
    factDe: "kleine farbige Ringe dicht um Mond oder Sonne, entstanden durch Beugung an winzigen Wassertröpfchen in dünnen Wolken; je kleiner die Tröpfchen, desto größer die Ringe",
    tells: "thin altocumulus or altostratus of water droplets; a shrinking corona suggests growing droplets and possible rain",
    tellsDe: "dünner Altocumulus oder Altostratus aus Tröpfchen; ein schrumpfender Kranz deutet auf wachsende Tröpfchen und möglichen Regen",
    hook: "*Corona is close, halo is far*: a corona hugs the Moon within a few degrees and comes from *droplets*; a halo stands off at 22° and comes from *ice*.",
    esel: "*Kranz ist klein, Halo ist weit*: Der Kranz liegt eng am Mond und kommt von *Tröpfchen*; der Halo steht 22° entfernt und kommt von *Eis*." },
  { id: "crepuscular-rays", glyph: "☀ ⫽", name: "Crepuscular rays", nameDe: "Dämmerungsstrahlen", kind: "optics",
    fact: "shafts of light and shadow from a Sun behind clouds, made visible by haze; they are parallel, and only seem to fan out because of perspective",
    factDe: "Bahnen aus Licht und Schatten von einer Sonne hinter Wolken, sichtbar gemacht durch Dunst; sie verlaufen parallel und scheinen nur durch die Perspektive aufzufächern",
    hook: "Like *railway tracks* meeting at the horizon: parallel beams that *look* like a fan. Old name: the Sun *drawing water*.",
    esel: "Wie *Eisenbahnschienen*, die sich am Horizont treffen: parallele Strahlen, die wie ein Fächer *aussehen*. Volksmund: Die Sonne *zieht Wasser*." },
  { id: "red-sky", glyph: "🌅", name: "Red sky", nameDe: "Abend- und Morgenrot", kind: "optics",
    fact: "low sunlight crosses so much air that blue is scattered away (Rayleigh scattering) and red is left to light the clouds and haze",
    factDe: "tief stehendes Sonnenlicht durchquert so viel Luft, dass Blau herausgestreut wird (Rayleigh-Streuung) und Rot übrig bleibt, um Wolken und Dunst anzustrahlen",
    tells: "in the mid-latitude westerlies of either hemisphere: red at evening means clear air to the west, where tomorrow's weather comes from; red at morning means cloud arriving from the west. It fails in the tropics, where weather comes from the east",
    tellsDe: "in den Westwinden mittlerer Breiten beider Halbkugeln: Abendrot heißt klare Luft im Westen, woher das Wetter von morgen kommt; Morgenrot heißt Wolken, die von Westen heranziehen. In den Tropen, wo das Wetter von Osten kommt, versagt die Regel",
    hook: "*Red sky at night, shepherd's delight; red sky in the morning, shepherd's warning* — it works because weather here travels *west to east*.",
    esel: "*Abendrot — Schönwetterbot'; Morgenrot — mit Regen droht.* Das klappt, weil das Wetter bei uns von *Westen nach Osten* zieht." },

  /* ---- weather systems ---- */
  { id: "sea-breeze", glyph: "⇆", name: "Sea breeze", nameDe: "Seewind", kind: "system",
    fact: "on sunny days land heats faster than water, air rises over the land and cooler sea air flows in, typically 10–20 km/h; at night a weaker land breeze blows the other way",
    factDe: "an sonnigen Tagen erwärmt sich Land schneller als Wasser, über dem Land steigt Luft auf, und kühlere Meeresluft strömt nach, typisch 10–20 km/h; nachts weht ein schwächerer Landwind in die Gegenrichtung",
    tells: "a sea-breeze front pushing inland can trigger a line of showers by afternoon",
    tellsDe: "eine landeinwärts vordringende Seewindfront kann am Nachmittag eine Schauerlinie auslösen",
    hook: "*Wind is named for where it comes from*: a sea breeze blows *from* the sea. Land is the *quick cook*; the sea takes its time.",
    esel: "*Winde heißen nach ihrer Herkunft*: Seewind kommt *vom* Meer. Das Land ist der *schnelle Herd*, das Meer lässt sich Zeit." },
  { id: "cold-front", glyph: "▲▲▲", name: "Cold front", nameDe: "Kaltfront", kind: "system",
    fact: "cold air driving under warm air along a steep boundary, lifting it fast: a narrow band of heavy showers or thunderstorms, then colder, clearer air, rising pressure and a sharp wind shift",
    factDe: "Kaltluft schiebt sich entlang einer steilen Grenze unter Warmluft und hebt sie schnell an: ein schmales Band aus kräftigen Schauern oder Gewittern, danach kältere, klarere Luft, steigender Luftdruck und ein abrupter Windsprung",
    tells: "a dark wall of cloud approaching and pressure that stops falling: gusts and a downpour soon, then clearing showers",
    tellsDe: "eine dunkle Wolkenwand im Anzug und ein Luftdruck, der aufhört zu fallen: bald Böen und ein Guss, danach auflockernde Schauer",
    hook: "Blue *teeth* on the map, pointing where it goes. Cold air is the *bulldozer*: steep, fast and violent, but soon over.",
    esel: "Blaue *Zähne* auf der Karte, die in Zugrichtung zeigen. Kaltluft ist der *Bulldozer*: steil, schnell und heftig, aber bald vorbei." },
  { id: "warm-front", glyph: "◗◗◗", name: "Warm front", nameDe: "Warmfront", kind: "system",
    fact: "warm air gliding up over retreating cold air along a gentle slope of about 1 in 100 to 1 in 200; cloud thickens from cirrus to nimbostratus over hundreds of kilometres before long, steady rain",
    factDe: "Warmluft gleitet auf einer flachen Grenze (etwa 1 zu 100 bis 1 zu 200) über zurückweichende Kaltluft; die Bewölkung verdichtet sich über Hunderte Kilometer von Cirrus bis Nimbostratus, bevor lang anhaltender Regen einsetzt",
    tells: "cirrus, then a halo, then a watery sun, then lowering grey cloud: rain within a day, milder and muggier afterwards",
    tellsDe: "Cirrus, dann ein Halo, dann eine Milchglas-Sonne, dann absinkendes Grau: Regen innerhalb eines Tages, danach milder und feuchter",
    hook: "Red *half-moons* on the map. Warm air is the *slow escalator*: it announces itself a day ahead in the order *Ci → Cs → As → Ns*.",
    esel: "Rote *Halbmonde* auf der Karte. Warmluft ist die *langsame Rolltreppe*: Sie kündigt sich einen Tag vorher an, in der Folge *Ci → Cs → As → Ns*." },
  { id: "high", glyph: "H", name: "High (anticyclone)", nameDe: "Hoch (Antizyklone)", kind: "system",
    fact: "a region of high surface pressure where air sinks and warms, suppressing cloud; winds spiral outwards, clockwise in the northern hemisphere and anticlockwise in the southern",
    factDe: "ein Gebiet hohen Bodenluftdrucks, in dem Luft absinkt und sich erwärmt, was Wolken unterdrückt; die Winde strömen spiralförmig heraus, auf der Nordhalbkugel im Uhrzeigersinn, auf der Südhalbkugel gegen ihn",
    tells: "settled, dry weather with light winds; in winter also fog, frost and stubborn low stratus",
    tellsDe: "beständiges, trockenes Wetter mit schwachem Wind; im Winter auch Nebel, Frost und zäher Hochnebel",
    hook: "*Sinking air is a lid*: it squashes clouds flat. A high is the atmosphere's *quiet room*.",
    esel: "*Absinkende Luft ist ein Deckel*: Sie drückt die Wolken platt. Ein Hoch ist das *ruhige Zimmer* der Atmosphäre." },
  { id: "low", glyph: "L", glyphDe: "T", name: "Low (depression)", nameDe: "Tief (Tiefdruckgebiet)", kind: "system",
    fact: "a region of low surface pressure where air converges and rises, building cloud and rain; winds spiral inwards, anticlockwise in the northern hemisphere and clockwise in the southern",
    factDe: "ein Gebiet niedrigen Bodenluftdrucks, in dem Luft zusammenströmt und aufsteigt, was Wolken und Regen bildet; die Winde strömen spiralförmig hinein, auf der Nordhalbkugel gegen den Uhrzeigersinn, auf der Südhalbkugel mit ihm",
    tells: "falling pressure means a low approaching: wind and rain on the way",
    tellsDe: "fallender Luftdruck heißt: Ein Tief zieht heran — Wind und Regen sind unterwegs",
    hook: "*Buys Ballot's law*: in the northern hemisphere, stand with your *back to the wind* and the low is on your *left* (on your right in the southern).",
    esel: "*Barisches Windgesetz*: Auf der Nordhalbkugel stell dich mit dem *Rücken zum Wind* — das Tief liegt *links* (auf der Südhalbkugel rechts). Auf deutschen Karten heißt es *T*." },
  { id: "foehn", glyph: "⛰", name: "Föhn", nameDe: "Föhn", kind: "system",
    fact: "a warm, dry wind descending the lee side of mountains: air cools slowly while rising and raining out on the windward side, then warms at the faster dry rate of about 1 °C per 100 m on the way down",
    factDe: "ein warmer, trockener Fallwind auf der Leeseite von Gebirgen: Die Luft kühlt beim Aufsteigen und Ausregnen auf der Luvseite langsam ab und erwärmt sich beim Absteigen mit der schnelleren trockenen Rate von etwa 1 °C pro 100 m",
    tells: "unusually warm, clear air and great visibility on the lee side; often ends as the front behind it crosses the mountains",
    tellsDe: "ungewöhnlich warme, klare Luft und Fernsicht im Lee; endet oft, wenn die nachfolgende Front das Gebirge überquert",
    hook: "*Up wet, down dry*: the air gets back more heat on the way down than it lost on the way up. The cloud *wall* sits on the ridge; the *föhn window* opens blue above you.",
    esel: "*Hoch nass, runter trocken*: Die Luft gewinnt beim Abstieg mehr Wärme zurück, als sie beim Aufstieg verlor. Die *Föhnmauer* hängt am Kamm, über dir öffnet sich das blaue *Föhnfenster*." },
  { id: "jet-stream", glyph: "≫", name: "Jet stream", nameDe: "Strahlstrom (Jetstream)", kind: "system",
    fact: "a narrow, meandering band of strong westerly wind near the tropopause, about 9–12 km up, often 150–250 km/h and sometimes over 350 km/h",
    factDe: "ein schmales, mäandrierendes Band starken Westwinds nahe der Tropopause, etwa 9–12 km hoch, oft 150–250 km/h, manchmal über 350 km/h",
    tells: "it steers lows and their fronts; a strong, straight jet brings a quick procession of storms, a wavy, stuck one brings days of the same weather",
    tellsDe: "er steuert die Tiefs und ihre Fronten; ein starker, gerader Jet bringt rasch aufeinanderfolgende Stürme, ein welliger, festsitzender tagelang dasselbe Wetter",
    hook: "The *river in the sky* that the lows float along. Flying *west to east* across the Atlantic you ride it, and can land up to an *hour early*.",
    esel: "Der *Fluss am Himmel*, auf dem die Tiefs treiben. Wer von *West nach Ost* über den Atlantik fliegt, reitet darauf und kann bis zu *eine Stunde früher* landen." },
  { id: "thunderstorm-cell", glyph: "⚡", name: "Thunderstorm cell", nameDe: "Gewitterzelle", kind: "system",
    fact: "one cumulonimbus updraft and its downdraft, living about 30–60 minutes through three stages: towering cumulus, mature (rain, lightning, gusts) and dissipating",
    factDe: "ein Cumulonimbus-Aufwind mit seinem Abwind, der etwa 30–60 Minuten lebt, in drei Stadien: Quellwolke, Reifestadium (Regen, Blitze, Böen) und Auflösung",
    tells: "a gust front of cold outflow arrives minutes before the rain; if you hear thunder you are within reach of lightning — go indoors or into a hard-topped car, never under a tree",
    tellsDe: "eine Böenfront aus ausströmender Kaltluft kommt Minuten vor dem Regen; wer Donner hört, ist in Reichweite der Blitze — ab ins Haus oder ins Auto mit festem Dach, nie unter einen Baum",
    hook: "*Grow, rage, rain itself out* — a single cell chokes its own updraft with the cold rain it makes. *When thunder roars, go indoors.*",
    esel: "*Wachsen, toben, ausregnen* — eine Einzelzelle erstickt ihren Aufwind mit dem eigenen kalten Regen. *Hörst du Donner, ab ins Haus.*" },
  { id: "tropical-cyclone", glyph: "🌀", name: "Tropical cyclone", nameDe: "Tropischer Wirbelsturm", kind: "system",
    fact: "a warm-core storm fuelled by evaporation from seas of about 26.5 °C or warmer; called a hurricane, typhoon or cyclone once sustained winds reach 119 km/h, with a calm eye inside a ring of the strongest winds",
    factDe: "ein Sturm mit warmem Kern, gespeist von Verdunstung aus Meeren ab etwa 26,5 °C; ab 119 km/h Mittelwind heißt er Hurrikan, Taifun oder Zyklon, mit einem ruhigen Auge in einem Ring der stärksten Winde",
    tells: "follow the official warnings; the calm of the eye is not the end — the other side of the eyewall follows",
    tellsDe: "amtlichen Warnungen folgen; die Ruhe im Auge ist nicht das Ende — die andere Seite der Augenwand folgt",
    hook: "*Same storm, three names*: hurricane in the Atlantic, *typhoon* in the north-west Pacific, *cyclone* in the Indian Ocean. It needs *warm water* and dies over land.",
    esel: "*Ein Sturm, drei Namen*: Hurrikan im Atlantik, *Taifun* im Nordwestpazifik, *Zyklon* im Indischen Ozean. Er braucht *warmes Wasser* und stirbt über Land." },
];

export const CLOUD_BY_ID: Record<string, CloudEntry> = Object.fromEntries(CLOUD_ENTRIES.map((e) => [e.id, e]));

export const KIND_ORDER: CloudKind[] = ["cloud", "precipitation", "optics", "system"];

export const KIND_VAR: Record<CloudKind, string> = {
  cloud: "--nb-cloud",
  precipitation: "--nb-precipitation",
  optics: "--nb-optics",
  system: "--nb-system",
};

export function kindVar(kind: CloudKind): string {
  return `var(${KIND_VAR[kind]})`;
}

/** The tile face in the reader's language (German maps mark a low "T"). */
export function glyphOf(e: CloudEntry, lang: "en" | "de"): string {
  return lang === "de" ? (e.glyphDe ?? e.glyph) : e.glyph;
}

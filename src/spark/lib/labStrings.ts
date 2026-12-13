/**
 * Canvas/lab string translation.
 *
 * Labs draw text through the canvas primitives (draw.ts label/meter, the
 * Scope/drawWaves helpers) and the shared control components (controls.tsx).
 * Instead of editing ~26 lab files, those shared layers pass every string
 * through `tl()`, which looks it up in an exact-match EN→DE dictionary.
 * Static strings translate; dynamically templated strings fall through
 * unchanged (numbers and units are universal anyway).
 *
 * The active dictionary is a module-level global so the non-React canvas
 * code can reach it; LanguageProvider keeps it in sync with the language.
 * React components (controls.tsx) additionally subscribe to the language
 * context, so they re-render on switch; canvases repaint every frame.
 */

import { LABS_DE_A } from "./i18n/labsDeA";
import { LABS_DE_B } from "./i18n/labsDeB";

/* canvas descriptions for screen readers (SimCanvas aria-label) */
const LABS_DE_SIM: Record<string, string> = {
  "Arrow keys move the pointer, Enter grabs and releases": "Pfeiltasten bewegen den Zeiger, Enter greift und lässt los",
  "Interactive simulation": "Interaktive Simulation",
  "A live oscilloscope trace of voltages streamed from your Pico over USB, or of a demo stream, with the latest sample and the incoming rate": "Eine Live-Oszilloskopspur der Spannungen, die dein Pico über USB sendet, oder eines Demo-Datenstroms, mit dem letzten Abtastwert und der Empfangsrate",
  "Two draggable point charges with force arrows that grow, shrink and flip between attraction and repulsion as charge and distance change": "Zwei verschiebbare Punktladungen mit Kraftpfeilen, die je nach Ladung und Abstand wachsen, schrumpfen und zwischen Anziehung und Abstoßung wechseln",
  "A positive test charge between two charged plates with field arrows and equipotential lines; its potential and energy change as it moves": "Eine positive Probeladung zwischen zwei geladenen Platten mit Feldpfeilen und Äquipotentiallinien; ihr Potential und ihre Energie ändern sich mit der Position",
  "Electrons drifting through a copper wire past a counting cross-section, with conventional current pointing the opposite way and a running charge count": "Elektronen, die durch einen Kupferdraht an einem Zähl-Querschnitt vorbeidriften, mit entgegengesetzter technischer Stromrichtung und laufender Ladungszählung",
  "A battery, switch and lamp in a loop with moving current dots; opening the switch or adding a short-circuit wire changes the flow": "Batterie, Schalter und Lampe in einem Stromkreis mit wandernden Strompunkten; ein offener Schalter oder ein Kurzschlussdraht verändert den Stromfluss",
  "A battery and resistor loop with current dots and bar meters that follow Ohm's law as you set voltage and resistance": "Ein Stromkreis aus Batterie und Widerstand mit Strompunkten und Balkenanzeigen, die dem ohmschen Gesetz folgen, wenn du Spannung und Widerstand einstellst",
  "A resistor with four colour bands and the resistance and tolerance they encode": "Ein Widerstand mit vier Farbringen und dem Widerstandswert samt Toleranz, den sie codieren",
  "A bulb whose glow follows its power beside a resistor heat check showing how much of its quarter-watt rating is used": "Eine Lampe, deren Leuchten ihrer Leistung folgt, neben einem Wärmetest, der zeigt, wie viel der Viertelwatt-Belastbarkeit eines Widerstands genutzt wird",
  "Three resistors on a 9 V battery wired in series or in parallel, with moving current dots, the equivalent resistance and the total current": "Drei Widerstände an einer 9-V-Batterie in Reihen- oder Parallelschaltung, mit wandernden Strompunkten, Ersatzwiderstand und Gesamtstrom",
  "Kirchhoff's two laws side by side: currents adding at a junction and voltage drops around a 9 V loop with two resistors": "Knotenregel und Maschenregel nebeneinander: Ströme, die sich an einem Knoten addieren, und Spannungsabfälle in einer 9-V-Masche mit zwei Widerständen",
  "A voltage divider or potentiometer with an output gauge; the output voltage follows the resistors or wiper and sags under a load": "Ein Spannungsteiler oder Potentiometer mit Ausgangsanzeige; die Ausgangsspannung folgt den Widerständen oder dem Schleifer und bricht unter Last ein",
  "An RC circuit with a charge and discharge switch beside a scope trace of the capacitor voltage rising and falling at its time constant": "Eine RC-Schaltung mit Lade- und Entladeschalter neben einer Oszilloskopspur der Kondensatorspannung, die mit ihrer Zeitkonstante steigt und fällt",
  "An RL circuit with a switch and optional flyback diode beside scope traces of coil current and voltage, including the kick when the switch opens": "Eine RL-Schaltung mit Schalter und optionaler Freilaufdiode neben Oszilloskopspuren von Spulenstrom und Spulenspannung, samt Spannungsspitze beim Öffnen des Schalters",
  "An LED with a series resistor on an adjustable supply and its I–V curve; the LED glows, stays dark when reversed or burns out": "Eine LED mit Vorwiderstand an einer einstellbaren Versorgung und ihre I–V-Kennlinie; die LED leuchtet, bleibt verpolt dunkel oder brennt durch",
  "An NPN transistor switching an LED, with bars comparing the tiny base current to the much larger collector current": "Ein NPN-Transistor, der eine LED schaltet, mit Balken, die den winzigen Basisstrom mit dem viel größeren Kollektorstrom vergleichen",
  "A 555 timer in astable mode blinking an LED, with scope traces of the capacitor voltage swinging between its two thresholds and of the output": "Ein 555-Timer im astabilen Betrieb, der eine LED blinken lässt, mit Oszilloskopspuren der zwischen ihren zwei Schwellen pendelnden Kondensatorspannung und des Ausgangs",
  "A scrolling sine wave of AC voltage with its peak and RMS levels marked, set by peak voltage and frequency": "Eine durchlaufende Sinuswelle einer Wechselspannung mit markiertem Scheitelwert und Effektivwert, eingestellt über Scheitelspannung und Frequenz",
  "An AC input wave above the rectified output: half-wave, full-wave bridge or bridge with a smoothing capacitor, with the DC average and ripple": "Eine Eingangswechselspannung über dem gleichgerichteten Ausgang: Einweggleichrichter, Brückengleichrichter oder Brücke mit Glättungskondensator, mit Gleichspannungsmittelwert und Welligkeit",
  "Input and output sine waves of an RC filter beside its frequency response curve, with the cutoff frequency and the current operating point marked": "Eingangs- und Ausgangssinus eines RC-Filters neben seinem Frequenzgang, mit markierter Grenzfrequenz und aktuellem Arbeitspunkt",
  "An op-amp comparator with an output LED beside a scope showing the input signal crossing the threshold and the output snapping high or low": "Ein Op-Amp als Komparator mit Ausgangs-LED neben einem Oszilloskop, auf dem das Eingangssignal die Schwelle kreuzt und der Ausgang auf HIGH oder LOW springt",
  "An op-amp with feedback resistors as an inverting amplifier, non-inverting amplifier or buffer, beside input and output waves that clip at the supply rails": "Ein Op-Amp mit Gegenkopplungswiderständen als invertierender Verstärker, nichtinvertierender Verstärker oder Puffer, neben Ein- und Ausgangswellen mit Clipping an den Versorgungsschienen",
  "The symbol of the chosen logic gate with clickable input switches A and B (only A for NOT), wires that light up when they carry a 1, and an output lamp showing 0 or 1": "Das Schaltsymbol des gewählten Logikgatters mit anklickbaren Eingangsschaltern A und B (bei NOT nur A), Leitungen, die bei einer 1 aufleuchten, und einer Ausgangslampe, die 0 oder 1 zeigt",
  "A 4-bit ripple-carry adder: two rows of clickable bits A and B, the carries between columns and the binary and decimal sum": "Ein 4-Bit-Ripple-Carry-Addierer: zwei Reihen anklickbarer Bits A und B, die Überträge zwischen den Spalten und die Summe binär und dezimal",
  "A 3-bit ripple counter of flip-flops with three output LEDs and scope traces showing each stage halving the clock frequency": "Ein 3-Bit-Ripple-Zähler aus Flipflops mit drei Ausgangs-LEDs und Oszilloskopspuren, die zeigen, wie jede Stufe die Taktfrequenz halbiert",
  "The PWM output of a 555 dimmer in slow motion beside the LED and the steady brightness your eye sees as the potentiometer changes the duty cycle": "Das PWM-Ausgangssignal eines 555-Dimmers in Zeitlupe neben der LED und der gleichmäßigen Helligkeit, die dein Auge sieht, während das Poti den Tastgrad ändert",
  "An LC tank circuit with a loss resistor, energy bars for capacitor and coil, and scope traces of the ringing as it dies away": "Ein LC-Schwingkreis mit Verlustwiderstand, Energiebalken für Kondensator und Spule und Oszilloskopspuren der abklingenden Schwingung",
  "A radio tuner: the antenna signal with all stations at once, the signal after the tuned circuit and the tank's response curve across the AM band": "Ein Radiotuner: das Antennensignal mit allen Sendern zugleich, das Signal hinter dem abgestimmten Kreis und die Resonanzkurve des Schwingkreises über das AM-Band",
  "An AM radio signal with its ideal envelope and the output of a diode and RC envelope detector, set by modulation depth and time constant": "Ein AM-Signal mit seiner idealen Hüllkurve und dem Ausgang eines Hüllkurvendetektors aus Diode und RC-Glied, eingestellt über Modulationsgrad und Zeitkonstante",
  "A 5 V linear regulator between its input and a load, with the input and output voltages, a bar splitting the input power into load power and heat, the efficiency, a heatsink verdict and a warning when the input falls below the dropout limit": "Ein 5-V-Linearregler zwischen Eingang und Last, mit Eingangs- und Ausgangsspannung, einem Balken, der die Eingangsleistung in Lastleistung und Wärme aufteilt, dem Wirkungsgrad, einem Urteil zum Kühlkörper und einer Warnung, wenn der Eingang unter die Dropout-Spannung fällt",
  "A buck converter's chopped switch-node voltage above its smoothed output, with efficiency bars comparing it to a linear regulator": "Die zerhackte Schaltknotenspannung eines Abwärtswandlers über seinem geglätteten Ausgang, mit Wirkungsgradbalken im Vergleich zum Linearregler",
  "An ADC transfer staircase against the ideal line, with the operating point, digital code and quantisation error for the chosen input voltage and resolution": "Die Treppenkennlinie eines ADC vor der idealen Geraden, mit Arbeitspunkt, Digitalcode und Quantisierungsfehler für die gewählte Eingangsspannung und Auflösung",
  "The night-light signal chain block by block: room light, LDR divider, ADC reading, threshold decision with hysteresis, PWM duty and the LED": "Die Signalkette des Nachtlichts Block für Block: Raumlicht, LDR-Spannungsteiler, ADC-Wert, Schwellenentscheidung mit Hysterese, PWM-Tastgrad und die LED",
  "A sine wave with its sample points and the wave those samples reconstruct, which becomes a false alias when the sample rate is too low": "Eine Sinuswelle mit ihren Abtastpunkten und der Welle, die sich aus diesen Abtastwerten ergibt und bei zu niedriger Abtastrate zu einem falschen Alias wird",
  "A square, triangle or sawtooth target wave overlaid with a sum of sine harmonics, beside the spectrum bars of that sum": "Eine Rechteck-, Dreieck- oder Sägezahn-Zielform, überlagert mit einer Summe von Sinus-Harmonischen, neben den Spektrumbalken dieser Summe",
  "A noisy sensor signal with step disturbances and the smoother, delayed trace from a moving-average or exponential digital filter": "Ein verrauschtes Sensorsignal mit sprunghaften Störungen und die glattere, verzögerte Spur eines gleitenden Mittelwerts oder eines exponentiellen Digitalfilters",
  "A heater's temperature and drive plotted against the setpoint under proportional control, showing a steady offset or oscillation as the gain changes": "Temperatur und Ansteuerung einer Heizung gegenüber dem Sollwert bei Proportionalregelung, mit bleibender Regelabweichung oder Schwingen je nach Verstärkung",
  "A heater's temperature chasing its setpoint under PID control, with the error, the worst overshoot and the size of the three terms": "Die Temperatur einer Heizung, die unter PID-Regelung ihrem Sollwert nachläuft, mit Fehler, größtem Überschwingen und der Größe der drei Anteile",
  "A histogram of output voltages from a batch of voltage dividers built with resistors of the chosen tolerance, with spec limits and yield": "Ein Histogramm der Ausgangsspannungen einer Serie von Spannungsteilern aus Widerständen der gewählten Toleranz, mit Spezifikationsgrenzen und Ausbeute",
  "A faulty 555 blinker schematic with glowing probe points; clicking a node shows its multimeter reading so you can find the broken part": "Der Schaltplan eines defekten 555-Blinkers mit leuchtenden Messpunkten; ein Klick auf einen Knoten zeigt den Multimeterwert, damit du das defekte Bauteil findest",
  "A simulated Pico oscilloscope: the true signal of the chosen source overlaid with the Pico's sampled reconstruction, showing clipping and aliasing": "Ein simuliertes Pico-Oszilloskop: das wahre Signal der gewählten Quelle, überlagert mit der abgetasteten Rekonstruktion des Pico, samt Clipping und Aliasing",
  "A 4-bit ALU with clickable input bits A and B, the result of the chosen operation in unsigned and signed form and the zero, carry and negative flags": "Eine 4-Bit-ALU mit anklickbaren Eingangsbits A und B, dem Ergebnis der gewählten Operation vorzeichenlos und mit Vorzeichen sowie den Flags für Null, Übertrag und Negativ",
  "A CPU joined to sixteen numbered RAM cells by an address bus and a data bus, animating each read and write": "Eine CPU, die über Adressbus und Datenbus mit sechzehn nummerierten RAM-Zellen verbunden ist; jeder Lese- und Schreibvorgang wird animiert",
  "A small CPU's program counter, instruction register, accumulator and program memory, stepping through the fetch, decode and execute phases of each instruction": "Programmzähler, Befehlsregister, Akkumulator und Programmspeicher einer kleinen CPU, die Schritt für Schritt die Phasen Holen, Dekodieren und Ausführen jedes Befehls durchläuft",
  "A complete 8-bit CPU running a program: sixteen memory cells, program counter, accumulator, zero flag and an output display": "Eine vollständige 8-Bit-CPU, die ein Programm ausführt: sechzehn Speicherzellen, Programmzähler, Akkumulator, Null-Flag und eine Ausgabeanzeige",
  "A radio spectrum before and after a mixer: three stations, the local oscillator, their sum and difference products and the fixed IF filter window": "Ein Funkspektrum vor und nach dem Mischer: drei Sender, der Lokaloszillator, ihre Summen- und Differenzprodukte und das feste ZF-Filterfenster",
  "A signal drawn as a rotating arrow on the I/Q plane beside its I and Q traces; its length carries AM and its spin rate carries FM": "Ein Signal als rotierender Zeiger in der I/Q-Ebene neben seinen I- und Q-Spuren; seine Länge trägt AM, seine Drehgeschwindigkeit FM",
  "A constellation diagram of received BPSK, QPSK or 16-QAM symbols scattered by channel noise, with a count of symbol errors": "Ein Konstellationsdiagramm empfangener BPSK-, QPSK- oder 16-QAM-Symbole, vom Kanalrauschen gestreut, mit Zählung der Symbolfehler",
  "A waterfall display of a radio band with FM stations, a keyed beacon and digital bursts, plus a tuning cursor and the receiver's output there": "Eine Wasserfallanzeige eines Funkbands mit FM-Sendern, einer getasteten Bake und digitalen Bursts, dazu ein Abstimmcursor und die Empfängerausgabe an dieser Stelle",
  "An H-bridge of four clickable switches around a DC motor, showing the current path, motor speed and a blown fuse on shoot-through": "Eine H-Brücke aus vier anklickbaren Schaltern um einen Gleichstrommotor, mit Strompfad, Motordrehzahl und durchgebrannter Sicherung bei Shoot-Through",
  "A hobby servo whose horn swings to the angle set by the pulse width, with its command pulse train, beside a stepper motor whose four coils are energised one at a time while the rotor arrow advances one small step per coil change": "Ein Modellbauservo, dessen Ruderhorn auf den von der Pulsbreite vorgegebenen Winkel schwenkt, mit seiner Folge von Steuerpulsen, neben einem Schrittmotor, dessen vier Spulen nacheinander einzeln bestromt werden, während der Rotorpfeil bei jedem Spulenwechsel einen kleinen Schritt weiterdreht",
  "A slotted encoder disc with two sensors a quarter slot apart, their A and B signals, and the position count and direction they give": "Die Schlitzscheibe eines Encoders mit zwei um einen Viertelschlitz versetzten Sensoren, ihren Signalen A und B sowie Positionszähler und Drehrichtung",
  "A two-sensor robot seen from above driving around a line track; its steering depends on base speed and the PD gains": "Ein Roboter mit zwei Sensoren, der von oben gesehen einer Linienstrecke folgt; seine Lenkung hängt von der Grundgeschwindigkeit und den PD-Verstärkungen ab",
  "A 555 blinker circuit board whose layers (silkscreen, soldermask, top copper, core, bottom copper and drills) can be hidden or pulled apart": "Die Platine eines 555-Blinkers, deren Lagen (Bestückungsdruck, Lötstopplack, Kupfer oben, Kern, Kupfer unten und Bohrungen) sich ausblenden oder auseinanderziehen lassen",
  "A board grid with a chip in the middle and four pairs of pads; you drag from pad to pad to draw each net's trace on two copper layers, where traces on the same layer may not cross and the chip blocks the top layer": "Ein Platinenraster mit einem Chip in der Mitte und vier Pad-Paaren; du ziehst von Pad zu Pad, um die Leiterbahn jedes Netzes auf zwei Kupferlagen zu zeichnen, wobei sich Leiterbahnen auf derselben Lage nicht kreuzen dürfen und der Chip die obere Lage blockiert",
  "A circuit board layout with hidden design mistakes; clicking a suspicious spot marks it and logs what is wrong": "Ein Platinenlayout mit versteckten Entwurfsfehlern; ein Klick auf eine verdächtige Stelle markiert sie und protokolliert, was falsch ist",
  "The blinker circuit board with its part outlines and a height ladder; you click the parts in soldering order from lowest to tallest": "Die Blinker-Platine mit ihren Bauteilumrissen und einer Höhenleiter; du klickst die Bauteile in Lötreihenfolge vom niedrigsten zum höchsten an",
};

export const LAB_DE: Record<string, string> = { ...LABS_DE_A, ...LABS_DE_B, ...LABS_DE_SIM };

let active: Record<string, string> | null = null;

export function setLabDictionary(dict: Record<string, string> | null) {
  active = dict;
}

/** Translate a lab string if the active dictionary knows it; else pass through. */
export function tl(s: string): string {
  if (!active) return s;
  return active[s] ?? s;
}

/** Fill the {0}, {1}, … slots of an (already translated) template string. */
export function fill(s: string, ...args: Array<string | number>): string {
  return s.replace(/\{(\d)\}/g, (m: string, i: string) => (Number(i) < args.length ? String(args[Number(i)]) : m));
}

import type { UnitModule } from "./types";
import { BitsLab, HuffmanLab, TextPixelsLab } from "@/kernel/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Information",
    blurb:
      "Everything a computer stores is a pattern of two symbols. See how numbers, letters, pictures and sound become bits, why a byte can mean four different things, and how a file can be squeezed without losing anything.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "bits-and-numbers",
      unitId: "u0",
      title: "Bits and Numbers",
      subtitle:
        "Binary and hexadecimal, what a fixed number of bits can hold, how negative numbers are stored, and what happens when a result does not fit.",
      seeAlso: [
        { course: "spark", slug: "binary-gates", label: { en: "Spark: Binary & Logic Gates", de: "Spark: Binär & Logikgatter" } },
        { course: "spark", slug: "adders", label: { en: "Spark: Adding with Gates", de: "Spark: Addieren mit Gattern" } },
      ],
      Theory: () => (
        <>
          <h2>Two symbols are enough</h2>
          <p>
            A <strong>bit</strong> is the smallest piece of information there is: one choice between two
            possibilities, written 0 or 1. How a machine holds a bit (a voltage, a magnetised spot, a pit
            in a disc) is a question for electronics. This course takes the bit as given and asks what
            can be built from it. The answer is: everything a computer does.
          </p>
          <p>
            One bit distinguishes two things. Two bits distinguish four (00, 01, 10, 11), three bits
            eight. Every extra bit doubles the count:
          </p>
          <div className="formula">
            n bits can tell 2ⁿ different things apart
            <span className="note">8 bits: 256 · 16 bits: 65,536 · 32 bits: about 4.3 billion</span>
          </div>
          <p>
            A group of eight bits is a <strong>byte</strong>. Bits by themselves carry no meaning. The
            same byte can be a number, a letter or part of a colour; what it <em>is</em> depends entirely
            on how the program reading it has agreed to interpret it.
          </p>

          <h2>Place value, base two</h2>
          <p>
            In the decimal number 407 the digits stand for 4 hundreds, 0 tens and 7 ones: each place is
            worth ten times the place to its right. Binary works the same way, except that each place
            is worth <em>twice</em> the one to its right:
          </p>
          <table>
            <thead>
              <tr><th>Place value</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr>
            </thead>
            <tbody>
              <tr><td>Bits</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
            </tbody>
          </table>
          <p>
            Add the place values under the ones: 128 + 32 + 16 + 4 + 2 = 182. Read this way, as an
            <strong> unsigned</strong> number, a byte runs from 0000 0000 = 0 to 1111 1111 = 255. To go
            the other way, keep subtracting the largest place value that still fits.
          </p>

          <h2>Hexadecimal: binary for humans</h2>
          <p>
            Long rows of bits are hard to read, so programmers group them in fours. Four bits have 16
            possible patterns, and <strong>hexadecimal</strong> gives each pattern one digit: 0 to 9,
            then A to F for ten to fifteen. One byte is exactly two hex digits: 1011 0110 is B6, and
            1111 1111 is FF. Hex is not a different kind of number, only a shorter way to write the
            same bits. You meet it in colour codes (#FF8800), memory addresses and error messages.
          </p>

          <h2>Negative numbers: two&rsquo;s complement</h2>
          <p>
            To store negative whole numbers, nearly every computer uses <strong>two&rsquo;s
            complement</strong>. The idea is small: the top bit keeps its size but counts
            <em> negatively</em>. In a byte the top place is worth −128 instead of +128, so the range
            becomes −128 to 127.
          </p>
          <ul>
            <li>0111 1111 = 127, the largest value;</li>
            <li>1000 0000 = −128, the smallest;</li>
            <li>1111 1111 = −128 + 127 = −1.</li>
          </ul>
          <p>
            To negate a number, flip every bit and add 1: 5 is 0000 0101, flipped 1111 1010, plus one
            1111 1011 = −5. The great advantage is that addition needs no special cases. The circuit
            that adds unsigned numbers gives correct signed results as well, which is why the scheme
            won.
          </p>

          <h2>When the result does not fit</h2>
          <p>
            A register has a fixed number of bits, and arithmetic can produce more. Add 200 and 100 in
            one byte and the true answer, 300, needs nine bits. The ninth bit, the
            <strong> carry</strong>, falls off the end and the byte holds 44.
            Read as signed numbers a different thing can go wrong: 100 + 50 gives the bit pattern for
            150, which as a signed byte means −106. Two positive numbers have produced a negative one.
            That is <strong>overflow</strong>.
          </p>
          <div className="callout warn">
            <span className="co-title">Overflow has consequences</span>
            <p>
              The machine does not complain; it carries on with the wrong value. In 1996 the first
              Ariane 5 rocket was lost about forty seconds after lift-off because a 64-bit number was
              converted into a 16-bit signed one that could not hold it. Careful programs check the
              range before they convert.
            </p>
          </div>

          <h2>A word on fractions</h2>
          <p>
            Numbers with a fractional part are usually stored in <strong>floating point</strong>: a
            sign, a fixed number of significant binary digits and a power of two, like scientific
            notation in base two. Just as one third has no finite decimal expansion (0.333…), one
            tenth has no finite <em>binary</em> one. So 0.1 is stored as the nearest value that fits,
            and tiny errors appear: in most languages 0.1 + 0.2 gives 0.30000000000000004. This is not
            a bug but a consequence of the format. Where exactness matters, as with money, programs
            count in whole cents.
          </p>
        </>
      ),
      lab: {
        title: "One Byte, Four Readings",
        intro: (
          <>
            <p>
              Two bytes, A and B. Click or tap a bit to flip it, or use the sliders. Each row shows the
              same eight bits read as an unsigned number, as a signed number in two&rsquo;s complement
              and as two hex digits. Below the line the two bytes are added column by column, with
              every carry shown above the column it is carried into.
            </p>
            <p>
              With the keyboard: move the focus onto the picture, then the arrow keys move a white
              frame from bit to bit and between A and B, Space or Enter flips the framed bit, and 0
              and 1 set it.
            </p>
            <ul>
              <li>Set A to 1111 1111. What is it unsigned, and what signed? Add B = 1 and explain the result both ways.</li>
              <li>Find two positive signed numbers whose sum comes out negative. What is the smallest such pair you can find?</li>
              <li>Add 200 and 100. Which warning appears, and what is the true sum minus what the byte shows?</li>
              <li>Make A = 65. Which character is that? What changes in the bits when you go from A to a (97)?</li>
            </ul>
          </>
        ),
        Component: BitsLab,
      },
      quiz: [
        {
          q: "How many different values can 10 bits distinguish?",
          choices: ["20", "1,024", "100", "512"],
          answer: 1,
          explain: "Every bit doubles the count: 2¹⁰ = 1,024.",
        },
        {
          q: "What is the hexadecimal number 3C in decimal?",
          choices: ["312", "36", "42", "60"],
          answer: 3,
          explain: "3 × 16 + 12 = 60. C stands for twelve.",
        },
        {
          q: "The byte 1111 1111 is read as a two's-complement number. What is its value?",
          choices: ["−1", "255", "−127", "−255"],
          answer: 0,
          explain: "The top bit counts −128 and the other seven add up to 127, so the value is −1. Read as unsigned, the same bits mean 255.",
        },
        {
          q: "In one byte, 100 + 50 is computed and the result is read as a signed number. What happens?",
          choices: [
            "The byte holds 150, because 150 is less than 255",
            "The computer stops with an error message",
            "The result reads as −106: the sum has overflowed the signed range",
            "A carry leaves the byte on the left and the result reads as 22 instead",
          ],
          answer: 2,
          explain: "The bit pattern is that of 150, but a signed byte only reaches 127; the top bit is set, so it reads as 150 − 256 = −106. No carry leaves the byte, and nothing stops by itself.",
        },
        {
          q: "Why does 0.1 + 0.2 not give exactly 0.3 in most programming languages?",
          choices: [
            "Because processors round every addition to save time",
            "Because 0.1 and 0.2 have no finite binary expansion and are stored approximately",
            "Because floating-point numbers can only hold whole numbers, halves and quarters exactly",
            "Because the result overflows the largest number the format can hold",
          ],
          answer: 1,
          explain: "One tenth in binary is like one third in decimal: it never ends. The stored values are the nearest representable ones, and the small errors show in the sum.",
        },
      ],
      problems: [
        {
          prompt: "What is the binary number 1011 0110 as an unsigned decimal number?",
          answer: 182,
          unit: "",
          tolerancePct: 0.1,
          hint: "The place values are 128, 64, 32, 16, 8, 4, 2, 1. Add those with a 1 under them.",
          explain: "128 + 32 + 16 + 4 + 2 = 182.",
        },
        {
          prompt: "How many different values can a 12-bit number take?",
          answer: 4096,
          unit: "values",
          tolerancePct: 0.1,
          hint: "Each bit doubles the count: 2 to the power 12.",
          explain: "2¹² = 4,096, so an unsigned 12-bit number runs from 0 to 4,095.",
        },
        {
          prompt: "What is the hexadecimal number A7 in decimal?",
          answer: 167,
          unit: "",
          tolerancePct: 0.1,
          hint: "A is ten. The left digit counts sixteens.",
          explain: "10 × 16 + 7 = 167.",
        },
        {
          prompt: "The byte 1111 0110 is read in two's complement. What is its value?",
          answer: -10,
          unit: "",
          tolerancePct: 0.1,
          hint: "Read it as unsigned first, then subtract 256 because the top bit is set.",
          explain: "Unsigned it is 246; 246 − 256 = −10. Check: flip the bits of 0000 1010 (ten) to get 1111 0101, add one: 1111 0110.",
        },
        {
          prompt: "An unsigned byte holds 200. You add 100. What does the byte hold afterwards?",
          answer: 44,
          unit: "",
          tolerancePct: 0.1,
          hint: "The true sum needs nine bits. The ninth bit is worth 256 and is lost.",
          explain: "200 + 100 = 300, and 300 − 256 = 44. The lost bit is the carry.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "text-and-pictures",
      unitId: "u0",
      title: "Text, Pictures and Sound",
      subtitle:
        "How letters became numbers, why an emoji needs four bytes, what a pixel is, and how to work out the size of a file before you make it.",
      buildsOn: ["bits-and-numbers"],
      seeAlso: [{ course: "spark", slug: "sampling", label: { en: "Spark: Sampling & Aliasing", de: "Spark: Abtastung & Aliasing" } }],
      Theory: () => (
        <>
          <h2>A table everyone agrees on</h2>
          <p>
            To store text, people only had to agree which number stands for which character. The
            agreement that stuck was <strong>ASCII</strong>, first published in the United States in
            1963; the small letters were added in the revision of 1967.
            It uses seven bits, so it has 128 entries: the capital letters from 65 (A) to 90 (Z), the
            small letters from 97 to 122, the digits 0 to 9 at 48 to 57, punctuation, and 33 control
            codes such as &ldquo;new line&rdquo;.
          </p>
          <p>
            Notice two things in the table. The digit &ldquo;7&rdquo; is stored as the number 55, not
            as 7: a character that looks like a number is still a character. And a capital and its
            small letter differ by exactly 32, a single bit.
          </p>

          <h2>Unicode: one number for every character</h2>
          <p>
            ASCII has no ä, no é, no Greek and no Chinese. For decades every region used its own
            extension of the table, and a text written with one opened as nonsense with another.
            <strong> Unicode</strong> ended this by giving every character of every writing system one
            number, its <strong>code point</strong>, written like U+00E4 for ä. There is room for more
            than a million code points; well over a hundred thousand are in use, including emoji.
          </p>
          <p>
            A code point is only a number. How that number is laid down in bytes is a second decision,
            the <strong>encoding</strong>. The encoding of the web is <strong>UTF-8</strong>, and it has
            a clever property: it uses a different number of bytes for different characters.
          </p>
          <table>
            <thead>
              <tr><th>Code points</th><th>Bytes</th><th>Examples</th></tr>
            </thead>
            <tbody>
              <tr><td>U+0000 to U+007F</td><td>1</td><td>A, z, 7, ? (exactly the ASCII table)</td></tr>
              <tr><td>U+0080 to U+07FF</td><td>2</td><td>ä, ö, ü, ß, é, Greek, Cyrillic</td></tr>
              <tr><td>U+0800 to U+FFFF</td><td>3</td><td>€, most Chinese and Japanese characters</td></tr>
              <tr><td>U+10000 and above</td><td>4</td><td>emoji such as 😀, rare scripts</td></tr>
            </tbody>
          </table>
          <p>
            An ASCII text is therefore already valid UTF-8, byte for byte, and English text takes no
            more room than before. The price is that the number of bytes and the number of characters
            are no longer the same. &ldquo;Grüße&rdquo; has five characters and seven bytes.
          </p>

          <h2>Pictures: a grid of numbers</h2>
          <p>
            A digital picture is a grid of <strong>pixels</strong>, and each pixel is a number that says
            which colour to show. The number of bits per pixel, the <strong>bit depth</strong>, decides
            how many colours are possible: 1 bit gives black or white, 8 bits give 256 shades, and the
            usual 24 bits give one byte each for red, green and blue, about 16.7 million colours.
          </p>
          <div className="formula">
            raw size in bits = width × height × bits per pixel
            <span className="note">divide by 8 for bytes</span>
          </div>
          <p>
            A full-HD screen of 1920 × 1080 pixels at 24 bits holds 1920 × 1080 × 3 = 6,220,800 bytes,
            about 6 megabytes, for a single uncompressed image. This is why almost every picture you
            meet is compressed, the subject of the next lesson.
          </p>

          <h2>Sound, in one paragraph</h2>
          <p>
            Sound is a pressure that changes smoothly in time. To store it, a converter measures the
            pressure many times a second and writes each measurement down as a number; that is
            <strong> sampling</strong>. A music CD takes 44,100 samples a second, each 16 bits, for two
            channels: 44,100 × 16 × 2 = 1,411,200 bits, about 176 kilobytes, for every second of music.
          </p>

          <div className="callout note">
            <span className="co-title">Kilo means a thousand, usually</span>
            <p>
              A kilobyte (kB) is 1,000 bytes and a megabyte (MB) a million, as with every other unit.
              Memory sizes are often counted in powers of two instead: a kibibyte (KiB) is 1,024
              bytes, a mebibyte (MiB) 1,048,576. Many programs say &ldquo;MB&rdquo; and mean MiB,
              which explains why a new drive seems smaller than the number on its box.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Characters and Pixels, Counted",
        intro: (
          <>
            <p>
              In the text view, type anything. Every character is shown with its code point and the
              bytes a real UTF-8 encoder produces for it; the colour tells how many bytes it needed.
              In the picture view, one small scene is sampled at the resolution and bit depth you
              choose, and the readouts give the size of the raw data.
            </p>
            <ul>
              <li>Type your name. Does the number of bytes equal the number of characters? Add an umlaut or an accent and check again.</li>
              <li>Compare A and a, then 7 and the number seven. What are the byte values?</li>
              <li>How many bytes does one emoji take? How many would the same text need at a fixed four bytes per character?</li>
              <li>In the picture, go from 16 to 32 pixels a side. By what factor does the size grow? Then from 8 to 24 bits per pixel.</li>
              <li>Find the smallest settings at which you can still recognise the scene.</li>
            </ul>
          </>
        ),
        Component: TextPixelsLab,
      },
      quiz: [
        {
          q: "In ASCII and UTF-8, how is the character “7” stored?",
          choices: [
            "As the number 7, like any other seven",
            "As the bit pattern 0111, four bits long",
            "As the number 55, the entry for that character in the table",
            "It cannot be stored as text at all, because only letters have codes",
          ],
          answer: 2,
          explain: "A character is stored as its position in the table. The digit 7 sits at 55; the number seven is something else.",
        },
        {
          q: "What is the difference between Unicode and UTF-8?",
          choices: [
            "Unicode assigns every character a number; UTF-8 is one way to write those numbers as bytes",
            "Unicode is for European languages and UTF-8 for Asian ones",
            "They are two names for the same table of 256 characters",
            "UTF-8 is the older standard that Unicode has since replaced",
          ],
          answer: 0,
          explain: "Unicode is the list of code points. UTF-8 is an encoding of them, using one to four bytes per character.",
        },
        {
          q: "How many bytes does the word “Müll” take in UTF-8?",
          choices: ["4", "8", "16", "5"],
          answer: 3,
          explain: "M, l and l are ASCII and take one byte each; ü lies outside ASCII and takes two. 1 + 2 + 1 + 1 = 5.",
        },
        {
          q: "A picture is 100 × 100 pixels at 24 bits per pixel. How large is the raw data?",
          choices: ["240,000 bytes", "30,000 bytes", "10,000 bytes", "2,400 bytes"],
          answer: 1,
          explain: "100 × 100 × 24 bits = 240,000 bits, which is 30,000 bytes. The first choice forgets to divide by 8.",
        },
        {
          q: "You double both the width and the height of an image and keep the bit depth. The raw size…",
          choices: ["doubles", "stays the same", "becomes four times as large", "becomes eight times as large"],
          answer: 2,
          explain: "Size goes with width × height. Doubling both multiplies the number of pixels by four.",
        },
      ],
      problems: [
        {
          prompt: "A photo is 4,000 × 3,000 pixels at 24 bits per pixel. How large is the raw data, in megabytes (1 MB = 1,000,000 bytes)?",
          answer: 36,
          unit: "MB",
          tolerancePct: 1,
          hint: "24 bits are 3 bytes. Multiply width, height and 3.",
          explain: "4,000 × 3,000 × 3 = 36,000,000 bytes = 36 MB. A camera's JPEG of that photo is usually a tenth of this or less.",
        },
        {
          prompt: "CD sound has 44,100 samples per second, 16 bits per sample and 2 channels. How many megabytes is one minute (1 MB = 1,000,000 bytes)?",
          answer: 10.584,
          unit: "MB",
          tolerancePct: 1,
          hint: "Bits per second first, then divide by 8, then multiply by 60.",
          explain: "44,100 × 16 × 2 = 1,411,200 bits = 176,400 bytes per second; × 60 = 10,584,000 bytes, about 10.6 MB.",
        },
        {
          prompt: "The text “Fünf €” (F, ü, n, f, a space and the euro sign) is stored in UTF-8. How many bytes?",
          answer: 9,
          unit: "bytes",
          tolerancePct: 0.1,
          hint: "ASCII characters take 1 byte, ü takes 2 and € takes 3. The space counts.",
          explain: "F 1 + ü 2 + n 1 + f 1 + space 1 + € 3 = 9 bytes for 6 characters.",
        },
        {
          prompt: "An icon is 64 × 64 pixels with 8 bits per pixel. How many kibibytes (1 KiB = 1,024 bytes) is the raw data?",
          answer: 4,
          unit: "KiB",
          tolerancePct: 1,
          hint: "8 bits are one byte, so the size in bytes is the number of pixels.",
          explain: "64 × 64 = 4,096 bytes = 4 KiB.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "compression",
      unitId: "u0",
      title: "Compression",
      subtitle:
        "Why most files can be made smaller, two ways of doing it without losing a single bit, and why some data cannot be squeezed at all.",
      buildsOn: ["text-and-pictures"],
      Theory: () => (
        <>
          <h2>Redundancy is what you squeeze out</h2>
          <p>
            The last lesson gave every character the same number of bits, whether it was a common
            <em> e</em> or a rare <em>q</em>, and every pixel its own number, even in a sky that is the
            same blue for a thousand pixels in a row. Such data contains <strong>redundancy</strong>:
            parts that could be predicted from the rest. <strong>Compression</strong> rewrites the data
            so that the predictable parts cost fewer bits. A <strong>lossless</strong> method allows the
            original to be rebuilt exactly; a ZIP file is the familiar example.
          </p>

          <h2>Run-length encoding</h2>
          <p>
            The simplest idea: instead of writing a symbol many times, write it once together with how
            often it repeats. The row of pixels
          </p>
          <div className="formula">
            WWWWWWWWWWBBBWWWWWW → 10 W, 3 B, 6 W
            <span className="note">19 symbols become three pairs</span>
          </div>
          <p>
            <strong>Run-length encoding</strong> works well on drawings, icons and scanned pages with
            large areas of one colour, and it was used in fax machines. On data without long runs it
            backfires: &ldquo;abc&rdquo; becomes &ldquo;1a 1b 1c&rdquo;, which is longer than before.
          </p>

          <h2>Huffman coding: short codes for common symbols</h2>
          <p>
            A different source of redundancy is that some symbols are simply more frequent than others.
            Alfred Vail, who worked with Samuel Morse, built this into Morse code around 1840: E is a
            single dot and Q is four signs long. In 1952 David Huffman published a method he had
            found the year before as a student at MIT. It gives the best possible code of this kind
            for any given set of frequencies:
          </p>
          <ol>
            <li>Count how often each symbol occurs. Make each symbol a small tree of its own, labelled with its count.</li>
            <li>Take the two trees with the smallest counts and join them under a new node whose count is their sum.</li>
            <li>Repeat step 2 until a single tree is left.</li>
            <li>Read each symbol&rsquo;s code off the path from the root: 0 for every left turn, 1 for every right turn.</li>
          </ol>
          <p>
            Rare symbols are joined early and end up deep in the tree with long codes; frequent ones
            are joined late and sit near the root with short codes. Because symbols are only ever at
            the leaves, no code is the beginning of another one. Such a <strong>prefix-free</strong> code
            needs no separators: the bits 0 1 0 1 1 can be cut into codes in only one way.
          </p>
          <p>
            For <em>abracadabra</em>, with five different letters, a fixed-length code needs 3 bits per
            letter and 33 bits in all. Huffman&rsquo;s code gives a (five times) a single bit and needs
            23 bits. The receiver must of course know the tree, so real formats store it, or the
            counts, in front of the data.
          </p>

          <h2>Lossless and lossy</h2>
          <p>
            For text, programs and bank records, every bit must come back. For photos, music and video
            it need not: the eye and ear do not notice everything. <strong>Lossy</strong> methods such
            as JPEG and MP3 throw away detail that people are unlikely to perceive, and then compress
            what is left losslessly, often with Huffman coding as the last step. They reach a tenth of
            the size or less, but the discarded detail is gone for good, and saving a JPEG again and
            again makes it worse every time.
          </p>

          <h2>The limit</h2>
          <p>
            Can everything be compressed? No, and the reason is a matter of counting. There are 2ⁿ
            different files of n bits, but fewer than 2ⁿ files that are shorter. A lossless method
            that made every file smaller would have to map two different files to the same result, and
            could then not tell them apart again. So every lossless compressor makes some inputs
            larger.
          </p>
          <p>
            In 1948 Claude Shannon showed what the limit is. He defined the <strong>entropy</strong> of a
            source: the average information per symbol, in bits, which is small when a few symbols
            dominate and largest when all are equally likely. No lossless code can use fewer bits per
            symbol than the entropy on average, and Huffman&rsquo;s code is never more than one bit per
            symbol above it. Data in which all symbols are equally likely and independent, such as
            good random numbers, or a file that has already been compressed, has no redundancy left.
            That is why zipping a ZIP file gains nothing.
          </p>
        </>
      ),
      lab: {
        title: "Growing a Huffman Tree",
        intro: (
          <>
            <p>
              Type a message. The lab counts its symbols and starts with one leaf per symbol. Each
              step joins the two lightest trees, exactly as in the recipe above. When one tree is
              left, the codes appear under the leaves, and the readouts compare the total length with
              a fixed-length code, with plain 8 bits per character, and with Shannon&rsquo;s lower
              bound.
            </p>
            <ul>
              <li>Step through <em>abracadabra</em>. Which two symbols are joined first, and which symbol gets the shortest code?</li>
              <li>Try <em>aaaaaaaabbbbccd</em>. How close does Huffman come to the entropy bound?</li>
              <li>Type a text in which every letter appears once. How much does Huffman save over the fixed-length code now?</li>
              <li>Find a message for which run-length encoding would beat Huffman, and one for which it would be hopeless.</li>
              <li>Can you find a message whose Huffman length is below the entropy bound? Why not?</li>
            </ul>
          </>
        ),
        Component: HuffmanLab,
      },
      quiz: [
        {
          q: "What does a lossless compression method guarantee?",
          choices: [
            "That every file becomes at least a little smaller",
            "That the result is always less than half the original size",
            "That people cannot see or hear any difference",
            "That the original can be rebuilt exactly, bit for bit",
          ],
          answer: 3,
          explain: "Lossless means exact reconstruction. It cannot shrink every file, and “no visible difference” is the promise of lossy methods.",
        },
        {
          q: "On which data does run-length encoding work best?",
          choices: [
            "A black-and-white scan of a page of text with wide margins",
            "A file of random numbers",
            "A novel stored as plain text",
            "A file that has already been zipped once with the same program",
          ],
          answer: 0,
          explain: "Run-length encoding needs long runs of the same symbol, and a scanned page is mostly long runs of white.",
        },
        {
          q: "In Huffman's algorithm, which two trees are joined at each step?",
          choices: [
            "The two with the largest counts",
            "The first and the last in alphabetical order",
            "The two with the smallest counts",
            "Two chosen at random",
          ],
          answer: 2,
          explain: "The two lightest are joined, so the rarest symbols end up deepest in the tree and get the longest codes.",
        },
        {
          q: "Why can a Huffman-coded message be decoded without separators between the codes?",
          choices: [
            "Because all codes have the same length",
            "Because no code is the beginning of another code",
            "Because the codes are assigned in alphabetical order",
            "Because each code ends with a 1",
          ],
          answer: 1,
          explain: "Symbols sit only at the leaves of the tree, so no code is a prefix of another, and the bit stream can be cut up in just one way.",
        },
        {
          q: "Why does zipping an already zipped file make it hardly any smaller?",
          choices: [
            "ZIP programs detect their own files and refuse to work on them",
            "The second pass uses a weaker method than the first",
            "Zipped files are protected against further changes",
            "The first pass has removed the redundancy, and without redundancy there is nothing to squeeze",
          ],
          answer: 3,
          explain: "Well-compressed data looks almost random: its symbols are nearly equally likely. Shannon's bound says such data cannot be made shorter.",
        },
      ],
    },
  ],
};

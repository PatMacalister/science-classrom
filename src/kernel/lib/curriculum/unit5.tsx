import type { UnitModule } from "./types";
import { CryptoLab, PacketLab, WebLab } from "@/kernel/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Networks and Secrets",
    blurb:
      "How a message crosses a network that loses and reorders its pieces, what really happens between pressing Enter and seeing a web page, and how two strangers can agree on a secret while everyone listens.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "packets",
      unitId: "u5",
      title: "Packets and Protocols",
      subtitle:
        "Why data travels in small addressed pieces, how the internet is built in layers, and how TCP makes a reliable connection out of an unreliable network.",
      buildsOn: ["arrays-and-lists"],
      Theory: () => (
        <>
          <h2>Small pieces, sent separately</h2>
          <p>
            The old telephone network connected two callers by reserving a line between them for the
            whole call. Computers talk in short bursts with long silences in between, and a reserved
            line would stand idle most of the time. The internet therefore works by
            <strong> packet switching</strong>. Whatever is sent, whether a web page, a photo or one
            line of chat, is cut into small pieces called <strong>packets</strong>, typically at most
            about 1,500 bytes. Each packet carries a <strong>header</strong> with the address of the
            sender and of the destination, followed by its share of the data.
          </p>
          <p>
            A packet is handed from one <strong>router</strong> to the next. Each router looks only
            at the destination address and decides which of its neighbours is the best next hop. No
            path is set up beforehand. Packets from thousands of conversations share the same
            cables, and if a link fails, later packets simply take another way.
          </p>

          <h2>Addresses</h2>
          <p>
            Every device taking part has an <strong>IP address</strong>. The older form, IPv4, is 32
            bits long and written as four numbers from 0 to 255, such as 203.0.113.10. That allows
            2³² ≈ 4.3 thousand million addresses, which is no longer enough for the world; the newer
            IPv6 uses 128 bits. Because one computer runs many programs at once, each connection
            also names a <strong>port</strong>, a number from 0 to 65,535 that says which program the
            data is for. Web servers conventionally wait on port 80 (HTTP) and 443 (HTTPS).
          </p>

          <h2>Protocols in layers</h2>
          <p>
            A <strong>protocol</strong> is an agreement about the form and order of messages. No
            single protocol does everything. The work is divided into layers, each of which uses the
            layer below without caring how it works:
          </p>
          <table>
            <thead>
              <tr><th>Layer</th><th>Job</th><th>Examples</th></tr>
            </thead>
            <tbody>
              <tr><td>Application</td><td>what the programs say to each other</td><td>HTTP, DNS, e-mail</td></tr>
              <tr><td>Transport</td><td>from program to program; reliability if wanted</td><td>TCP, UDP</td></tr>
              <tr><td>Internet</td><td>from machine to machine across many networks</td><td>IP</td></tr>
              <tr><td>Link</td><td>from one device to its direct neighbour</td><td>Ethernet, Wi-Fi</td></tr>
            </tbody>
          </table>
          <p>
            On the way down, each layer wraps the data from above in its own header, like a letter
            put into one envelope after another; on the way up, each layer removes its envelope.
            This four-layer picture is the one the internet is actually built on. Some books split
            the link layer in two and count five. The seven-layer <strong>OSI model</strong> you may
            also meet is a reference model for talking about networks, not a description of the
            internet&rsquo;s own protocols.
          </p>

          <h2>IP promises very little</h2>
          <p>
            The internet layer works on a &ldquo;best effort&rdquo; basis. A router whose queue is
            full throws packets away. Packets that take different routes may arrive in a different
            order from the one in which they were sent. Occasionally one arrives twice. IP does not
            notice and does not care. This was a deliberate choice: keeping the middle of the
            network simple made it cheap, fast and able to grow.
          </p>

          <h2>TCP: reliability from the ends</h2>
          <p>
            Reliability is added by the two computers at the ends, using the
            <strong> Transmission Control Protocol</strong>:
          </p>
          <ul>
            <li>Every piece of data gets a <strong>sequence number</strong>, so the receiver can put the pieces back in order and discard duplicates.</li>
            <li>The receiver sends an <strong>acknowledgement</strong> for what has arrived.</li>
            <li>If no acknowledgement comes back within a certain time, the <strong>timeout</strong>, the sender <strong>retransmits</strong>.</li>
            <li>The sender may only have a limited number of unacknowledged packets under way at once, the <strong>window</strong>. That keeps it from flooding a slow receiver or a congested network, and real TCP adjusts the window constantly.</li>
          </ul>
          <p>
            The application above sees none of this. It gets an orderly stream of bytes, complete and
            in the right sequence, or an error if the connection breaks down.
          </p>
          <div className="callout note">
            <span className="co-title">When late is worse than lost</span>
            <p>
              Reliability costs time: a lost packet holds up everything behind it until the
              retransmission arrives. For a video call that is the wrong bargain, because a word
              that arrives a second late is useless. Such applications often use <strong>UDP</strong>,
              which adds only port numbers to IP and sends single packets with no guarantee, and
              they cope with the gaps themselves.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Send It in Pieces",
        intro: (
          <>
            <p>
              A message is cut into numbered packets and sent across a link that loses some of them
              and, if you allow it, delays them unevenly. The stepper is the clock. Without the last
              switch the receiver hands on whatever arrives, in the order it arrives. With it, both
              sides run a small but real reliable protocol with acknowledgements, a timeout and a
              sending window. Every run is simulated from its run number, so you can replay it.
            </p>
            <ul>
              <li>Set the loss to 0 % and switch the uneven delay off. Does the message arrive intact? Now switch the uneven delay on.</li>
              <li>Set the loss to 20 %, no acknowledgements, and start several new runs. How often does the whole message arrive?</li>
              <li>Switch acknowledgements on with the same settings. How many data packets are sent altogether, and how many of them are retransmissions?</li>
              <li>Find a run in which an <em>acknowledgement</em> is lost. What does the sender do, and what does the receiver do with the packet it gets twice?</li>
              <li>Compare the number of clock ticks a reliable transfer takes at 0 %, 20 % and 40 % loss.</li>
            </ul>
          </>
        ),
        Component: PacketLab,
      },
      quiz: [
        {
          q: "What does a router look at to decide where to send a packet next?",
          choices: [
            "The contents of the message",
            "The destination address in the packet's header",
            "A path that was reserved before the first packet was sent",
            "The order in which the packets were created",
          ],
          answer: 1,
          explain: "Each packet is forwarded on its own, hop by hop, by its destination address. No path is reserved.",
        },
        {
          q: "Which of these does the Internet Protocol (IP) itself guarantee?",
          choices: [
            "That packets arrive in the same order in which they were sent",
            "That every packet arrives exactly once",
            "That lost packets are sent again",
            "None of these: it delivers on a best-effort basis",
          ],
          answer: 3,
          explain: "IP may lose, reorder or duplicate packets. Anything better has to be built on top of it.",
        },
        {
          q: "How does a TCP sender find out that a packet was lost?",
          choices: [
            "No acknowledgement for it arrives before the timeout",
            "The router that dropped it always reports back",
            "The receiver asks for every packet by number in advance",
            "It cannot find out; it sends every packet three times",
          ],
          answer: 0,
          explain: "Silence is the signal. If the acknowledgement does not come in time, the sender retransmits.",
        },
        {
          q: "What are sequence numbers used for in TCP?",
          choices: [
            "To encrypt the data",
            "To find the shortest route through the network for each one",
            "To put the data back in order and recognise duplicates",
            "To name the program the data is meant for",
          ],
          answer: 2,
          explain: "The receiver sorts by sequence number and throws away what it already has. The program is named by the port.",
        },
        {
          q: "Why do many video calls use UDP rather than TCP?",
          choices: [
            "UDP never loses packets",
            "UDP encrypts the data automatically",
            "UDP packets may be larger",
            "A packet that is retransmitted late is useless in a live conversation",
          ],
          answer: 3,
          explain: "For live sound and pictures, waiting for a retransmission is worse than a small gap. UDP leaves that choice to the application.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-web",
      unitId: "u5",
      title: "How the Web Works",
      subtitle:
        "From a line of text in the address bar to a page on the screen: the parts of a URL, DNS, the TCP and TLS handshakes, and HTTP requests and responses.",
      buildsOn: ["packets"],
      Theory: () => (
        <>
          <h2>The web is not the internet</h2>
          <p>
            The <strong>internet</strong> is the worldwide network of networks that moves packets.
            The <strong>World Wide Web</strong> is one application that runs on it, like e-mail or
            video calls: pages linked to each other, fetched by a <strong>browser</strong> (the
            <em> client</em>) from <strong>web servers</strong>. Tim Berners-Lee proposed it at the
            research centre CERN in 1989, and the first web server and browser were running there by
            the end of 1990. Three inventions hold it together: an address for every resource (the
            URL), a protocol for fetching one (HTTP), and a language for writing pages (HTML).
          </p>

          <h2>Reading a URL</h2>
          <pre>{`https://shop.example.com:443/books/list?sort=price#reviews
└─┬─┘   └──────┬───────┘ └┬┘└────┬────┘ └───┬────┘ └──┬──┘
scheme       host       port   path       query    fragment`}</pre>
          <ul>
            <li>The <strong>scheme</strong> names the protocol: <code>http</code>, or <code>https</code> for HTTP over an encrypted connection.</li>
            <li>The <strong>host</strong> is the name of the server.</li>
            <li>The <strong>port</strong> is usually left out; the default is 443 for https and 80 for http.</li>
            <li>The <strong>path</strong> says which resource on that server is wanted.</li>
            <li>The <strong>query</strong>, after the question mark, carries extra parameters as name=value pairs.</li>
            <li>The <strong>fragment</strong>, after the hash sign, points to a place inside the page. The browser keeps it to itself; it is never sent to the server.</li>
          </ul>

          <h2>Step 1: find the address</h2>
          <p>
            Packets need an IP address, not a name. The <strong>Domain Name System</strong> (DNS) is
            the internet&rsquo;s directory. The browser asks a <strong>resolver</strong>, usually run
            by the internet provider, &ldquo;which address belongs to shop.example.com?&rdquo; The
            resolver finds out by asking a chain of name servers, each responsible for one part of
            the name, read from the right: first a root server, then one for <code>.com</code>, then
            one for <code>example.com</code>. Answers are remembered for a while (<em>cached</em>) at every
            stage, so most questions are answered at once.
          </p>

          <h2>Step 2: open a connection</h2>
          <p>
            With the address in hand, the browser opens a TCP connection by the
            <strong> three-way handshake</strong>: it sends SYN (&ldquo;I would like to talk, my
            sequence numbers start here&rdquo;), the server answers SYN-ACK (&ldquo;agreed, and mine
            start here&rdquo;), and the browser confirms with ACK. Both sides now know that the
            other can send and receive.
          </p>

          <h2>Step 3: make it private</h2>
          <p>
            For <code>https</code> a <strong>TLS handshake</strong> follows. It does two things. The
            two sides agree on secret keys for encrypting everything that follows, using a key
            exchange of the kind explained in the next lesson. And the server proves who it is by
            presenting a <strong>certificate</strong>: a statement &ldquo;this public key belongs to
            shop.example.com&rdquo;, digitally signed by a <strong>certificate authority</strong>
            that the browser already trusts. Without that proof, encryption alone would be of little
            use, because you might be talking privately to an impostor.
          </p>
          <p>
            After the handshake, anyone watching the line still sees which server you are talking to
            and how much data flows, but not the path, the query, the page or anything you type.
          </p>

          <h2>Step 4: ask and answer</h2>
          <p>
            Now the browser sends an <strong>HTTP request</strong>, which is plain text:
          </p>
          <pre>{`GET /books/list?sort=price HTTP/1.1
Host: shop.example.com
Accept: text/html`}</pre>
          <p>
            The first line holds the <strong>method</strong> (GET to fetch something, POST to send
            data, and a few others) and the path. <strong>Header</strong> lines with further details
            follow. The server answers with a <strong>response</strong>: a status line, headers of
            its own, an empty line and then the content.
          </p>
          <table>
            <thead>
              <tr><th>Status code</th><th>Meaning</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr><td>2xx</td><td>success</td><td>200 OK</td></tr>
              <tr><td>3xx</td><td>look elsewhere</td><td>301 Moved Permanently, with the new address</td></tr>
              <tr><td>4xx</td><td>the request was at fault</td><td>404 Not Found</td></tr>
              <tr><td>5xx</td><td>the server failed</td><td>500 Internal Server Error</td></tr>
            </tbody>
          </table>
          <p>
            A page of HTML usually refers to style sheets, scripts and images, and the browser
            fetches each of them with a further request. One visible page can easily be a hundred
            requests.
          </p>

          <h2>A protocol without memory</h2>
          <p>
            HTTP is <strong>stateless</strong>: every request stands on its own, and the server does
            not remember the one before. To recognise a returning visitor, for a login or a shopping
            basket, the server sends a <strong>cookie</strong>, a short piece of text that the
            browser stores and attaches to every later request to the same site. The same mechanism
            lets advertising networks follow people across sites, which is why browsers offer
            settings to restrict it.
          </p>
          <div className="callout note">
            <span className="co-title">Why distance matters</span>
            <p>
              Before the first byte of an https page arrives, messages have crossed the network and
              back about four times: the DNS query, the TCP handshake, the TLS handshake and the
              request itself. At 40 ms each way that is a third of a second in which nothing can be
              shown. Much of the engineering of the modern web (servers close to the user, reusing
              connections, newer protocol versions that combine handshakes) is about saving round
              trips.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "One Page, Message by Message",
        intro: (
          <>
            <p>
              Put a URL together from its parts and step through everything that is sent before the
              page arrives. Each arrow is one message between the browser, a name server and the web
              server; the box below the diagram shows the message itself. The first four readouts
              follow along: which message of how many you are at, the protocol phase (DNS, TCP, TLS
              or HTTP), who is talking to whom, and how many round trips are complete.
            </p>
            <p>
              This is a scripted model of the sequence, not live traffic: nothing is sent over your
              network while you step. The servers are a small model with three host names and five
              paths, not the real internet, and the addresses come from ranges reserved for examples.
            </p>
            <ul>
              <li>Load https://example.org/about and count the messages of each protocol. Which of them could an eavesdropper read?</li>
              <li>Switch the scheme to http. Which messages disappear, and what does the port change to?</li>
              <li>Request the path /old. What does the server answer, and what does the browser do next without being asked?</li>
              <li>Request /login, then switch on the cookie and request another path. Where does the cookie appear?</li>
              <li>Choose the host that does not exist. How far does the browser get?</li>
              <li>Set the delay to 150 ms, roughly a connection to another continent. How long does the user wait for the first byte?</li>
            </ul>
          </>
        ),
        Component: WebLab,
      },
      quiz: [
        {
          q: "In the URL https://news.example.org/sport/today?page=2, which part is the host?",
          choices: ["news.example.org", "https", "/sport/today", "page=2"],
          answer: 0,
          explain: "The host is the server's name, between the :// and the first slash of the path.",
        },
        {
          q: "What is the job of DNS?",
          choices: [
            "It encrypts the connection to the server",
            "It checks that a web page contains no errors",
            "It translates a host name into an IP address",
            "It puts packets back into the right order",
          ],
          answer: 2,
          explain: "DNS is the directory: name in, address out. Encryption is TLS, ordering is TCP.",
        },
        {
          q: "A server answers with status 404. What does that mean?",
          choices: [
            "The request succeeded",
            "The server found nothing at the requested path",
            "The page has moved permanently to a new address",
            "The server itself has crashed",
          ],
          answer: 1,
          explain: "4xx codes say the request was at fault; 404 means there is no resource at that path.",
        },
        {
          q: "With https, what can someone who taps the line still find out?",
          choices: [
            "The password typed into a form",
            "The full text of the page",
            "The path and the query of the URL",
            "Which server is being contacted and roughly how much data flows",
          ],
          answer: 3,
          explain: "The addresses on the packets and their sizes stay visible. Path, query, headers and content are encrypted.",
        },
        {
          q: "HTTP is stateless. How does a site nevertheless recognise that you are logged in?",
          choices: [
            "The browser sends a cookie from the server along with every request",
            "The server remembers your IP address for ever and recognises you by it alone",
            "The TCP connection is kept open for days",
            "The DNS resolver tells the server who you are",
          ],
          answer: 0,
          explain: "The server hands out a cookie once; the browser returns it with each later request to that site.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "cryptography",
      unitId: "u5",
      title: "Cryptography",
      subtitle:
        "From Caesar's shift to keys agreed in public: why old ciphers fall to letter counting, what clock arithmetic has to do with secrets, and what the toy versions leave out.",
      buildsOn: ["the-web", "big-o"],
      Theory: () => (
        <>
          <h2>Ciphers and keys</h2>
          <p>
            <strong>Cryptography</strong> is the art of communicating in the presence of someone who
            should not understand. The readable message is the <strong>plaintext</strong>;
            <strong> encryption</strong> turns it into <strong>ciphertext</strong>, and
            <strong> decryption</strong> turns it back. The method is the <strong>cipher</strong>, and
            what the two parties keep secret is the <strong>key</strong>.
          </p>
          <p>
            A principle stated by Auguste Kerckhoffs in 1883 still holds: a system must stay secure
            even if everything about it except the key is public. Secret methods tend to be weak
            methods that nobody has tested. The ciphers that protect the internet are published in
            full and have survived years of attack by experts.
          </p>

          <h2>A cipher that fails: Caesar&rsquo;s shift</h2>
          <p>
            Julius Caesar is said to have written to his generals with every letter replaced by the
            one three places further on in the alphabet. The key is the size of the shift. It has
            two fatal weaknesses. First, there are only 25 useful keys, so one can simply try them
            all. Second, it leaves the pattern of the language intact: in English and in German
            <em> e</em> is by far the most common letter, so the most common letter of a long enough
            ciphertext is very probably an <em>e</em> in disguise. This <strong>frequency
            analysis</strong> was described by the Arab scholar al-Kindi in the ninth century, and it
            breaks every cipher that always replaces a letter by the same substitute.
          </p>
          <p>
            Modern <strong>symmetric</strong> ciphers such as AES, in which both sides use the same
            key, mix the data so thoroughly that no statistical trace remains, and use keys of 128
            or 256 bits. Trying 2¹²⁸ keys is beyond any computer that could be built. But they leave
            one problem open: how do two parties who have never met get the same key?
          </p>

          <h2>Clock arithmetic</h2>
          <p>
            The answer uses <strong>modular arithmetic</strong>: arithmetic with remainders.
            &ldquo;a mod n&rdquo; is the remainder when a is divided by n. A clock face works mod 12:
            five hours after ten o&rsquo;clock it is three, because 15 mod 12 = 3. The useful rule is
            that you may reduce at any point in a calculation without changing the final remainder,
            so numbers never grow large:
          </p>
          <div className="formula">
            (a · b) mod n = ((a mod n) · (b mod n)) mod n
          </div>
          <p>
            Powers are then easy by repeated squaring. For 5⁶ mod 23: 5² = 25, which is 2; so 5⁴ is
            2² = 4; and 5⁶ = 5⁴ · 5² is 4 · 2 = 8. The opposite direction is the hard one. Given
            that 5ˣ mod 23 = 8, which x was it? The results of 5¹, 5², 5³, … mod 23 jump about with
            no visible order, and nobody knows a method that is fast when the numbers are very
            large. This is the <strong>discrete logarithm</strong> problem. A calculation that is
            easy one way and hard to undo is called a <strong>one-way function</strong>.
          </p>

          <h2>Agreeing on a secret in public</h2>
          <p>
            In 1976 Whitfield Diffie and Martin Hellman published a way for two people to create a
            shared key over a line that anyone may listen to. Publicly, Alice and Bob agree on a
            prime p and a base g. Then:
          </p>
          <ol>
            <li>Alice chooses a secret number a and sends A = gᵃ mod p.</li>
            <li>Bob chooses a secret number b and sends B = gᵇ mod p.</li>
            <li>Alice computes Bᵃ mod p. Bob computes Aᵇ mod p.</li>
          </ol>
          <p>
            Both get the same number, because (gᵇ)ᵃ = (gᵃ)ᵇ = gᵃᵇ. With p = 23, g = 5, a = 6 and
            b = 15: A = 8, B = 19, and both arrive at 2. The eavesdropper Eve has seen p, g, A and B.
            To get the secret she needs a or b, which means solving a discrete logarithm.
          </p>
          <p>
            Soon after came <strong>public-key cryptography</strong> in full: each person has a pair
            of keys, a public one that anyone may know and a private one that is never shared. What
            is encrypted with the public key can only be decrypted with the private one. The same
            pair works in reverse for <strong>digital signatures</strong>: only the holder of the
            private key can produce a signature, and anyone can check it with the public key. RSA,
            published in 1977 by Rivest, Shamir and Adleman, was the first widely used system; it
            later became known that researchers at the British agency GCHQ had found the same ideas
            a few years earlier in secret. A TLS handshake uses all three tools: a key exchange,
            signatures on certificates, and a fast symmetric cipher for the data.
          </p>

          <div className="callout warn">
            <span className="co-title">Toys, not tools</span>
            <p>
              Everything in this lesson and its lab is for understanding only. With a prime like 23,
              Eve needs a few tries; real systems use numbers hundreds of digits long, or elliptic
              curves, where the best known attacks would take longer than the age of the universe.
              And size is the smaller part of the difference. Real protocols also prove who is at
              the other end, use carefully generated random numbers, and defend against attacks
              that measure timing or exploit tiny mistakes. Systems that matter are therefore built
              on standard, publicly reviewed libraries, never on home-made cryptography.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Secrets in the Open",
        intro: (
          <>
            <p>
              Two views. In the key exchange, Alice and Bob each pick a secret number; everything in
              the middle column travels in the open. The stepper lets the eavesdropper Eve try
              exponents one after another until she hits Alice&rsquo;s public value. In the Caesar
              view, a text is encrypted with the chosen shift and a real cracker compares its letter
              counts with the usual shares of each letter for all 26 keys. Both are toy versions for
              understanding, with numbers far too small to protect anything.
            </p>
            <ul>
              <li>With p = 23, check Alice&rsquo;s value A by hand using repeated squaring. Do both sides get the same secret?</li>
              <li>Step Eve through her search. Then choose p = 467 and secrets near the top of the range. How do her tries grow with p?</li>
              <li>Real primes have more than 600 digits. Why does Eve&rsquo;s method not scale, while Alice&rsquo;s calculation does?</li>
              <li>In the Caesar view, shorten the plaintext word by word. At what length does the cracker start to get the key wrong?</li>
              <li>Type a German sentence and let the cracker assume English. Does it still work? Why is that not surprising?</li>
            </ul>
          </>
        ),
        Component: CryptoLab,
      },
      quiz: [
        {
          q: "Why is the Caesar cipher easy to break even without a computer?",
          choices: [
            "Because it is a secret method",
            "Because it changes the length of the text",
            "Because there are only 25 useful keys and the letter frequencies of the language survive",
            "Because it works only for Latin",
          ],
          answer: 2,
          explain: "Few keys, and every e is always replaced by the same letter. Either weakness alone is enough.",
        },
        {
          q: "What does Kerckhoffs's principle say?",
          choices: [
            "A cipher is secure only as long as the method behind it stays completely secret",
            "A system should remain secure even if everything except the key is known",
            "Longer messages are harder to decrypt",
            "Every key may be used only once",
          ],
          answer: 1,
          explain: "Security must rest on the key alone. Public, well-tested methods are stronger than secret ones.",
        },
        {
          q: "What is 7² mod 10?",
          choices: ["9", "4", "5", "49"],
          answer: 0,
          explain: "7² = 49, and 49 divided by 10 leaves the remainder 9.",
        },
        {
          q: "In a Diffie–Hellman exchange, what does an eavesdropper see?",
          choices: [
            "Both secret numbers a and b",
            "The shared secret, but not p and g",
            "Nothing at all, because the line is already encrypted before the exchange",
            "p, g and the two public values A and B, but neither secret number",
          ],
          answer: 3,
          explain: "Everything sent is public. The secrets a and b never leave their owners, and recovering them means solving a discrete logarithm.",
        },
        {
          q: "Why must real software not use a key exchange with small numbers like those in the lab?",
          choices: [
            "Small numbers make the calculation too slow",
            "Small primes are protected by patents",
            "An attacker can simply try all the exponents; real systems need vastly larger numbers and vetted libraries",
            "The two sides would get different secrets",
          ],
          answer: 2,
          explain: "The toy shows the idea. Its security is zero: the search space is tiny, and real protocols need much more than large numbers.",
        },
      ],
      problems: [
        {
          prompt: "What is 100 mod 7?",
          answer: 2,
          unit: "",
          tolerancePct: 0.1,
          hint: "Find the largest multiple of 7 that does not exceed 100.",
          explain: "14 × 7 = 98, and 100 − 98 = 2.",
        },
        {
          prompt: "It is 9 o'clock now. What time does a 12-hour clock show 50 hours later?",
          answer: 11,
          unit: "o'clock",
          tolerancePct: 0.1,
          hint: "(9 + 50) mod 12.",
          explain: "59 = 4 × 12 + 11, so the clock shows 11.",
        },
        {
          prompt: "Work out 3⁵ mod 7.",
          answer: 5,
          unit: "",
          tolerancePct: 0.1,
          hint: "3² = 9, which is 2 mod 7. Then 3⁴ = (3²)².",
          explain: "3² → 2; 3⁴ → 2² = 4; 3⁵ = 3⁴ · 3 → 4 · 3 = 12 → 5. (Directly: 243 = 34 × 7 + 5.)",
        },
        {
          prompt: "Diffie–Hellman with p = 11 and g = 2. Alice's secret is a = 4. Which value A does she send?",
          answer: 5,
          unit: "",
          tolerancePct: 0.1,
          hint: "A = 2⁴ mod 11.",
          explain: "2⁴ = 16, and 16 mod 11 = 5.",
        },
        {
          prompt: "In the same exchange Bob's secret is b = 3, so he sends B = 2³ mod 11 = 8. Which shared secret does Alice compute from B and her a = 4?",
          answer: 4,
          unit: "",
          tolerancePct: 0.1,
          hint: "8⁴ mod 11. Reduce after every squaring: 8² = 64.",
          explain: "8² = 64 → 9; 8⁴ → 9² = 81 → 4. Bob gets the same from A: 5³ = 125 = 11 × 11 + 4.",
        },
      ],
    },
  ],
};

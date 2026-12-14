"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, T, TextField, Toggle, useTl } from "@/kernel/components/controls";
import { StepBar, useStepper } from "@/kernel/components/labs/stepper";
import { NET_WINDOW, loadPage, sendMessage } from "@/kernel/lib/algo/net";
import { caesar, crackCaesar, diffieHellman, letterCounts, LETTER_FREQ, modPow, primitiveRoots } from "@/kernel/lib/algo/crypto";
import { fmtInt } from "@/kernel/lib/sim/helpers";
import { tl as ctl } from "@/kernel/lib/labStrings";
import * as D from "@/kernel/lib/sim/draw";
import * as P from "@/kernel/lib/sim/plot";

/* =====================================================================
 * Lab 5.1 — A message cut into packets and sent over a link that loses
 * and delays them. With acknowledgements switched on, the sender keeps a
 * window of unacknowledged packets and retransmits after a timeout, and
 * the receiver puts packets back in order before handing them on. The
 * whole run is simulated up front from the seed; the stepper is the clock.
 * ===================================================================== */

const PKT_SIZES = [2, 4, 6, 8];

export function PacketLab() {
  const [text, setText] = useState("Hello, packet world!");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [loss, setLoss] = useState(20);
  const [reorder, setReorder] = useState(true);
  const [reliable, setReliable] = useState(false);
  const [seed, setSeed] = useState(1);
  const msg = text.length ? text : "?";
  const run = sendMessage({ text: msg, size: PKT_SIZES[sizeIdx], loss: loss / 100, reorder, reliable, seed });
  const st = useStepper(run.end, 3);
  const t = st.step;
  const done = t === st.max;
  const delivered = run.delivered[Math.min(t, run.delivered.length - 1)] ?? "";
  const n = run.packets.length;
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };
  const sentBy = run.flights.filter((f) => f.kind === "data" && f.sent <= t);
  const lostBy = run.flights.filter((f) => f.lost && f.arrive <= t).length;
  const ackedSet = new Set(run.flights.filter((f) => f.kind === "ack" && !f.lost && f.arrive <= t).map((f) => f.seq));
  const arrivedSet = new Set(run.flights.filter((f) => f.kind === "data" && !f.lost && f.arrive <= t).map((f) => f.seq));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 190, 330);
    D.panel(ctx, 700, 10, 190, 330);
    D.label(ctx, "sender", 105, 32, { size: 14, bold: true });
    D.label(ctx, "receiver", 795, 32, { size: 14, bold: true });
    const rh = Math.min(30, 280 / n);
    run.packets.forEach((pk, i) => {
      const sent = sentBy.some((f) => f.seq === i);
      const acked = ackedSet.has(i);
      D.cell(ctx, 24, 50 + i * rh, 30, rh - 3, String(i), { size: 12, fill: D.COL.cell, color: D.COL.muted });
      D.cell(ctx, 58, 50 + i * rh, 128, rh - 3, pk.replace(/ /g, "␣"), { size: 13, fill: acked ? D.alpha(D.COL.good, 0.25) : sent ? D.alpha(D.COL.s1, 0.2) : D.COL.cell, stroke: acked ? D.COL.good : sent ? D.COL.s1 : D.COL.line });
      const got = arrivedSet.has(i);
      D.cell(ctx, 714, 50 + i * rh, 30, rh - 3, String(i), { size: 12, fill: D.COL.cell, color: D.COL.muted });
      D.cell(ctx, 748, 50 + i * rh, 128, rh - 3, got ? pk.replace(/ /g, "␣") : "", { size: 13, fill: got ? D.alpha(D.COL.s1, 0.2) : "#0b0f17", stroke: got ? D.COL.s1 : "#1a2230" });
    });
    // the link
    D.wire(ctx, [[200, 120], [700, 120]], D.COL.line, 2);
    D.wire(ctx, [[200, 250], [700, 250]], D.COL.line, 2);
    D.label(ctx, "data →", 450, 60, { size: 12, color: D.COL.muted });
    if (reliable) D.label(ctx, "← acknowledgements", 450, 300, { size: 12, color: D.COL.muted });
    let lane = 0;
    for (const f of run.flights) {
      if (f.sent > t || f.arrive < t) continue;
      const full = f.lost ? (f.arrive - f.sent) * 2 : f.arrive - f.sent;
      const frac = Math.min(1, (t - f.sent) / Math.max(1, full));
      const isData = f.kind === "data";
      const x = isData ? 215 + frac * 440 : 655 - frac * 440;
      const y = (isData ? 84 : 262) + (lane++ % 3) * 22 - (isData ? 0 : 0);
      const dying = f.lost && f.arrive === t;
      const color = dying ? D.COL.bad : isData ? (f.retransmission ? D.COL.amber : D.COL.s1) : D.COL.good;
      D.cell(ctx, x, y, 44, 20, dying ? "✕" : isData ? `#${f.seq}` : `ok ${f.seq}`, { size: 12, fill: D.alpha(color, 0.3), stroke: color, bold: true });
    }
    D.panel(ctx, 10, 350, 880, 80);
    D.label(ctx, "what the application at the far end has received", 450, 370, { size: 12, color: D.COL.muted, maxW: 850 });
    D.label(ctx, delivered ? delivered.replace(/ /g, "␣") : "…", 450, 402, { size: 19, bold: true, mono: true, color: done ? (run.intact ? D.COL.good : D.COL.bad) : D.COL.text, maxW: 850 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A sender and a receiver joined by a link; numbered packets travel to the right and acknowledgements to the left, some are lost on the way, and below is the text the receiving application has been handed so far"
      />
      <Controls>
        <TextField label="Message" value={text} onChange={reset(setText)} maxLength={36} />
        <PickSlider label="Characters per packet" values={PKT_SIZES} index={sizeIdx} onChange={reset(setSizeIdx)} fmt={(v) => `${v}`} />
        <Slider label="Packets lost" min={0} max={40} step={5} value={loss} onChange={reset(setLoss)} fmt={(v) => `${v} %`} />
        <Toggle label="Uneven delay (packets can overtake)" value={reorder} onChange={reset(setReorder)} />
        <Toggle label="Acknowledge, retransmit and reorder" value={reliable} onChange={reset(setReliable)} />
        <Actions actions={[{ label: "New run", onClick: () => reset(setSeed)(seed + 1) }, { label: "Replay run 1", onClick: () => reset(setSeed)(1) }]} />
        <StepBar s={st} unit="Clock ticks" />
      </Controls>
      <Readouts>
        <Readout label="Packets in the message" value={String(n)} />
        <Readout label="Data packets sent so far" value={String(sentBy.length)} />
        <Readout label="Of those, retransmissions" value={String(sentBy.filter((f) => f.retransmission).length)} tone="amber" />
        <Readout label="Lost on the link so far" value={String(lostBy)} tone={lostBy ? "warn" : undefined} />
        <Readout label="Acknowledged" value={reliable ? `${ackedSet.size} / ${n}` : "–"} />
        <Readout label="Received text" value={delivered || "–"} />
        <Readout label="Outcome" value={!done ? "still under way" : run.intact ? "arrived intact" : "arrived damaged"} tone={done ? (run.intact ? "good" : "warn") : undefined} />
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
      <p className="kn-note"><T s="Sending window:" /> {NET_WINDOW} <T s="packets may be unacknowledged at once." /></p>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — Loading one page, message by message. The URL is put
 * together from its parts and parsed again; the model then plays the
 * exchange a browser has with a name server and a web server: DNS, the
 * TCP handshake, the TLS handshake (for https) and HTTP.
 * ===================================================================== */

const PROTO_COLOR: Record<string, string> = { DNS: D.COL.s3, TCP: D.COL.s1, TLS: D.COL.s2, HTTP: D.COL.s5 };
const WEB_HOSTS = ["example.org", "www.beispiel.example", "shop.example.com", "no-such-site.example"];
const WEB_PATHS = ["/", "/about", "/old", "/login", "/missing"];

export function WebLab() {
  const [scheme, setScheme] = useState<"https" | "http">("https");
  const [host, setHost] = useState(WEB_HOSTS[0]);
  const [path, setPath] = useState("/about");
  const [query, setQuery] = useState(false);
  const [cookie, setCookie] = useState(false);
  const [latency, setLatency] = useState(40);
  const tl = useTl();
  const url = `${scheme}://${host}${path}${query ? "?lang=en" : ""}`;
  const load = loadPage(url, cookie)!;
  const st = useStepper(load.steps.length, 0);
  const now = st.step > 0 ? load.steps[st.step - 1] : null;
  const done = st.step === st.max;
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };
  const lanes = [150, 450, 750];
  const who = ["browser", "name server", "web server"];
  // an answer that has reached the browser closes one round trip
  const tripsSoFar = load.steps.slice(0, st.step).filter((s) => s.to === 0).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    ["your browser", "name server (DNS)", "web server"].forEach((name, i) => {
      D.cell(ctx, lanes[i] - 100, 22, 200, 32, name, { size: 14, mono: false, bold: true, fill: D.COL.cellLit });
      D.dashed(ctx, [[lanes[i], 54], [lanes[i], 420]], D.COL.line, 1.5);
    });
    const gap = Math.min(34, 350 / load.steps.length);
    load.steps.slice(0, st.step).forEach((s, k) => {
      const y = 76 + k * gap;
      const color = PROTO_COLOR[s.proto];
      const x1 = lanes[s.from];
      const x2 = lanes[s.to];
      D.arrow(ctx, x1 + (x2 > x1 ? 6 : -6), y, x2 + (x2 > x1 ? -6 : 6), y, color, k === st.step - 1 ? 3 : 1.8, 9);
      const mid = s.from + s.to === 1 ? 300 : s.from + s.to === 2 ? 450 : 600;
      D.label(ctx, `${ctl(s.title)}${s.title === "HTTP response" ? " " + s.lines[0].split(" ")[1] : ""}`, s.from + s.to === 2 ? 600 : mid, y - 10, { size: 12, color: k === st.step - 1 ? D.COL.text : D.COL.muted, maxW: s.from + s.to === 2 ? 290 : 280 });
    });
  };

  return (
    <>
      <Controls>
        <Segmented label="Scheme" options={[{ value: "https", label: "https" }, { value: "http", label: "http" }]} value={scheme} onChange={reset(setScheme)} />
        <Select label="Host" options={WEB_HOSTS.map((h) => ({ value: h, label: h }))} value={host} onChange={reset(setHost)} />
        <Select label="Path" options={WEB_PATHS.map((p) => ({ value: p, label: p }))} value={path} onChange={reset(setPath)} />
        <Toggle label="Query string ?lang=en" value={query} onChange={reset(setQuery)} />
        <Toggle label="Cookie from an earlier visit" value={cookie} onChange={reset(setCookie)} />
        <Slider label="One-way delay to each server" min={5} max={200} step={5} value={latency} onChange={setLatency} fmt={(v) => `${v} ms`} />
      </Controls>
      <p className="kn-url" aria-label={tl("The URL")}>{url}</p>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A sequence diagram with three vertical lines for the browser, the name server and the web server; each message sent so far is an arrow between two of them, labelled with its protocol"
      />
      <Controls>
        <StepBar s={st} unit="Messages sent" />
      </Controls>
      <pre className="kn-code kn-message" aria-live="polite" aria-label={tl("The message just sent")}>
        {now ? `${now.proto}  ${tl(who[now.from])} → ${tl(who[now.to])}\n${now.lines.join("\n")}` : tl("No message sent yet. Press Step.")}
      </pre>
      {now?.note ? <p className="kn-note">{tl(now.note)}</p> : null}
      <Readouts>
        <Readout label="Message now" value={`${st.step} / ${load.steps.length}`} />
        <Readout label="Protocol phase" value={now ? (done ? `${now.proto} · ${tl("exchange finished")}` : now.proto) : "not started"} tone={done ? "good" : undefined} />
        <Readout label="Who is talking to whom" value={now ? `${tl(who[now.from])} → ${tl(who[now.to])}` : "nobody yet"} />
        <Readout label="Round trips completed so far" value={String(tripsSoFar)} tone="amber" />
        <Readout label="Host" value={load.parts.host} />
        <Readout label="Port" value={String(load.parts.port)} />
        <Readout label="Path and query" value={load.parts.path + (load.parts.query ? `?${load.parts.query}` : "")} />
        <Readout label="Encrypted in transit" value={scheme === "https" ? "yes" : "no"} tone={scheme === "https" ? "good" : "warn"} />
        <Readout label="Final status" value={!done ? "not finished" : load.status ? String(load.status) : "no answer: the name does not exist"} tone={done ? (load.status === 200 ? "good" : "warn") : undefined} />
        <Readout label="Round trips before the first byte" value={String(load.roundTrips)} tone="amber" />
        <Readout label="Waiting time before the first byte" value={`${load.roundTrips * 2 * latency} ms`} tone="amber" />
        <Readout label="Messages in total" value={String(load.steps.length)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — Two toy ciphers. Diffie–Hellman with a small prime: both
 * sides compute the same secret from what they exchanged in the open,
 * and the eavesdropper recovers it only by trying exponents one by one.
 * Caesar: a shift cipher broken by comparing letter frequencies for all
 * 26 keys. Both are for understanding only.
 * ===================================================================== */

const DH_PRIMES = [23, 47, 97, 199, 467];
const DEFAULT_PLAIN = "Meet me at the old bridge at noon and bring the map with you";
const CRACK_FRAME: P.Frame = { x: 60, y: 250, w: 800, h: 130, x0: 0, x1: 26, y0: 0, y1: 1 };
const FREQ_FRAME: P.Frame = { x: 60, y: 50, w: 800, h: 130, x0: 0, x1: 26, y0: 0, y1: 1 };

export function CryptoLab() {
  const [mode, setMode] = useState<"dh" | "caesar">("dh");
  const [pIdx, setPIdx] = useState(0);
  const [aRaw, setA] = useState(6);
  const [bRaw, setB] = useState(15);
  const [plain, setPlain] = useState(DEFAULT_PLAIN);
  const [key, setKey] = useState(3);
  const [lang, setLang] = useState<"en" | "de">("en");
  const p = DH_PRIMES[pIdx];
  const g = primitiveRoots(p)[0];
  const a = Math.min(aRaw, p - 2);
  const b = Math.min(bRaw, p - 2);
  const dh = diffieHellman(p, g, a, b);
  const st = useStepper(mode === "dh" ? dh.eveTries : 0, 3);
  const eveFound = st.step >= dh.eveTries;
  const cipher = caesar(plain, key);
  const crack = crackCaesar(cipher, lang);
  const counts = letterCounts(cipher);
  const reset = <V,>(set: (v: V) => void) => (v: V) => {
    set(v);
    st.reset();
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    if (mode === "dh") {
      D.panel(ctx, 10, 10, 270, 420);
      D.panel(ctx, 290, 10, 320, 420);
      D.panel(ctx, 620, 10, 270, 420);
      D.label(ctx, "Alice", 145, 34, { size: 16, bold: true, color: D.COL.s1 });
      D.label(ctx, "in the open (Eve listens)", 450, 34, { size: 14, bold: true, color: D.COL.amber, maxW: 300 });
      D.label(ctx, "Bob", 755, 34, { size: 16, bold: true, color: D.COL.s3 });
      D.meter(ctx, 40, 60, 210, "secret a", String(a), D.COL.s1);
      D.meter(ctx, 650, 60, 210, "secret b", String(b), D.COL.s3);
      D.meter(ctx, 345, 60, 100, "prime p", String(p), D.COL.amber);
      D.meter(ctx, 455, 60, 100, "base g", String(g), D.COL.amber);
      D.label(ctx, `A = ${g}^${a} mod ${p}`, 145, 140, { size: 14, mono: true, maxW: 250 });
      D.label(ctx, `B = ${g}^${b} mod ${p}`, 755, 140, { size: 14, mono: true, maxW: 250 });
      D.arrow(ctx, 250, 180, 640, 180, D.COL.s1, 2.5, 10);
      D.label(ctx, `A = ${dh.A}`, 450, 166, { size: 16, bold: true, mono: true, color: D.COL.s1 });
      D.arrow(ctx, 650, 226, 260, 226, D.COL.s3, 2.5, 10);
      D.label(ctx, `B = ${dh.B}`, 450, 212, { size: 16, bold: true, mono: true, color: D.COL.s3 });
      D.label(ctx, `${dh.B}^${a} mod ${p}`, 145, 280, { size: 14, mono: true, maxW: 250 });
      D.label(ctx, `${dh.A}^${b} mod ${p}`, 755, 280, { size: 14, mono: true, maxW: 250 });
      D.meter(ctx, 40, 300, 210, "shared secret", String(dh.sAlice), D.COL.good);
      D.meter(ctx, 650, 300, 210, "shared secret", String(dh.sBob), D.COL.good);
      D.label(ctx, "Eve tries exponents one by one:", 450, 280, { size: 13, color: D.COL.muted, maxW: 300 });
      const x = Math.max(1, st.step);
      D.label(ctx, st.step === 0 ? "…" : `${g}^${x} mod ${p} = ${modPow(g, x, p)}`, 450, 310, { size: 16, mono: true, bold: true, color: eveFound ? D.COL.bad : D.COL.text, maxW: 300 });
      D.label(ctx, eveFound ? `${ctl("found a after this many tries:")} ${dh.eveTries}` : `${ctl("looking for the result")} ${dh.A}`, 450, 344, { size: 13, color: eveFound ? D.COL.bad : D.COL.muted, maxW: 300 });
      if (eveFound) D.label(ctx, `${ctl("so the secret is")} ${dh.eveSecret}`, 450, 372, { size: 14, bold: true, color: D.COL.bad, maxW: 300 });
    } else {
      D.panel(ctx, 10, 10, 880, 420);
      const total = Math.max(1, crack.letters);
      const maxShare = Math.max(0.14, ...counts.map((c) => c / total));
      P.axes(ctx, FREQ_FRAME, { title: "letters of the ciphertext (bars) against the language's usual shares, shifted by the cracker's key (line)" });
      counts.forEach((c, i) => {
        const hgt = (c / total / maxShare) * FREQ_FRAME.h;
        ctx.fillStyle = D.alpha(D.COL.s1, 0.7);
        ctx.fillRect(P.px(FREQ_FRAME, i + 0.15), FREQ_FRAME.y + FREQ_FRAME.h - hgt, (FREQ_FRAME.w / 26) * 0.7, hgt);
        D.label(ctx, String.fromCharCode(65 + i), P.px(FREQ_FRAME, i + 0.5), FREQ_FRAME.y + FREQ_FRAME.h + 13, { size: 12, mono: true, color: D.COL.muted });
      });
      D.wire(ctx, LETTER_FREQ[lang].map((_, i): [number, number] => [P.px(FREQ_FRAME, i + 0.5), FREQ_FRAME.y + FREQ_FRAME.h - (LETTER_FREQ[lang][(i - crack.best + 26) % 26] / 100 / maxShare) * FREQ_FRAME.h]), D.COL.amber, 2);
      const worst = Math.max(1e-9, ...crack.scores);
      P.axes(ctx, CRACK_FRAME, { title: "misfit for each of the 26 possible keys (lowest wins)" });
      crack.scores.forEach((sc, k) => {
        const hgt = (sc / worst) * CRACK_FRAME.h;
        ctx.fillStyle = k === crack.best ? D.COL.good : D.alpha(D.COL.s3, 0.6);
        ctx.fillRect(P.px(CRACK_FRAME, k + 0.15), CRACK_FRAME.y + CRACK_FRAME.h - Math.max(2, hgt), (CRACK_FRAME.w / 26) * 0.7, Math.max(2, hgt));
        D.label(ctx, String(k), P.px(CRACK_FRAME, k + 0.5), CRACK_FRAME.y + CRACK_FRAME.h + 13, { size: 12, mono: true, color: k === crack.best ? D.COL.good : D.COL.muted });
      });
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Either a key exchange between Alice and Bob with everything sent in the open shown in the middle, where the eavesdropper tries exponents one after another, or the letter counts of a Caesar-encrypted text with the misfit of each of the 26 possible keys"
      />
      <Controls>
        <Segmented label="Show" options={[{ value: "dh", label: "Key exchange" }, { value: "caesar", label: "Caesar cipher" }]} value={mode} onChange={reset(setMode)} />
        {mode === "dh" ? (
          <>
            <PickSlider label="Prime p" values={DH_PRIMES} index={pIdx} onChange={reset(setPIdx)} fmt={(v) => `${v}`} />
            <Slider label="Alice's secret a" min={1} max={p - 2} step={1} value={a} onChange={reset(setA)} />
            <Slider label="Bob's secret b" min={1} max={p - 2} step={1} value={b} onChange={reset(setB)} />
            <StepBar s={st} unit="Eve's tries" />
          </>
        ) : (
          <>
            <TextField label="Plain text" value={plain} onChange={setPlain} maxLength={120} />
            <Slider label="Key (shift)" min={0} max={25} step={1} value={key} onChange={setKey} />
            <Segmented label="Language the cracker assumes" options={[{ value: "en", label: "English" }, { value: "de", label: "German" }]} value={lang} onChange={setLang} />
          </>
        )}
      </Controls>
      {mode === "dh" ? (
        <Readouts>
          <Readout label="Sent in the open" value={`p = ${p} · g = ${g} · A = ${dh.A} · B = ${dh.B}`} tone="amber" />
          <Readout label="Alice computes" value={String(dh.sAlice)} tone="good" />
          <Readout label="Bob computes" value={String(dh.sBob)} tone="good" />
          <Readout label="Tries Eve needs" value={String(dh.eveTries)} tone="warn" />
          <Readout label="Tries Eve has made" value={String(st.step)} />
          <Readout label="Exponents to try at most" value={fmtInt(p - 1)} />
        </Readouts>
      ) : (
        <Readouts>
          <Readout label="Ciphertext" value={cipher || "–"} tone="amber" />
          <Readout label="Letters counted" value={String(crack.letters)} />
          <Readout label="Key the cracker picks" value={String(crack.best)} tone={crack.best === key % 26 ? "good" : "warn"} />
          <Readout label="Cracker is right" value={crack.best === key % 26 ? "yes" : "no"} tone={crack.best === key % 26 ? "good" : "warn"} />
          <Readout label="Text recovered by the cracker" value={caesar(cipher, -crack.best) || "–"} />
        </Readouts>
      )}
    </>
  );
}

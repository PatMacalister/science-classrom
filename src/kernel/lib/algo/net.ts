/**
 * A message sent as packets over an unreliable link, and the steps of
 * loading a web page. Both are deterministic: the link's losses and delays
 * come from a seeded generator.
 */

import { seeded } from "./bits";

export interface NetParams {
  text: string;
  /** Characters per packet. */
  size: number;
  /** Probability that any one packet or acknowledgement is lost. */
  loss: number;
  /** Variable delay, so packets can overtake each other. */
  reorder: boolean;
  /** Acknowledgements, retransmission and in-order delivery. */
  reliable: boolean;
  seed: number;
}

export interface Flight {
  kind: "data" | "ack";
  seq: number;
  sent: number;
  /** Tick of arrival (or of the loss, half-way). */
  arrive: number;
  lost: boolean;
  retransmission: boolean;
}

export interface NetRun {
  packets: string[];
  flights: Flight[];
  /** What the receiving application has been handed, per tick. */
  delivered: string[];
  /** Packets acknowledged at the sender, per tick. */
  acked: number[];
  /** Tick after which nothing happens any more. */
  end: number;
  dataSent: number;
  retransmissions: number;
  lostCount: number;
  intact: boolean;
}

export const NET_DELAY = 6;
export const NET_JITTER = 8;
export const NET_TIMEOUT = 2 * (NET_DELAY + NET_JITTER) + 2;
export const NET_WINDOW = 4;
const MAX_TICKS = 900;

export function sendMessage(p: NetParams): NetRun {
  const rand = seeded(p.seed * 7919 + 13);
  const chars = [...p.text];
  const packets: string[] = [];
  for (let i = 0; i < chars.length; i += p.size) packets.push(chars.slice(i, i + p.size).join(""));
  const n = packets.length;
  const flights: Flight[] = [];
  const delivered: string[] = [];
  const ackedPerTick: number[] = [];
  const lastSent = Array<number>(n).fill(-1);
  const acked = Array<boolean>(n).fill(false);
  const buffer = Array<string | null>(n).fill(null);
  let app = "";
  let nextInOrder = 0;
  let nextNew = 0;
  let retransmissions = 0;
  let dataSent = 0;
  let end = 0;

  const launch = (kind: Flight["kind"], seq: number, t: number, retransmission: boolean) => {
    const lost = rand() < p.loss;
    const delay = NET_DELAY + (p.reorder ? Math.floor(rand() * (NET_JITTER + 1)) : 0);
    flights.push({ kind, seq, sent: t, arrive: lost ? t + Math.ceil(delay / 2) : t + delay, lost, retransmission });
  };

  for (let t = 0; t < MAX_TICKS; t++) {
    // arrivals of this tick, in the order the flights were launched
    const landing = flights.filter((f) => !f.lost && f.arrive === t);
    for (const f of landing) {
      if (f.kind === "ack") acked[f.seq] = true;
      else if (!p.reliable) app += packets[f.seq];
      else {
        buffer[f.seq] = packets[f.seq];
        while (nextInOrder < n && buffer[nextInOrder] !== null) app += buffer[nextInOrder++];
        launch("ack", f.seq, t, false);
      }
    }
    // the sender transmits at most one packet per tick
    if (!p.reliable) {
      if (nextNew < n) {
        launch("data", nextNew++, t, false);
        dataSent++;
      }
    } else {
      let base = 0;
      while (base < n && acked[base]) base++;
      let pick = -1;
      for (let s = base; s < Math.min(n, base + NET_WINDOW); s++) {
        if (acked[s]) continue;
        if (lastSent[s] >= 0 && t - lastSent[s] >= NET_TIMEOUT) {
          pick = s;
          break;
        }
        if (lastSent[s] < 0 && pick < 0) pick = s;
      }
      if (pick >= 0) {
        if (lastSent[pick] >= 0) retransmissions++;
        launch("data", pick, t, lastSent[pick] >= 0);
        lastSent[pick] = t;
        dataSent++;
      }
    }
    delivered.push(app);
    ackedPerTick.push(acked.filter(Boolean).length);
    end = t;
    const inFlight = flights.some((f) => f.arrive > t);
    const senderDone = p.reliable ? acked.every(Boolean) : nextNew >= n;
    if (senderDone && !inFlight) break;
  }
  return {
    packets,
    flights,
    delivered,
    acked: ackedPerTick,
    end,
    dataSent,
    retransmissions,
    lostCount: flights.filter((f) => f.lost).length,
    intact: app === p.text,
  };
}

/* ------------------------------------------------------------------ */

export interface UrlParts {
  scheme: string;
  host: string;
  port: number;
  path: string;
  query: string;
  fragment: string;
}

/** Splits an http(s) URL into its parts; null when it is not one. */
export function parseUrl(url: string): UrlParts | null {
  const m = url.match(/^(https?):\/\/([^/:?#]+)(?::(\d+))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/);
  if (!m) return null;
  const scheme = m[1];
  return { scheme, host: m[2].toLowerCase(), port: m[3] ? Number(m[3]) : scheme === "https" ? 443 : 80, path: m[4] || "/", query: m[5] ?? "", fragment: m[6] ?? "" };
}

/** The lab's whole internet: three names and one that does not exist. */
export const DNS_TABLE: Record<string, string> = {
  "example.org": "203.0.113.10",
  "www.beispiel.example": "198.51.100.7",
  "shop.example.com": "192.0.2.44",
};

export interface WebStep {
  proto: "DNS" | "TCP" | "TLS" | "HTTP";
  /** 0 = browser, 1 = DNS resolver, 2 = web server. */
  from: number;
  to: number;
  /** Short English caption; labs translate it. */
  title: string;
  /** The message itself, as protocol text. Not translated. */
  lines: string[];
  /** One English sentence about the message; labs translate it. */
  note?: string;
}

export interface PageLoad {
  parts: UrlParts;
  steps: WebStep[];
  /** Final HTTP status, or 0 when no response was received. */
  status: number;
  /** Network round trips before the first byte of the page arrives. */
  roundTrips: number;
}

const PAGES: Record<string, { status: number; reason: string; location?: string; cookie?: boolean; bytes: number }> = {
  "/": { status: 200, reason: "OK", bytes: 5120 },
  "/about": { status: 200, reason: "OK", bytes: 2311 },
  "/old": { status: 301, reason: "Moved Permanently", location: "/about", bytes: 0 },
  "/login": { status: 200, reason: "OK", cookie: true, bytes: 1408 },
  "/missing": { status: 404, reason: "Not Found", bytes: 312 },
};

export function loadPage(url: string, haveCookie: boolean): PageLoad | null {
  const parts = parseUrl(url);
  if (!parts) return null;
  const steps: WebStep[] = [];
  const ip = DNS_TABLE[parts.host];
  steps.push({ proto: "DNS", from: 0, to: 1, title: "DNS query: which address belongs to this name?", lines: [`QUERY  ${parts.host}  type A`] });
  if (!ip) {
    steps.push({ proto: "DNS", from: 1, to: 0, title: "DNS answer: no such name", lines: [`ANSWER ${parts.host}  NXDOMAIN`] });
    return { parts, steps, status: 0, roundTrips: 1 };
  }
  steps.push({ proto: "DNS", from: 1, to: 0, title: "DNS answer: the IP address", lines: [`ANSWER ${parts.host}  A  ${ip}`] });
  steps.push({ proto: "TCP", from: 0, to: 2, title: "TCP: request a connection", lines: [`SYN      to ${ip}:${parts.port}  seq=1000`] });
  steps.push({ proto: "TCP", from: 2, to: 0, title: "TCP: accept and acknowledge", lines: ["SYN-ACK  seq=5000  ack=1001"] });
  steps.push({ proto: "TCP", from: 0, to: 2, title: "TCP: acknowledge, connection open", lines: ["ACK      seq=1001  ack=5001"] });
  let roundTrips = 2;
  if (parts.scheme === "https") {
    steps.push({ proto: "TLS", from: 0, to: 2, title: "TLS: hello, with a key share", lines: ["ClientHello", `  server_name: ${parts.host}`, "  key_share: …"], note: "The browser names the server it wants and sends its public value for the key exchange." });
    steps.push({ proto: "TLS", from: 2, to: 0, title: "TLS: hello back, certificate and proof", lines: ["ServerHello", "  key_share: …", "Certificate", "CertificateVerify", "Finished"], note: "The server sends its own public value and a certificate for its name, signed by a certificate authority." });
    steps.push({ proto: "TLS", from: 0, to: 2, title: "TLS: certificate checked, keys agreed", lines: ["Finished"], note: "The browser has checked the certificate. Everything after this message is encrypted." });
    roundTrips++;
  }
  let path = parts.path;
  let status = 0;
  for (let hop = 0; hop < 3; hop++) {
    const page = PAGES[path] ?? PAGES["/missing"];
    const target = path + (parts.query && hop === 0 ? `?${parts.query}` : "");
    const req = [`GET ${target} HTTP/1.1`, `Host: ${parts.host}`, "Accept: text/html"];
    if (haveCookie) req.push("Cookie: session=7f3a91");
    steps.push({ proto: "HTTP", from: 0, to: 2, title: "HTTP request", lines: req });
    const res = [`HTTP/1.1 ${page.status} ${page.reason}`];
    if (page.location) res.push(`Location: ${page.location}`);
    if (page.cookie) res.push("Set-Cookie: session=7f3a91; HttpOnly" + (parts.scheme === "https" ? "; Secure" : ""));
    if (page.bytes) res.push("Content-Type: text/html; charset=utf-8", `Content-Length: ${page.bytes}`, "", "<!doctype html> …");
    steps.push({ proto: "HTTP", from: 2, to: 0, title: "HTTP response", lines: res });
    status = page.status;
    if (hop === 0) roundTrips++;
    if (!page.location) break;
    path = page.location;
  }
  return { parts, steps, status, roundTrips };
}

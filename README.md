# 🔬 Science Academy

One app, several hands-on courses — built to live on a single subdomain
(e.g. `science.patrickhasse.de`). The landing page at `/` is the course picker;
each course lives under its own route prefix with its own theme, curriculum,
progress and language-aware interface:

| Course | Route | Field | Finale |
| --- | --- | --- | --- |
| ⚡ **Spark Academy** | `/spark` | Electrical engineering (57 lessons, 21 units, 4 tiers + specializations) | Real builds: 555 blinker, PWM dimmer, Pico firmware, a self-built oscilloscope, CPU/SDR/robot/PCB branches |
| ⚗️ **Catalyst Academy** | `/catalyst` | Chemistry (25 lessons, 7 units, core + advanced) | Kitchen Lab (red-cabbage pH, CO₂ balloon, crystals) and a lemon battery lighting an LED — plus all 118 elements with a memory hook each at `/catalyst/elements` |
| 🧬 **Helix Academy** | `/helix` | Biology (23 lessons, 10 units, core + advanced through immunity, nerves and CRISPR) | Real DNA pulled out of a strawberry on a stick, and a balloon inflated by living yeast to a volume you predicted — plus the genetic code with a hook for every amino acid at `/helix/codons` |
| 🪐 **Vector Academy** | `/vector` | Physics (18 lessons, 7 units, core + advanced) | g measured by hand with a string and a stopwatch, and the speed of sound clapped against a wall — plus every SI unit, prefix and constant with a memory hook at `/vector/units` |
| 🤖 **Servo Academy** | `/servo` | Robotics (19 lessons, 7 units, core + advanced) | Two robots that answer to you: a line follower tuned from lurching to lapping, and an arm taught by demonstration to a measured 80% success rate — plus the whole parts bench with a memory hook each at `/servo/parts` |
| 🪨 **Strata Academy** | `/strata` | Geology (22 lessons, 7 units, core + advanced) | A rock hunt with nail, coin and vinegar, keyed out in a field notebook, and a real outcrop read in the field — mapped, measured for strike and dip with a phone, and its story written down — plus 38 rocks and minerals with a memory hook each at `/strata/cabinet` |
| 🔭 **Orbit Academy** | `/orbit` | Astronomy (21 lessons, 7 units, core + advanced) | A first night under the real sky — the pole found, your latitude measured with a home-made quadrant — and the sky measured by hand: the sidereal day timed against a star and the Sun sized through a pinhole — plus 44 sky objects with a memory hook each at `/orbit/atlas` |
| ⛅ **Nimbus Academy** | `/nimbus` | Weather & climate (21 lessons, 7 units, core + advanced) | A home-made weather station — rain gauge, jar barometer, wind vane and a shaded thermometer — logged twice a day for a fortnight, and ten days of your own forecasts scored against reality, "same as today" and the official forecast — plus 38 clouds and weather phenomena with a memory hook each at `/nimbus/clouds` |
| 🌿 **Biome Academy** | `/biome` | Ecology & evolution (21 lessons, 7 units, core + advanced) | A survey of your own patch of ground — sample plots, an abiotic profile, a diversity index and a food web — and a selection experiment with paper dots on patterned cloth, run against a blindfolded control — plus 39 interactions, patterns and mechanisms with a memory hook each at `/biome/field-guide` |
| 💾 **Kernel Academy** | `/kernel` | Computing (21 lessons, 7 units, core + advanced) | A sorting race with real playing cards — selection, insertion and merge sort counted comparison by comparison at 8, 16 and 32 cards and set against n² and n·log n — and programs of your own for a tiny computer with ten instructions and 32 memory cells, run cycle by cycle — plus 45 data structures, algorithms and ideas with a memory hook each at `/kernel/toolbox` |
| 🎲 **Sigma Academy** | `/sigma` | Statistics & probability (21 lessons, 7 units, core + advanced) | Two hundred rolls of two dice tallied at the kitchen table and set against the theory, block of 20 by block of 20, and a small study of your own — at least thirty observations, described, given a bootstrap interval and written up with its limits — plus 42 measures, rules, distributions and inference ideas with a memory hook each at `/sigma/formulas` |
| 🏛️ **Zenith Academy** | `/zenith` | Observatory tour (23 lessons, 7 units, core + advanced) | An unofficial walk through the exhibits of Griffith Observatory, each one a working simulation — with the Sun's noon height and your own latitude measured from the shadow of a stick, and a planned night under the real sky to close — plus 24 stations with a memory hook each on the schematic floor plan at `/zenith/floorplan` |
| 🔥 **Kelvin Academy** | `/kelvin` | Thermodynamics (23 lessons, 7 units, core + advanced) | Warm and cold tap water mixed in a mug, the temperature predicted with Q = m·c·ΔT before it is measured and the missing heat tracked down, and a home heat study — the cooling curve of a cup recorded, fitted with Newton's law of cooling and compared with a lid, a wrap or another cup — plus 40 quantities, laws, processes and machines with a memory hook each at `/kelvin/formulas` |
| 💎 **Carbon Academy** | `/carbon` | Organic chemistry (23 lessons, 7 units, core + advanced) | Three food-safe kitchen experiments — red-cabbage indicator, oil and water with washing-up liquid, yeast fed with different sugars — each explained with the structures of the molecules at work, and a one-page portrait of an everyday molecule from a label — plus 52 functional groups, reactions, concepts and molecules, each with a structure drawn by the course's own molecule engine and a memory hook, at `/carbon/groups` |

Every lesson everywhere: **theory → interactive lab → quiz** (≥ 75% to pass),
with numeric problems on quantitative lessons, a spaced-repetition review deck
(`/<course>/review`), a cross-unit final exam (`/<course>/exam`) whose misses
feed that deck, a progress dashboard (`/<course>/stats`) and a printable
certificate (`/<course>/certificate`).

(Saga Academy, the storytelling and novel-writing course, was built here and
has moved to the sibling `music-classroom` app.)

Across courses: **`/search`** covers all 338 lessons in both languages, by
title and by their full text (theory, lab intros, quizzes, problems and
checklists; a text match shows the words around it), and every entry of the
reference pages, where a hit opens the page on that entry
(`/catalyst/elements#na`). Lessons
can point at their counterpart in another field ("same idea, other course"),
and every lab is keyboard-operable — the canvas takes focus, arrow keys steer a
virtual pointer, Enter grabs and releases, and the readouts are a live region
so a screen reader hears the simulation's state change.

## Running it

```bash
npm install
npm run dev        # → http://localhost:3000
```

Production: `npm run build && npm start`. Docker: `docker compose up` — the
sync database persists in the `science-data` volume. Point the reverse proxy /
Coolify domain at port 3000 and the whole site (landing + all courses) is
served from the one container.

## Progress, language & sync

- **Progress** is per course, offline-first in localStorage
  (`<course>-academy-progress-v1` — the same keys the standalone apps used, so
  existing browser progress carries over).
- **Language** (EN/DE) is one shared preference (`science-lang`) across the
  landing page and every course. Every course is fully bilingual:
  interface, every lesson body (theory, quizzes, problems, checklists) and the
  canvas labels inside the simulations. German quiz answers keep the same
  indices as the English originals — the review deck relies on it.
- **Sync codes are account-global**: enable sync in any course and the same
  code links every course's progress across devices. Server-side, blobs are
  stored per `(course, account)` in `./data/science.db` (node:sqlite, JSON
  fallback; hosted-DB seam in `src/shared/server/store.ts` — see
  `PLACEHOLDERS.md`). API: `/api/sync/<course>/{account,progress}`.
- **Scan to link**: the sync panel can show the code as a **QR code**
  encoding `…/<course>#sync=<code>`. Scanning it on a second device opens the
  course and links itself automatically; the shared provider adopts the code,
  merges both sides and scrubs the hash from the URL (the code rides in the
  fragment, so it never reaches server logs).

## Architecture

```
src/
  app/
    page.tsx               Landing page (course picker — cards from the manifest)
    layout.tsx             Root shell: html/body + self-hosted fonts only
    globals.css            One stylesheet; per-course accents via .theme-<id>
    spark/…                Spark segment: layout (theme + providers) + pages
    catalyst/…             Catalyst segment: ditto (+ /elements)
    api/sync/[course]/…    Course-namespaced sync API (validates the manifest)
  shared/                  Code every course uses
    courses.ts             ← THE course manifest: register new fields here
    progress.tsx           ProgressProvider (per-course storage/sync namespace,
                           plus #sync= scan-to-link adoption)
    progressTypes.ts       Progress model + merge logic (client + server)
    SimCanvas.tsx          rAF canvas host for all labs
    SyncQr.tsx             SVG QR renderer for the sync link
    server/store.ts        Sync accounts + per-course progress storage
  spark/                   The complete Spark course (components + lib),
                           incl. its EN/DE content localization layer
  catalyst/                The complete Catalyst course (components + lib):
                           elements.ts (118 elements × EN hook + DE Eselsbrücke
                           + electron-shell config),
                           curriculum/de/* (all 25 lessons in German),
                           labStrings.ts (EN→DE canvas-label dictionary)
  helix/                   The complete Helix course (components + lib):
                           codons.ts (64 codons + 21 amino acids × EN hook +
                           DE Eselsbrücke), curriculum/de/* (all lessons
                           in German), labStrings.ts
  vector/                  The complete Vector course (components + lib):
                           si.ts (31 SI units, prefixes & constants × EN hook
                           + DE Eselsbrücke), curriculum/de/* (all 18 lessons
                           in German), labStrings.ts
  servo/                   The complete Servo course (components + lib):
                           parts.ts (30 robot parts × EN hook + DE
                           Eselsbrücke), curriculum/de/* (all 19 lessons
                           in German), labStrings.ts
  strata/                  The complete Strata course (components + lib):
                           cabinet.ts (38 rocks & minerals × EN hook + DE
                           Eselsbrücke), curriculum/de/* (all 22 lessons
                           in German), labStrings.ts
  orbit/                   The complete Orbit course (components + lib):
                           atlas.ts (44 sky objects × EN hook + DE
                           Eselsbrücke), curriculum/de/* (all 21 lessons
                           in German), labStrings.ts
  nimbus/                  The complete Nimbus course (components + lib):
                           clouds.ts (38 clouds & weather phenomena × EN
                           hook + DE Eselsbrücke), curriculum/de/* (all 21
                           lessons in German), labStrings.ts
  biome/                   The complete Biome course (components + lib):
                           fieldGuide.ts (39 interactions, patterns &
                           mechanisms × EN hook + DE Eselsbrücke),
                           curriculum/de/* (all 21 lessons in German),
                           labStrings.ts
  kernel/                  The complete Kernel course (components + lib):
                           toolbox.ts (45 structures, algorithms & ideas
                           × EN hook + DE Eselsbrücke), algo/* (the
                           implementations the step-through labs run),
                           curriculum/de/* (all 21 lessons in German),
                           labStrings.ts
  sigma/                   The complete Sigma course (components + lib):
                           formulas.ts (42 measures, rules, distributions
                           & inference ideas × EN hook + DE Eselsbrücke),
                           stats/* (the seeded simulations and distribution
                           functions the labs run), curriculum/de/* (all 21
                           lessons in German), labStrings.ts
  zenith/                  The complete Zenith course (components + lib):
                           stations.ts (24 stations of the floor plan
                           × EN hook + DE Eselsbrücke), sim/* (the sky and
                           drawing helpers the labs run), curriculum/de/*
                           (all 23 lessons in German), labStrings.ts,
                           SOURCES.md (what each exhibit statement rests on)
  kelvin/                  The complete Kelvin course (components + lib):
                           formulas.ts (40 quantities, laws, processes
                           & machines × EN hook + DE Eselsbrücke), thermo/*
                           (the particle gas, the ideal-gas cycles and the
                           property models the labs run), curriculum/de/*
                           (all 23 lessons in German), labStrings.ts
  carbon/                  The complete Carbon course (components + lib):
                           groups.ts (52 functional groups, reactions,
                           concepts & molecules × EN hook + DE Eselsbrücke),
                           chem/* (the molecule engine: graph and valence,
                           formula, canonical form, group detection, namer,
                           2-D layout, 3-D model, graph edits, the molecule
                           library and the table of measured properties),
                           curriculum/de/* (all 23 lessons in German),
                           labStrings.ts
  shared/searchIndex.generated.ts   Cross-course lesson index (titles and
                           reference entries) — GENERATED by
                           scripts/build-search-index.mjs on predev/prebuild
                           and committed; CI fails if it is stale
  shared/hashTarget.ts     Deep links into the reference pages (#<entry id>)
public/
  search-body.json         The text of every lesson, EN + DE, for /search —
                           written by the same script, fetched by the search
                           page on first use, NOT committed (.gitignore)
```

The same script checks the hand-typed totals against the curriculum and fails
the build when one is off: `lessonsTotal` / `unitsTotal` in
`src/shared/courses.ts`, and in this README the "(N lessons, M units" of the
course table, the `/search` total and the "all N lessons in German" notes
above.

Each course localizes content the same way: `curriculum/de/unitN.tsx` files
supply German overrides merged by `curriculum/localize.tsx` (anything missing
falls back to English with a notice banner), and `labStrings.ts` translates
canvas text through `tl()` in the drawing primitives.

Each course is self-contained (own curriculum registry, i18n dictionary,
canvas-drawing palette, lab components); the shared layer is only what is
genuinely identical. Course code never imports another course; the landing
page imports only the lightweight manifest — so each course's curriculum stays
in its own route-segment chunk.

## Adding a new field (physics, biology, math…)

1. **Build the course** under `src/<id>/` — copy the shape of `catalyst/`
   (the leaner of the two): `lib/curriculum/{types,registry,tiers,glossary}`,
   `lib/i18n.tsx` (use LANG_KEY `"science-lang"`), `components/` with
   `labs/labs-unitN.tsx` per unit.
2. **Mount it** under `src/app/<id>/`: a `layout.tsx` wrapping children in
   `<div className="theme-<id>">` + `LanguageProvider` +
   `<ProgressProvider course="<id>">` + course TopBar/footer, plus `page.tsx`,
   `lesson/[slug]/page.tsx`, `review/`, `certificate/`. Prefix all internal
   hrefs with `/<id>`.
3. **Theme it**: add `.theme-<id> { --accent; --accent-dim; --btn-fg; }` in
   `globals.css` (every accent in the stylesheet derives from those three).
4. **Register it**: append one entry in `src/shared/courses.ts`. Landing card,
   sync namespace (`/api/sync/<id>`) and progress storage all follow
   automatically.

## Provenance

Merged from the two standalone apps in this workspace
(`../electrical-engineering`, `../chemistry`). Course code was imported
byte-identical apart from mechanical rewrites (import namespaces, route
prefixes, shared-module redirects). Standalone sync codes are not migrated
(fresh `science.db`); browser-local progress carries over by key.

This repo is the source of truth. `../electrical-engineering` is still the
untouched Spark reference (`../chemistry` was a second, independent build,
already ported and since deleted). The whole repo — Spark included — lints
clean at full strength, with no warnings; the few clock/shuffle/hydration
sites that are impure on purpose carry individually documented
`eslint-disable` lines.

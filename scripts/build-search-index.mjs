/**
 * Generates src/shared/searchIndex.generated.ts — the cross-course lesson index.
 *
 * Why generated rather than imported: a curriculum registry references every
 * Theory component and every lab, so importing one to read its titles drags a
 * whole course's simulations into the search route's bundle. Two courses would
 * roughly double it. Scraping the titles at build time gives the search page a
 * few kB of plain strings instead.
 *
 * It also writes public/search-body.json: the readable text of every lesson
 * (English and German), which the search page fetches lazily so the route's
 * own JavaScript stays small. That file is build output and is not committed.
 *
 * Runs from `predev` and `prebuild`, so the index cannot silently go stale.
 * It fails loudly rather than emitting an empty index, because a search box
 * that quietly finds nothing is worse than a broken build.
 */

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(SRC, "shared", "searchIndex.generated.ts");
/** Lesson body text, fetched by /search on demand. Not committed, not bundled. */
const BODY_OUT = path.join(ROOT, "public", "search-body.json");

/** Courses to index — must match the ids in shared/courses.ts. */
const COURSES = readdirSync(SRC, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(path.join(SRC, d.name, "lib/curriculum/registry.ts")))
  .map((d) => d.name);

/** Strip JSX-ish noise from a scraped string literal. */
const clean = (s) =>
  s
    .replace(/\\"/g, '"')
    .replace(/\\n/g, " ")
    // a "\u00a0" escape is scraped as six characters; it stands for a (non-breaking) space
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\s+/g, " ")
    .trim();

/** Pull `key: "value"` allowing the value to sit on the following line. */
function field(block, key) {
  const m = block.match(new RegExp(`\\b${key}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return m ? clean(m[1]) : "";
}

function indexCourse(course) {
  const dir = path.join(SRC, course, "lib/curriculum");
  const unitFiles = readdirSync(dir).filter((f) => /^unit\d+\.tsx$/.test(f));
  // numeric order, so 10 does not sort before 2
  unitFiles.sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

  const rows = [];
  for (const file of unitFiles) {
    const src = readFileSync(path.join(dir, file), "utf8");
    const unitBlock = src.slice(0, src.indexOf("lessons:"));
    const unitNum = Number(field(unitBlock, "num") || (unitBlock.match(/num:\s*(\d+)/) ?? [])[1] || 0);
    const unitTitle = field(unitBlock, "title");

    // split on lesson boundaries: every lesson object starts with a slug
    const parts = src.split(/\n\s{4,6}slug:\s*"/).slice(1);
    parts.forEach((part, i) => {
      const slug = part.slice(0, part.indexOf('"'));
      const head = part.slice(0, 4000); // title/subtitle live near the top
      rows.push({
        course,
        slug,
        unitNum,
        unitTitle,
        lessonNo: `${unitNum}.${i + 1}`,
        title: field(head, "title"),
        subtitle: field(head, "subtitle"),
      });
    });
  }

  // German titles, if the course ships them
  const metaPath = path.join(dir, "de", "meta.ts");
  if (existsSync(metaPath)) {
    const meta = readFileSync(metaPath, "utf8");
    const lessonMeta = meta.slice(meta.indexOf("lessonMetaDe"));
    for (const row of rows) {
      const key = new RegExp(`\\n  "?${row.slug}"?:\\s*\\{([\\s\\S]*?)\\n  \\},`);
      const m = lessonMeta.match(key);
      if (m) {
        row.titleDe = field(m[1], "title");
        row.subtitleDe = field(m[1], "subtitle");
      }
    }
  }
  return rows;
}

const all = COURSES.flatMap(indexCourse);

/* The manifest's lessonsTotal / unitsTotal are typed by hand (the landing page
 * must not import a curriculum to count). Check them here so they cannot drift. */
{
  const manifest = readFileSync(path.join(SRC, "shared", "courses.ts"), "utf8");
  const wrong = [];
  for (const course of COURSES) {
    const at = manifest.indexOf(`id: "${course}"`);
    if (at < 0) {
      wrong.push(`${course}: has a curriculum but no entry in shared/courses.ts`);
      continue;
    }
    const next = manifest.indexOf("\n    id: ", at + 1);
    const entry = manifest.slice(at, next < 0 ? undefined : next);
    const rows = all.filter((r) => r.course === course);
    const counted = { lessonsTotal: rows.length, unitsTotal: new Set(rows.map((r) => r.unitNum)).size };
    for (const [key, n] of Object.entries(counted)) {
      const stated = Number((entry.match(new RegExp(`${key}:\\s*(\\d+)`)) ?? [])[1]);
      if (stated !== n) wrong.push(`${course}: ${key} is ${stated} in shared/courses.ts but the curriculum has ${n}`);
    }
  }
  if (wrong.length) {
    console.error("[search-index] course manifest is out of date:\n  " + wrong.join("\n  "));
    process.exit(1);
  }
}

const missingTitles = all.filter((r) => !r.title);
if (all.length === 0) {
  console.error("[search-index] scraped 0 lessons — the curriculum format has changed");
  process.exit(1);
}
if (missingTitles.length) {
  console.error(
    `[search-index] ${missingTitles.length} lesson(s) scraped without a title:`,
    missingTitles.map((r) => `${r.course}/${r.slug}`).join(", ")
  );
  process.exit(1);
}

/* ------------------------------------------------------------------------
 * Lesson bodies. The curriculum files are TSX, so they are read with the
 * TypeScript parser rather than regexes: a lesson's prose sits in JSX (theory,
 * lab and exercise intros) and in string literals (quiz, problems, checklist).
 * English lessons are the object literals carrying `slug` + `Theory`; German
 * ones are the entries of the `Record<slug, LessonContentDe>` each
 * de/unitN.tsx exports, so the slug maps a German body onto its lesson.
 * ---------------------------------------------------------------------- */

/** Lesson keys that hold no body text (titles are in the committed index). */
const NON_BODY_KEYS = new Set(["slug", "unitId", "title", "subtitle", "buildsOn", "seeAlso"]);
/** Lesson keys whose text is indexed. Anything else fails the build: a new
 *  section must be either indexed or listed above, never silently skipped. */
const BODY_KEYS = new Set(["Theory", "lab", "extraLab", "exercise", "extraExercise", "quiz", "problems", "checklist"]);

/** Elements whose text runs on with the surrounding words (no word break). */
const INLINE_TAGS = new Set(["strong", "em", "b", "i", "u", "sub", "sup", "code", "kbd", "a", "small", "mark", "abbr"]);
/** Elements that are not prose: drawings and code listings. */
const SKIP_TAGS = new Set(["svg", "pre", "style", "script"]);

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", bdquo: "„", sbquo: "‚", laquo: "«", raquo: "»",
  hellip: "…", mdash: "—", ndash: "–", times: "×", middot: "·", deg: "°", euro: "€", rarr: "→", larr: "←",
  shy: "",
};
function decodeEntities(s, where) {
  return s.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g, (whole, name) => {
    if (name[0] === "#") {
      const code = name[1] === "x" ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return String.fromCodePoint(code);
    }
    if (!(name in ENTITIES)) {
      console.error(`[search-index] ${where}: unknown HTML entity ${whole} — add it to ENTITIES in scripts/build-search-index.mjs`);
      process.exit(1);
    }
    return ENTITIES[name];
  });
}

/** JSX's own whitespace rule: lines are trimmed and joined with one space. */
function jsxText(raw) {
  if (!raw.includes("\n")) return raw;
  const lines = raw.split("\n");
  return lines
    .map((line, i) => {
      let l = line.replace(/\t/g, " ");
      if (i > 0) l = l.replace(/^ +/, "");
      if (i < lines.length - 1) l = l.replace(/ +$/, "");
      return l;
    })
    .filter((l) => l.length > 0)
    .join(" ");
}

const propName = (p) => (p.name ? p.name.getText().replace(/^["']|["']$/g, "") : "");
const propsOf = (obj) => obj.properties.filter(ts.isPropertyAssignment);
const prop = (obj, name) => propsOf(obj).find((p) => propName(p) === name)?.initializer;

/** A string-valued expression: literals, templates and "a" + "b" chains. */
function stringOf(node, where) {
  if (!node) return "";
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isParenthesizedExpression(node)) return stringOf(node.expression, where);
  if (ts.isTemplateExpression(node)) {
    return node.head.text + node.templateSpans.map((span) => " " + span.literal.text).join("");
  }
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    return stringOf(node.left, where) + stringOf(node.right, where);
  }
  if (ts.isJsxElement(node) || ts.isJsxFragment(node) || ts.isJsxSelfClosingElement(node)) return proseOf(node, where);
  console.error(`[search-index] ${where}: expected a string, found \`${node.getText().slice(0, 60)}\``);
  process.exit(1);
}

/** The readable text of a JSX tree: tags, attributes, expressions, drawings and code listings dropped. */
function proseOf(root, where) {
  const out = [];
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      out.push(jsxText(node.text));
    } else if (ts.isJsxExpression(node)) {
      const e = node.expression;
      if (!e) return;
      if (ts.isStringLiteralLike(e)) out.push(e.text);
      else visitExpression(e);
    } else if (ts.isJsxElement(node)) {
      const tag = node.openingElement.tagName.getText();
      // components (<SymbolLegend/>, <SequenceExercise …/>) render elsewhere-defined UI, not this lesson's prose
      if (/^[A-Z]/.test(tag) || SKIP_TAGS.has(tag)) return;
      const inline = INLINE_TAGS.has(tag);
      if (!inline) out.push(" ");
      node.children.forEach(visit);
      if (!inline) out.push(" ");
    } else if (ts.isJsxFragment(node)) {
      node.children.forEach(visit);
    } else if (ts.isJsxSelfClosingElement(node)) {
      out.push(" "); // <br />, <hr />, a component: at most a word break
    }
  };
  /** Inside `{…}` only nested JSX counts (a `.map()` of list items, a conditional block); the code around it does not. */
  const visitExpression = (node) => {
    if (ts.isJsxElement(node) || ts.isJsxFragment(node) || ts.isJsxSelfClosingElement(node)) visit(node);
    else ts.forEachChild(node, visitExpression);
  };
  let node = root;
  while (ts.isArrowFunction(node) || ts.isParenthesizedExpression(node)) node = ts.isArrowFunction(node) ? node.body : node.expression;
  if (ts.isStringLiteralLike(node)) return node.text;
  if (!(ts.isJsxElement(node) || ts.isJsxFragment(node) || ts.isJsxSelfClosingElement(node))) {
    console.error(`[search-index] ${where}: expected JSX, found \`${node.getText().slice(0, 60)}\` — the curriculum format has changed`);
    process.exit(1);
  }
  visit(node);
  return out.join("");
}

function objectsIn(node, where) {
  if (!node) return [];
  if (!ts.isArrayLiteralExpression(node)) {
    console.error(`[search-index] ${where}: expected an array literal — the curriculum format has changed`);
    process.exit(1);
  }
  return node.elements.filter(ts.isObjectLiteralExpression);
}

/** The body text of one lesson object (English) or one German override entry. */
function bodyOf(obj, where) {
  const parts = [];
  for (const p of propsOf(obj)) {
    const key = propName(p);
    const at = `${where}.${key}`;
    const v = p.initializer;
    if (NON_BODY_KEYS.has(key)) continue;
    if (!BODY_KEYS.has(key)) {
      console.error(`[search-index] ${at}: unknown lesson section — index it or list it in NON_BODY_KEYS`);
      process.exit(1);
    }
    if (key === "Theory") {
      parts.push(proseOf(v, at));
    } else if (key === "quiz") {
      // the question, the right answer and the explanation; wrong choices would only produce misleading hits
      for (const q of objectsIn(v, at)) {
        parts.push(stringOf(prop(q, "q"), at));
        const choices = prop(q, "choices");
        const answer = prop(q, "answer");
        if (choices && ts.isArrayLiteralExpression(choices) && answer && ts.isNumericLiteral(answer)) {
          parts.push(stringOf(choices.elements[Number(answer.text)], at));
        }
        parts.push(stringOf(prop(q, "explain"), at));
      }
    } else if (key === "problems") {
      for (const q of objectsIn(v, at)) for (const k of ["prompt", "hint", "explain"]) parts.push(stringOf(prop(q, k), at));
    } else if (key === "checklist") {
      for (const c of objectsIn(v, at)) parts.push(stringOf(prop(c, "text"), at));
    } else if (ts.isObjectLiteralExpression(v)) {
      // lab / extraLab / exercise / extraExercise: a title and an intro; the Component is code
      parts.push(stringOf(prop(v, "title"), at));
      const intro = prop(v, "intro");
      if (intro) parts.push(proseOf(intro, at));
    } else {
      console.error(`[search-index] ${at}: expected an object literal — the curriculum format has changed`);
      process.exit(1);
    }
  }
  return decodeEntities(parts.join(" "), where)
    .replace(/[   ]/g, " ")
    .replace(/­/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const parseTsx = (file) => ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

/** Shortest English body that is still plausibly a whole lesson (the shortest real ones are around 2,400 characters). */
const MIN_EN_BODY = 1500;
/** A German body shorter than this share of its English original has lost a section. */
const MIN_DE_RATIO = 0.6;

/** "<course>/<slug>" → [English body, German body or ""]. */
const bodies = {};
{
  const problems = [];
  for (const course of COURSES) {
    const dir = path.join(SRC, course, "lib/curriculum");
    const slugs = new Set(all.filter((r) => r.course === course).map((r) => r.slug));
    const unitFiles = (d) => (existsSync(d) ? readdirSync(d).filter((f) => /^unit\d+\.tsx$/.test(f)) : []);

    const en = new Map();
    for (const file of unitFiles(dir)) {
      const visit = (node) => {
        if (ts.isObjectLiteralExpression(node)) {
          const slug = prop(node, "slug");
          if (slug && ts.isStringLiteral(slug) && prop(node, "Theory")) {
            en.set(slug.text, bodyOf(node, `${course}/${file} ${slug.text}`));
            return;
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(parseTsx(path.join(dir, file)));
    }

    // German: the top-level `Record<slug, …>` objects of de/unitN.tsx. An entry
    // counts as a body when it has a body section (the title-only records that
    // some courses keep in the same file do not).
    const de = new Map();
    for (const file of unitFiles(path.join(dir, "de"))) {
      const before = de.size;
      for (const st of parseTsx(path.join(dir, "de", file)).statements) {
        if (!ts.isVariableStatement(st)) continue;
        for (const decl of st.declarationList.declarations) {
          if (!decl.initializer || !ts.isObjectLiteralExpression(decl.initializer)) continue;
          for (const p of propsOf(decl.initializer)) {
            if (!ts.isObjectLiteralExpression(p.initializer)) continue;
            if (!propsOf(p.initializer).some((x) => BODY_KEYS.has(propName(x)))) continue;
            const slug = propName(p);
            if (!slugs.has(slug)) {
              problems.push(`${course}/de/${file}: German body for "${slug}", which is not a lesson of this course`);
              continue;
            }
            de.set(slug, bodyOf(p.initializer, `${course}/de/${file} ${slug}`));
          }
        }
      }
      if (de.size === before) problems.push(`${course}/de/${file}: scraped 0 German lesson bodies — its format has changed`);
    }

    for (const slug of slugs) {
      const id = `${course}/${slug}`;
      const enBody = en.get(slug) ?? "";
      if (!enBody) problems.push(`${id}: English body is empty`);
      else if (enBody.length < MIN_EN_BODY) problems.push(`${id}: English body is implausibly short (${enBody.length} characters)`);
      const deBody = de.get(slug) ?? "";
      if (de.has(slug)) {
        if (!deBody) problems.push(`${id}: German body is empty`);
        else if (deBody.length < enBody.length * MIN_DE_RATIO) {
          problems.push(`${id}: German body is implausibly short (${deBody.length} characters against ${enBody.length} in English)`);
        }
      }
      bodies[id] = [enBody, deBody];
    }
    for (const slug of en.keys()) if (!slugs.has(slug)) problems.push(`${course}/${slug}: body scraped for a lesson the title index does not know`);
  }
  if (problems.length) {
    console.error("[search-index] lesson bodies could not be scraped:\n  " + problems.join("\n  "));
    process.exit(1);
  }
}
const germanBodies = (course) => all.filter((r) => r.course === course && bodies[`${r.course}/${r.slug}`][1]).length;

/* ------------------------------------------------------------------------
 * The README's totals are typed by hand as well. Check every number that can
 * be tied to a course: the "(N lessons, M units" of the course table, the
 * "covers all N lessons" of the /search sentence, and the "all N lessons in
 * German" notes of the layout section.
 * ---------------------------------------------------------------------- */
/* The Docker build leaves README.md out (.dockerignore), so the check runs
 * only where the file exists: locally and in CI. */
if (!existsSync(path.join(ROOT, "README.md"))) {
  console.log("[search-index] README.md not present (Docker build) — totals check skipped");
} else {
  const readme = readFileSync(path.join(ROOT, "README.md"), "utf8");
  const wrong = [];
  let checked = 0;
  const count = (course) => {
    const rows = all.filter((r) => r.course === course);
    return { lessons: rows.length, units: new Set(rows.map((r) => r.unitNum)).size };
  };

  // course table: the row whose route cell is `/<course>`
  for (const course of COURSES) {
    const row = readme.split("\n").find((l) => l.startsWith("|") && l.includes(`| \`/${course}\` |`));
    const m = row?.match(/\((\d+) lessons, (\d+) units/);
    if (!m) {
      wrong.push(`${course}: no course-table row with "(N lessons, M units" for /${course}`);
      continue;
    }
    const { lessons, units } = count(course);
    checked += 2;
    if (Number(m[1]) !== lessons) wrong.push(`${course}: the course table says ${m[1]} lessons but the curriculum has ${lessons}`);
    if (Number(m[2]) !== units) wrong.push(`${course}: the course table says ${m[2]} units but the curriculum has ${units}`);
  }

  // the /search sentence: a total across every course
  for (const m of readme.matchAll(/covers\s+all\s+(\d+)\s+lessons/g)) {
    checked++;
    if (Number(m[1]) !== all.length) wrong.push(`"covers all ${m[1]} lessons" but the curricula have ${all.length} in total`);
  }

  // layout section: an entry starts at a two-space-indented `<course>/` line and
  // runs to the next two-space-indented line, so a number inside it belongs to that course
  const lines = readme.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const course = (lines[i].match(/^ {2}([a-z0-9-]+)\/\s/) ?? [])[1];
    if (!course || !COURSES.includes(course)) continue;
    let end = i + 1;
    while (end < lines.length && !/^ {0,2}\S/.test(lines[end])) end++;
    const entry = lines.slice(i, end).join(" ").replace(/\s+/g, " ");
    for (const m of entry.matchAll(/all (\d+) lessons in German/g)) {
      const { lessons } = count(course);
      checked++;
      if (Number(m[1]) !== lessons) wrong.push(`${course}: the layout section says "all ${m[1]} lessons in German" but the curriculum has ${lessons}`);
      else if (germanBodies(course) !== lessons) {
        wrong.push(`${course}: the layout section says "all ${m[1]} lessons in German" but only ${germanBodies(course)} have a German body`);
      }
    }
  }

  if (wrong.length) {
    console.error("[search-index] README.md is out of date:\n  " + wrong.join("\n  "));
    process.exit(1);
  }
  console.log(`[search-index] README.md: ${checked} hand-typed totals agree with the curriculum`);
}

/* Reference pages: each course's table of things worth looking up (elements,
 * clouds, rocks…). The entry names are indexed, with the id the page uses as
 * the entry's anchor, so a hit links to /<course>/<route>#<id>. `idKey` is the
 * entry field that id is built from (lower-cased). */
const REFERENCES = {
  catalyst: { file: "elements.ts", route: "elements", page: "Elements", pageDe: "Elemente", idKey: "symbol" },
  helix: { file: "codons.ts", route: "codons", page: "Genetic code", pageDe: "Genetischer Code", idKey: "code3" },
  vector: { file: "si.ts", route: "units", page: "Units & constants", pageDe: "Einheiten & Konstanten", idKey: "id" },
  servo: { file: "parts.ts", route: "parts", page: "Parts bench", pageDe: "Teile-Werkbank", idKey: "id" },
  strata: { file: "cabinet.ts", route: "cabinet", page: "Cabinet", pageDe: "Sammlung", idKey: "id" },
  orbit: { file: "atlas.ts", route: "atlas", page: "Sky atlas", pageDe: "Himmelsatlas", idKey: "id" },
  nimbus: { file: "clouds.ts", route: "clouds", page: "Cloud atlas", pageDe: "Wolkenatlas", idKey: "id" },
  biome: { file: "fieldGuide.ts", route: "field-guide", page: "Field guide", pageDe: "Feldführer", idKey: "id" },
  kernel: { file: "toolbox.ts", route: "toolbox", page: "Toolbox", pageDe: "Werkzeugkasten", idKey: "id" },
  sigma: { file: "formulas.ts", route: "formulas", page: "Formula sheet", pageDe: "Formelsammlung", idKey: "id" },
  kelvin: { file: "formulas.ts", route: "formulas", page: "Engine Room", pageDe: "Maschinenraum", idKey: "id" },
  carbon: { file: "groups.ts", route: "groups", page: "Group Table", pageDe: "Gruppentafel", idKey: "id" },
  zenith: { file: "stations.ts", route: "floorplan", page: "Floor plan", pageDe: "Grundriss", idKey: "id" },
  saga: { file: "devices.ts", route: "devices", page: "Story Toolbox", pageDe: "Erzähl-Werkzeugkasten", idKey: "id" },
};

const refs = [];
for (const course of COURSES) {
  const ref = REFERENCES[course];
  if (!ref) continue;
  const file = path.join(SRC, course, "lib", ref.file);
  if (!existsSync(file) || !existsSync(path.join(SRC, "app", course, ref.route, "page.tsx"))) {
    console.error(`[search-index] ${course}: reference file or page missing (${ref.file}, /${course}/${ref.route})`);
    process.exit(1);
  }
  const before = refs.length;
  const ids = new Set();
  const visit = (node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const name = prop(node, "name");
      const nameDe = prop(node, "nameDe");
      if (name && nameDe && ts.isStringLiteralLike(name) && ts.isStringLiteralLike(nameDe)) {
        const idNode = prop(node, ref.idKey);
        const raw = idNode && ts.isStringLiteralLike(idNode) ? idNode.text : "";
        // symbols and codes ("Na", "Trp") are lower-cased, as the pages do; an `id` must be lower-case already
        const id = ref.idKey === "id" ? raw : raw.toLowerCase();
        // the id becomes a URL fragment and a DOM id, so keep it to what needs no escaping in either
        if (!/^[a-z0-9][a-z0-9-]*$/.test(id) || ids.has(id)) {
          console.error(`[search-index] ${course}: ${ref.file} entry "${name.text}" has a missing, duplicate or unusable \`${ref.idKey}\` ("${id}")`);
          process.exit(1);
        }
        ids.add(id);
        refs.push({ course, route: ref.route, page: ref.page, pageDe: ref.pageDe, id, name: clean(name.text), nameDe: clean(nameDe.text) });
        return;
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(parseTsx(file));
  if (refs.length === before) {
    console.error(`[search-index] ${course}: scraped 0 reference entries from ${ref.file} — its format has changed`);
    process.exit(1);
  }
}

const body = `/* GENERATED by scripts/build-search-index.mjs — do not edit by hand.
 * Regenerated automatically on \`npm run dev\` and \`npm run build\`. */

export interface SearchRow {
  course: string;
  slug: string;
  lessonNo: string;
  unitNum: number;
  unitTitle: string;
  title: string;
  subtitle: string;
  titleDe?: string;
  subtitleDe?: string;
}

export const SEARCH_INDEX: SearchRow[] = ${JSON.stringify(all, null, 2)};

/** One entry of a course's reference page (an element, a cloud, a rock…). */
export interface ReferenceRow {
  course: string;
  /** The reference page is /<course>/<route>; the entry is its #<id>. */
  route: string;
  page: string;
  pageDe: string;
  /** Stable per page: the entry's anchor on the reference page. */
  id: string;
  name: string;
  nameDe: string;
}

export const REFERENCE_INDEX: ReferenceRow[] = ${JSON.stringify(refs)};

/** Where the lesson bodies live: "<course>/<slug>" → [English, German or ""].
 *  Fetched by the search page on demand — see public/search-body.json. */
export const SEARCH_BODY_URL = "/search-body.json";
export type SearchBodies = Record<string, [string, string]>;
`;

/* Lesson order per course, for the landing page's "continue" links: small
 * enough to ship with the landing page, unlike the search index. */
const ORDER_OUT = path.join(SRC, "shared", "lessonOrder.generated.ts");
const order = {};
for (const row of all) (order[row.course] ??= []).push(row.slug);
writeFileSync(
  ORDER_OUT,
  `/* GENERATED by scripts/build-search-index.mjs — do not edit by hand. */

/** Lesson slugs of each course in curriculum order. */
export const LESSON_ORDER: Record<string, string[]> = ${JSON.stringify(order)};
`,
);

writeFileSync(OUT, body);
mkdirSync(path.dirname(BODY_OUT), { recursive: true });
const bodyJson = JSON.stringify(bodies);
writeFileSync(BODY_OUT, bodyJson);
const withGerman = Object.values(bodies).filter((b) => b[1]).length;
console.log(
  `[search-index] ${all.length} lessons and ${refs.length} reference entries across ${COURSES.length} course(s): ${COURSES.join(", ")}`
);
console.log(
  `[search-index] lesson bodies: ${all.length} English, ${withGerman} German, ${Math.round(Buffer.byteLength(bodyJson) / 1024)} kB → public/search-body.json`
);
if (withGerman < all.length) {
  const missing = all.filter((r) => !bodies[`${r.course}/${r.slug}`][1]).map((r) => `${r.course}/${r.slug}`);
  console.warn(`[search-index] no German body (the lesson falls back to English): ${missing.join(", ")}`);
}

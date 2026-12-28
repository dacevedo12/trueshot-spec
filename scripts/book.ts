// One book per season, put together from the specification as an mdBook.
//
//   bun scripts/book.ts          write dist/books/<season>/
//   bun scripts/book.ts --check  only check the chapters' passages and marks
//   bun scripts/book.ts --fix    write each passage's heading from its builds
//
// A book takes the chapters in the order spec/README.md reads them, a page
// each, keeping each passage that holds for some of the season's ranges,
// headed with those ranges, and leaving out the rest (see scripts/passages.ts).
// At each system's `<!-- messages -->` line it lists the system's messages,
// whose layouts follow the chapter on a page of their own, and at the `<!-- channels -->` and
// `<!-- families -->` lines the channels and family headers. It ends with the
// appendices. scripts/parts.ts writes these parts first, under
// dist/parts/<season>/, and scripts/pages.ts builds the books.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { chapters, holdsFor, passagesOf } from "./passages.ts";
import { compare, covers, ranges as coveredRanges } from "./schema.ts";
import type { Ranged } from "./schema.ts";
import { seasonOf, seasons } from "./seasons.ts";
import {
  OWN_PAGE,
  anchorOf,
  messages,
  messagesPage,
  ownPage,
  spanName,
} from "./tables.ts";

type Range = Ranged;

const ROOT = join(import.meta.dir, "..");
const REPOSITORY = "https://github.com/dacevedo12/trueshot-spec/blob/main";
const check = process.argv.includes("--check");
const fix = process.argv.includes("--fix");
const read = (path: string): string => readFileSync(join(ROOT, path), "utf8");

const ranges: Range[] = coveredRanges();
const MESSAGES = /^<!-- messages -->$/m;
const systems = (
  JSON.parse(read("schema/meta/message.json")) as {
    properties: { system: { enum: string[] } };
  }
).properties.system.enum;

const problems: string[] = [];

// Every passage holds for some range, and its heading names the ranges its
// builds cover; --fix writes the headings that say otherwise.
for (const chapter of chapters) {
  const passages = passagesOf(chapter, problems);
  let text = read(`spec/${chapter}.md`);
  for (const p of passages) {
    const held = ranges.filter((r) => holdsFor(p, r));
    const idle = p.spans.filter(
      (s) => !held.some((r) => holdsFor({ ...p, spans: [s] }, r)),
    );
    if (idle.length > 0) {
      for (const s of idle)
        problems.push(
          `spec/${chapter}.md:${p.line}: no range lies wholly within ${s.from} up to ${s.until}`,
        );
      continue;
    }
    const label = spanName(held, ranges);
    if (label === p.label) continue;
    if (fix)
      text = text.replace(
        p.whole,
        p.whole.replace(`> **In ${p.label}**`, `> **In ${label}**`),
      );
    else
      problems.push(
        `spec/${chapter}.md:${p.line}: the passage is headed "In ${p.label}", and its builds are ${label} (bun scripts/book.ts --fix)`,
      );
  }
  if (fix) writeFileSync(join(ROOT, `spec/${chapter}.md`), text);
}
// Every system has a chapter in the reading order, with a place for its
// messages, and every range has a season.
for (const s of systems) {
  if (!chapters.includes(s)) {
    problems.push(
      `spec/${s}.md: every system has a chapter in the reading order`,
    );
    continue;
  }
  if (!MESSAGES.test(read(`spec/${s}.md`)))
    problems.push(`spec/${s}.md: no <!-- messages --> line`);
}
for (const r of ranges) {
  try {
    seasonOf(r);
  } catch (e) {
    problems.push((e as Error).message);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
if (check || fix) {
  console.log(
    `Every passage names the ranges it holds for, across ${chapters.length} chapters and ${ranges.length} ranges.`,
  );
  process.exit(0);
}

// A link between chapters becomes a link to the chapter's page, and a link
// to a definition or a vector becomes one to the repository.
function relink(text: string, base: string): string {
  return text.replace(/\]\(([^)\s]+)\)/g, (whole, target: string) => {
    if (/^[a-z]+:/.test(target) || target.startsWith("#")) return whole;
    const [path = "", fragment] = target.split("#");
    const resolved = join(base, path).replace(/\\/g, "/");
    const chapter = /^spec\/([a-z-]+)\.md$/.exec(resolved)?.[1];
    // A page the books alone have, as a system's messages, is no file of the
    // repository.
    if (
      chapter !== undefined &&
      (chapters.includes(chapter) || !existsSync(join(ROOT, resolved)))
    )
      return `](${chapter}.md${fragment === undefined ? "" : `#${fragment}`})`;
    return `](${REPOSITORY}/${resolved}${fragment === undefined ? "" : `#${fragment}`})`;
  });
}

const part = (season: string, name: string): string => {
  const path = `dist/parts/${season}/${name}.md`;
  if (!existsSync(join(ROOT, path))) {
    console.error(`${path} is missing: run bun scripts/parts.ts first`);
    process.exit(1);
  }
  return read(path);
};

// The ranges a part holds for, as the site's build picker reads them: spans
// of ranges that follow one another, from:until, separated by semicolons.
function tagOf(here: readonly Ranged[]): string {
  const spans: { from: string; until: string }[] = [];
  for (const r of here) {
    const last = spans[spans.length - 1];
    if (last !== undefined && last.until === r.from)
      last.until = r.until ?? "";
    else spans.push({ from: r.from, until: r.until ?? "" });
  }
  return spans.map((x) => `${x.from}:${x.until}`).join(";");
}

// Whether a chapter says anything of its own at a range: text that holds
// there past its title, its headings and its purpose lines, or, for a system,
// a message the range has. A purpose line is the paragraph under the title or
// under a heading that names a topic rather than saying anything of it: one
// sentence opening with How, What, Which, Where, Whether or The, with no
// comma, colon or semicolon in it.
const PURPOSE = /^(?:How|What|Which|Where|Whether|The) [^,;:]*\.$/s;
function saysAt(chapter: string, r: Range): boolean {
  if (
    systems.includes(chapter) &&
    messages.some(
      (m) =>
        m.system === chapter && m.revisions.some((x) => covers(x, r.from)),
    )
  )
    return true;
  let text = read(`spec/${chapter}.md`);
  for (const p of passagesOf(chapter))
    text = text.replace(p.whole, holdsFor(p, r) ? `\n${p.body}\n` : "");
  const paragraphs = text
    .replace(/^# .+$/m, "")
    .replace(/^<!--[\s\S]*?-->$/gm, "")
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter((x) => x !== "");
  let underHeading = true;
  for (const x of paragraphs) {
    if (/^#{2,6} /.test(x)) {
      underHeading = true;
      continue;
    }
    const purpose = underHeading && PURPOSE.test(x);
    underHeading = false;
    if (!purpose) return true;
  }
  return false;
}

// What a book shows at a range where nothing in a chapter holds, as it says
// of messages another range of the book has and this one does not.
const ABSENT =
  "Other ranges of this book have this chapter, and this one does not: nothing in it holds here.";

// A chapter as a season reads it: each passage that holds for some of its
// ranges, headed with those, and none of the others, with what the
// definitions give set at its marks: a system's messages, the channels and
// the family headers.
function chapterFor(
  chapter: string,
  season: string,
  own: readonly Range[],
): string {
  let text = read(`spec/${chapter}.md`);
  for (const p of passagesOf(chapter)) {
    const here = own.filter((r) => holdsFor(p, r));
    // A passage that holds for every range of the book reads as the rest of
    // the chapter does there.
    text = text.replace(
      p.whole,
      here.length === 0
        ? ""
        : here.length === own.length
          ? `${p.body}\n`
          : [
              `<div class="build" data-ranges="${tagOf(here)}">`,
              "",
              [`**In ${spanName(here, ranges)}**`, "", p.body]
                .join("\n")
                .split("\n")
                .map((l) => (l === "" ? ">" : `> ${l}`))
                .join("\n"),
              "",
              "</div>",
            ].join("\n"),
    );
  }
  // A message the text's ranges have is named by a link to its section; one
  // they lack is named in code alone. Outside a passage, the text's ranges are
  // the whole book's.
  const held = new Set(
    messages
      .filter((m) =>
        m.revisions.some((r) => own.some((x) => covers(r, x.from))),
      )
      .map((m) => m.message),
  );
  // Within a passage, only a message the passage's ranges have is linked: one
  // it names where the message does not exist leads nowhere at those ranges.
  const heldAt = (tag: string): Set<string> => {
    const at = own.filter((r) =>
      tag.split(";").some((span) => {
        const [from = "", until = ""] = span.split(":");
        return (
          compare(r.from, from) >= 0 &&
          (until === "" || compare(r.from, until) < 0)
        );
      }),
    );
    return new Set(
      messages
        .filter((m) =>
          m.revisions.some((x) => at.some((r) => covers(x, r.from))),
        )
        .map((m) => m.message),
    );
  };
  const link = (piece: string, names: Set<string>): string =>
    piece.replace(
      /(?<![[`\w])`([A-Z][A-Za-z0-9]+)`(?![\]`(])/g,
      (whole, name: string) =>
        names.has(name) ? `[\`${name}\`](#${anchorOf(name)})` : whole,
    );
  text = text
    .split(/(^```[\s\S]*?^```$)/m)
    .map((piece) =>
      piece.startsWith("```")
        ? piece
        : piece
            .split(/(<div class="build" data-ranges="[^"]*">[\s\S]*?<\/div>)/)
            .map((part) => {
              const tag = /^<div class="build" data-ranges="([^"]*)">/.exec(
                part,
              )?.[1];
              return link(part, tag === undefined ? held : heldAt(tag));
            })
            .join(""),
    )
    .join("");
  // Where nothing in the chapter holds, the page says so for those ranges
  // rather than showing an empty chapter.
  const none = own.filter((r) => !saysAt(chapter, r));
  if (none.length > 0)
    text = text.replace(/^(# .+\n)/m, (title: string) =>
      [
        title,
        `<div class="build" data-ranges="${tagOf(none)}">`,
        "",
        `> **In ${spanName(none, ranges)}**`,
        ">",
        `> ${ABSENT}`,
        "",
        "</div>",
        "",
      ].join("\n"),
    );
  // The messages' heading holds where the system has a message.
  const withMessages = own.filter((r) =>
    messages.some(
      (m) =>
        m.system === chapter && m.revisions.some((x) => covers(x, r.from)),
    ),
  );
  const marks: [RegExp, string, string][] = [
    [MESSAGES, "Messages", `lists/${chapter}`],
    [/^<!-- protocol -->$/m, "Packet headers and constants", "protocol"],
    [/^<!-- channels -->$/m, "Channels", "channels"],
    [/^<!-- families -->$/m, "Family headers", "families"],
  ];
  for (const [mark, title, name] of marks)
    text = text.replace(mark, () => {
      const body = part(season, name).trim();
      if (body === "") return "";
      const section = `## ${title}\n\n${body}`;
      // A system's list holds only where the system has a message.
      return mark !== MESSAGES || withMessages.length === own.length
        ? section
        : [
            `<div class="build" data-ranges="${tagOf(withMessages)}">`,
            "",
            section,
            "",
            "</div>",
          ].join("\n");
    });
  // A cell that is a run of bits, as "11 to 12", stays on one line.
  text = text.replace(/(?<=\| )(\d+) to (\d+)(?= +\|)/g, "$1\u00a0to\u00a0$2");
  return relink(text.replace(/\n{3,}/g, "\n\n"), "spec");
}

// What every book says before its chapters: the opening of spec/README.md,
// which is the specification's own introduction.
const introduction = relink(
  (read("spec/README.md").split("## Reading order")[0] ?? "")
    .replace(/^# .+\n/, "")
    .trim(),
  "spec",
);

// Links within a book name the page an anchor is on, since each chapter and
// appendix is a page of its own.
function anchored(pages: Map<string, string>): Map<string, string> {
  const home = new Map<string, string>();
  for (const [page, text] of pages)
    for (const m of text.matchAll(/\{#([a-z0-9-]+)\}|<a id="([a-z0-9-]+)">/g))
      home.set(m[1] ?? m[2] ?? "", page);
  const out = new Map<string, string>();
  for (const [page, text] of pages)
    out.set(
      page,
      text.replace(/\]\(#([a-z0-9-]+)\)/g, (whole, id: string) => {
        const at = home.get(id);
        return at === undefined || at === page ? whole : `](${at}#${id})`;
      }),
    );
  return out;
}

rmSync(join(ROOT, "dist", "books"), { recursive: true, force: true });
for (const season of seasons) {
  const own = ranges.filter((r) => seasonOf(r) === season);
  if (own.length === 0) continue;
  const pages = new Map<string, string>();
  pages.set(
    "about.md",
    [
      "# About this book",
      "",
      introduction,
      "",
      part(season.folder, "about"),
    ].join("\n"),
  );
  // A chapter stays out of a book where nothing in it holds for any of the
  // book's ranges: neither its text nor, for a system, its messages.
  const shown = chapters.filter((c) => own.some((r) => saysAt(c, r)));
  // The pages of a system's messages follow its chapter, and a message with a
  // page to itself follows those.
  const under = new Map<string, string[]>();
  for (const c of shown) {
    pages.set(`${c}.md`, chapterFor(c, season.folder, own));
    if (!systems.includes(c)) continue;
    const held = [
      messagesPage(c),
      ...messages
        .filter((m) => m.system === c && OWN_PAGE.includes(m.message))
        .map((m) => ownPage(m.message)),
    ].filter((x) =>
      existsSync(
        join(ROOT, "dist", "parts", season.folder, "messages", `${x}.md`),
      ),
    );
    for (const x of held)
      pages.set(`${x}.md`, part(season.folder, `messages/${x}`));
    under.set(c, held);
  }
  pages.set("structs.md", part(season.folder, "structs"));
  // A book with no message that has selectors has no recipes.
  const recipes = part(season.folder, "recipes");
  if (recipes.trim() !== "") pages.set("recipes.md", recipes);
  pages.set("patches.md", part(season.folder, "patches"));
  pages.set("message-index.md", part(season.folder, "index"));
  const title = (page: string): string =>
    /^# (.+?)(?: \{#.*\})?$/m.exec(pages.get(page) ?? "")?.[1] ?? page;
  // Beneath its chapter, a system's messages are named without it.
  const beneath = (c: string, x: string): string =>
    x === messagesPage(c) ? "Message layouts" : title(`${x}.md`);
  const summary = [
    "# Summary",
    "",
    `[${title("about.md")}](about.md)`,
    "",
    ...shown.flatMap((c) => [
      `1. [${title(`${c}.md`)}](${c}.md)`,
      ...(under.get(c) ?? []).map((x) => `   1. [${beneath(c, x)}](${x}.md)`),
    ]),
    "",
    "# Appendices",
    "",
    ...["structs.md", "recipes.md", "patches.md", "message-index.md"]
      .filter((p) => pages.has(p))
      .map((p) => `- [${title(p)}](${p})`),
  ].join("\n");
  const dir = join(ROOT, "dist", "books", season.folder);
  mkdirSync(join(dir, "src"), { recursive: true });
  // A see-reference to a chapter the book leaves out is dropped, and any
  // other link to one keeps only its words.
  const left = chapters.filter((c) => !shown.includes(c));
  for (const [page, text] of pages)
    pages.set(
      page,
      text
        .replace(
          /\s*\(see \[[^\]]+\]\(([a-z-]+)\.md(?:#[^)]*)?\)\)/g,
          (whole, c: string) => (left.includes(c) ? "" : whole),
        )
        .replace(
          /\[([^\]]+)\]\(([a-z-]+)\.md(?:#[^)]*)?\)/g,
          (whole, words: string, c: string) =>
            left.includes(c) ? words : whole,
        ),
    );
  for (const [page, text] of anchored(pages))
    writeFileSync(join(dir, "src", page), `${text.trim()}\n`);
  writeFileSync(join(dir, "src", "SUMMARY.md"), `${summary}\n`);
  writeFileSync(
    join(dir, "book.toml"),
    [
      "[book]",
      `title = "Trueshot ${season.name}"`,
      'language = "en"',
      "",
      "[output.html]",
      `git-repository-url = "${REPOSITORY.replace(/\/blob\/main$/, "")}"`,
      'default-theme = "light"',
      'preferred-dark-theme = "navy"',
      // Where GitHub Pages serves the book, which its not-found page links from.
      `site-url = "/${REPOSITORY.split("/")[4]}/${season.folder}/"`,
      'additional-js = ["home.js", "build.js"]',
      'additional-css = ["home.css"]',
      "",
    ].join("\n"),
  );
  // The book's title in the bar leads back to the home page that lists every
  // season, which sits one level above each book.
  writeFileSync(
    join(dir, "home.js"),
    [
      "document.addEventListener('DOMContentLoaded', () => {",
      "  const title = document.querySelector('.menu-title');",
      "  if (title === null) return;",
      "  const home = document.createElement('a');",
      "  home.href = (typeof path_to_root === 'string' ? path_to_root : '') + '../';",
      "  home.title = 'Every season';",
      "  home.className = 'home';",
      "  home.textContent = title.textContent;",
      "  title.textContent = '';",
      "  title.appendChild(home);",
      "});",
      "",
    ].join("\n"),
  );
  writeFileSync(
    join(dir, "home.css"),
    [
      ".menu-title a.home { color: inherit; text-decoration: none; }",
      ".menu-title a.home:hover { text-decoration: underline; }",
      ".build-pick { margin: 0 8px; font-size: 1.4rem; }",
      ".build-pick select { font: inherit; color: var(--fg); background: var(--bg); border: 1px solid var(--theme-popup-border); border-radius: 4px; padding: 2px 4px; }",
      "",
    ].join("\n"),
  );
  // A picker in the bar narrows the book to one range, at first its last:
  // every part tagged with ranges that do not hold it is hidden. Without
  // scripts the whole book shows, as it does where every build is picked, each
  // part under the heading naming its ranges. A link into a part the pick
  // hides shows the last range that has it.
  const picks = own.map((r) => ({
    name: spanName([r], ranges),
    from: r.from,
  }));
  writeFileSync(
    join(dir, "build.js"),
    [
      `const RANGES = ${JSON.stringify(picks)};`,
      `const STORE = "trueshot-build-${season.folder}";`,
      "const parts = (v) => v.split('.').map(Number);",
      "const before = (a, b) => {",
      "  const x = parts(a), y = parts(b);",
      "  for (let i = 0; i < Math.max(x.length, y.length); i++) {",
      "    const d = (x[i] ?? 0) - (y[i] ?? 0);",
      "    if (d !== 0) return d < 0;",
      "  }",
      "  return false;",
      "};",
      "const holds = (tag, build) =>",
      "  tag.split(';').some((p) => {",
      "    const [from, until] = p.split(':');",
      "    return !before(build, from) && (until === '' || before(build, until));",
      "  });",
      "function apply(build) {",
      "  for (const el of document.querySelectorAll('.build[data-ranges]'))",
      "    el.hidden = build !== '' && !holds(el.dataset.ranges, build);",
      "  // The page's own headings in the sidebar show where what they name does.",
      "  for (const a of document.querySelectorAll('.header-in-summary')) {",
      "    const at = document.getElementById(decodeURIComponent(a.hash.slice(1)));",
      "    a.closest('li').hidden = at?.closest('.build[hidden]') != null;",
      "  }",
      "}",
      "document.addEventListener('DOMContentLoaded', () => {",
      "  const bar = document.querySelector('.right-buttons');",
      "  if (bar === null || RANGES.length < 2) return;",
      "  const label = document.createElement('label');",
      "  label.className = 'build-pick';",
      "  label.textContent = 'Build ';",
      "  const pick = document.createElement('select');",
      "  pick.add(new Option('Every build', ''));",
      "  for (const r of RANGES) pick.add(new Option(r.name, r.from));",
      "  let saved = null;",
      "  try { saved = localStorage.getItem(STORE); } catch {}",
      "  const known = saved === '' || RANGES.some((r) => r.from === saved);",
      "  pick.value = known ? saved : RANGES[RANGES.length - 1].from;",
      "  pick.addEventListener('change', () => {",
      "    try { localStorage.setItem(STORE, pick.value); } catch {}",
      "    apply(pick.value);",
      "  });",
      "  label.appendChild(pick);",
      "  bar.prepend(label);",
      "  const reveal = () => {",
      "    const at = document.getElementById(decodeURIComponent(location.hash.slice(1)));",
      "    const tags = [];",
      "    for (let el = at; el; el = el.parentElement)",
      "      if (el.matches('.build[data-ranges]')) tags.push(el.dataset.ranges);",
      "    if (pick.value === '' || tags.every((t) => holds(t, pick.value))) return;",
      "    const last = RANGES.findLast((r) => tags.every((t) => holds(t, r.from)));",
      "    if (last === undefined) return;",
      "    pick.value = last.from;",
      "    apply(pick.value);",
      "    at.scrollIntoView();",
      "  };",
      "  apply(pick.value);",
      "  reveal();",
      "  window.addEventListener('hashchange', reveal);",
      "});",
      "",
    ].join("\n"),
  );
  console.log("wrote", dir);
}

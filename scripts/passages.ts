// The chapters, and the passages in them that hold for some ranges alone, as
// the books, the site and the checks all read them.
//
// The chapters under spec/ hold for every range, taken in the order
// spec/README.md reads them. A passage that holds for some ranges alone is a
// quotation headed with those ranges, after a comment naming its builds:
//
//   <!-- holds from 4.1.0.171 up to 4.18.0.271 -->
//   > **In 4.1–4.17**
//   >
//   > What those ranges alone do.
//
// One that holds for ranges apart from each other names each run of them in
// turn, `from <build> up to <build>, from <build> up to <build>`, and may
// break the comment over lines at a comma. The comment is what the tools read, a blank line may stand between it and
// the quotation, and the heading is for a reader, which the checks hold to the
// ranges the builds cover.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { compare } from "./schema.ts";
import type { Ranged } from "./schema.ts";

const ROOT = join(import.meta.dir, "..");
const read = (path: string): string => readFileSync(join(ROOT, path), "utf8");

// The chapters, in the order spec/README.md gives them.
const index = read("spec/README.md").split("## Reading order")[1] ?? "";
const chapters: readonly string[] = [
  ...new Set(
    [...index.matchAll(/\]\(([a-z-]+)\.md\)/g)].map((m) => m[1] ?? ""),
  ),
];

interface Passage {
  readonly chapter: string;
  // The runs of builds it holds for, first to last and apart from each other.
  readonly spans: readonly { readonly from: string; readonly until: string }[];
  // The heading as written, without its `In`.
  readonly label: string;
  // What the passage says, out of its quotation.
  readonly body: string;
  // The passage as it stands in the chapter, comment and all.
  readonly whole: string;
  // The line its comment is on.
  readonly line: number;
}

const HOLDS =
  /^<!-- holds (from \d+(?:\.\d+){3} up to \d+(?:\.\d+){3}(?:,\s+from \d+(?:\.\d+){3} up to \d+(?:\.\d+){3})*) -->\n\n?((?:>.*\n?)+)/gm;
const SPAN = /from (\S+) up to (\d+(?:\.\d+){3})/g;

// Every passage of a chapter, in the order it gives them. A malformed one is
// reported to `problems`.
function passagesOf(chapter: string, problems: string[] = []): Passage[] {
  // A code block shows a passage rather than being one, so it is blanked out,
  // keeping its lines so that line numbers hold.
  const text = read(`spec/${chapter}.md`).replace(
    /^```[\s\S]*?^```$/gm,
    (block) => block.replace(/[^\n]/g, " "),
  );
  const out: Passage[] = [];
  let matched = 0;
  for (const m of text.matchAll(HOLDS)) {
    matched += 1;
    const [whole, held = "", quoted = ""] = m;
    const spans = [...held.matchAll(SPAN)].map(
      ([, from = "", until = ""]) => ({ from, until }),
    );
    const lines = quoted
      .replace(/\n$/, "")
      .split("\n")
      .map((l) => l.replace(/^> ?/, ""));
    const line = text.slice(0, m.index).split("\n").length;
    const where = `spec/${chapter}.md:${line}`;
    const head = /^\*\*In (.+)\*\*$/.exec(lines[0] ?? "");
    if (head === null || lines[1] !== "") {
      problems.push(
        `${where}: a passage opens with its heading, **In <ranges>**, then a blank line`,
      );
      continue;
    }
    spans.forEach(({ from, until }, i) => {
      if (compare(from, until) >= 0)
        problems.push(
          `${where}: a passage holds from a build before ${until}`,
        );
      const before = spans[i - 1];
      if (before !== undefined && compare(before.until, from) >= 0)
        problems.push(
          `${where}: the runs a passage holds for go first to last, and two that touch are one`,
        );
    });
    out.push({
      chapter,
      spans,
      label: head[1] ?? "",
      body: lines.slice(2).join("\n").trim(),
      whole: whole.replace(/\n$/, ""),
      line,
    });
  }
  // A comment that heads no quotation is a passage gone wrong.
  const comments = [...text.matchAll(/^<!-- holds [^>]*-->$/gm)].length;
  if (comments !== matched)
    problems.push(
      `spec/${chapter}.md: a <!-- holds … --> comment is not followed by a quotation, or does not name its builds as "from <build> up to <build>"`,
    );
  return out;
}

// Whether a passage holds for every build of a range.
const holdsFor = (p: Passage, r: Ranged): boolean =>
  p.spans.some(
    (s) =>
      compare(r.from, s.from) >= 0 &&
      r.until !== undefined &&
      compare(r.until, s.until) <= 0,
  );

// What a passage, or a chapter's own text, is made of as a reader meets it: its
// headings, the rows of its tables (separator rows aside) and the sentences of
// its paragraphs and list items.
interface Unit {
  readonly kind: "heading" | "head" | "row" | "text";
  readonly text: string;
}
function unitsOf(body: string): Unit[] {
  const out: Unit[] = [];
  let para: string[] = [];
  // A table's first line is its head, named by its section, not as a row.
  let inTable = false;
  const flush = (): void => {
    const t = para.join(" ").replace(/\s+/g, " ").trim();
    para = [];
    for (const s of t.split(/(?<=[.!?])\s+(?=\S)/))
      if (s !== "") out.push({ kind: "text", text: s });
  };
  for (const raw of body.split("\n")) {
    const l = raw.trim();
    if (!l.startsWith("|")) inTable = false;
    const heading = /^#{1,6}\s+(.+?)(?:\s*\{#[^}]*\})?$/.exec(l);
    const item = /^(?:[-*]|\d+\.)\s+(.*)$/.exec(l);
    if (l === "") flush();
    else if (heading !== null) {
      flush();
      out.push({ kind: "heading", text: heading[1] ?? "" });
    } else if (l.startsWith("|")) {
      flush();
      const head = !inTable;
      inTable = true;
      if (!/^\|[\s:|-]+\|?$/.test(l))
        out.push({
          kind: head ? "head" : "row",
          text: l
            .replace(/^\||\|$/g, "")
            .split("|")
            .map((c) => c.trim())
            .join(" | "),
        });
    } else if (item !== null) {
      flush();
      para.push(item[1] ?? "");
    } else para.push(l);
  }
  flush();
  return out;
}

// The units of a chapter that hold for a range: its own text and the passages
// that hold there.
function heldUnits(chapter: string, r: Ranged): Unit[] {
  const ps = passagesOf(chapter);
  const own = ps
    .reduce(
      (text, p) => text.replace(p.whole, ""),
      read(`spec/${chapter}.md`).replace(/^```[\s\S]*?^```$/gm, ""),
    )
    .replace(/^<!--[\s\S]*?-->$/gm, "");
  return [
    ...unitsOf(own),
    ...ps.filter((p) => holdsFor(p, r)).flatMap((p) => unitsOf(p.body)),
  ];
}

// The heading of the chapter section a passage stands in.
function sectionOf(p: Passage): string {
  const text = read(`spec/${p.chapter}.md`);
  const before = text.slice(0, Math.max(0, text.indexOf(p.whole)));
  const heads = [...before.matchAll(/^(?:> ?)?#{2,6}\s+(.+?)\s*$/gm)];
  return heads[heads.length - 1]?.[1] ?? "";
}

export { chapters, heldUnits, holdsFor, passagesOf, sectionOf, unitsOf };
export type { Passage, Unit };

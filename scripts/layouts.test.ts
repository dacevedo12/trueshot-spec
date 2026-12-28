// Holds every layout the books show to the definitions, at each range the
// picker shows it at: each command line, each row of a layout's table (its
// field, type, when it is present, its note and the names of its values), and
// each vector, which must be of a build in the range it is shown at. The
// parts are written first, as the books take them.

import { beforeAll, describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compare, covers, ranges as coveredRanges } from "./schema.ts";
import type { Ranged } from "./schema.ts";
import { seasonOf, seasons } from "./seasons.ts";
import { heldUnits } from "./passages.ts";
import { messages, rangeName } from "./tables.ts";

const ROOT = join(import.meta.dir, "..");
const ranges = coveredRanges();

interface Field {
  readonly name: string;
  readonly type: string;
  readonly note?: string;
  readonly size?: unknown;
  readonly count?: unknown;
  readonly struct?: string;
  readonly endian?: string;
  readonly width?: number;
  readonly present?: { when: string; equals?: number | number[] };
  readonly values?: Record<string, { name: string; note?: string }>;
  readonly bits?: readonly Field[];
  readonly fields?: readonly Field[];
  readonly items?: Field;
  readonly selectors?: number;
  readonly selector?: {
    readonly bit: number;
    readonly width: number;
    readonly values: Record<
      string,
      { is?: unknown; recipe?: string; part?: boolean; unusable?: boolean }
    >;
  };
}
interface Revision extends Ranged {
  readonly fields?: readonly Field[];
  readonly command?: number;
  readonly direction?: string;
  readonly selectors?: number;
}

const titles = new Map(
  readdirSync(join(ROOT, "spec"))
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => [
      f.replace(/\.md$/, ""),
      /^# (.+)$/m.exec(readFileSync(join(ROOT, "spec", f), "utf8"))?.[1] ?? "",
    ]),
);
const noted = (n: string | undefined): string =>
  (n ?? "").replace(/`?spec\/([a-z-]+)\.md`?/g, (whole, c: string) =>
    titles.has(c) ? `[${titles.get(c)}](${c}.md)` : whole,
  );
const cell = (s: string): string =>
  s
    .replace(/\|/g, "\\|")
    .replace(/\n/g, " ")
    .replace(/`#([A-Za-z0-9]+)`/g, "`$1`");
const valuesOf = (x: { values?: Field["values"] }): string =>
  Object.entries(x.values ?? {})
    .map(([k, v]) => `${k} ${v.name}`)
    .join(", ");

// The rows a layout's table has, with what each cell must hold.
interface Want {
  readonly name: string;
  readonly type: (cell: string) => boolean;
  readonly present: string;
  readonly what: string;
}
const presence = (p: Field["present"]): string =>
  p === undefined
    ? ""
    : p.equals !== undefined
      ? `${p.when} = ${([] as number[]).concat(p.equals).join(" or ")}`
      : `${p.when} set`;
// What a type cell names for a size or count: a number, a field, or how the
// run ends.
const sizeWord = (a: unknown, end: string): string =>
  a === undefined || a === "remaining"
    ? end
    : typeof a === "number"
      ? String(a)
      : a === "terminated"
        ? "zero byte"
        : typeof a === "object" && a !== null && "field" in a
          ? String((a as { field: string }).field)
          : String(a);
function typeTest(f: Field): (c: string) => boolean {
  switch (f.type) {
    case "bits":
      return (c) => c === `${String(f.size)}-byte bits`;
    case "string":
      return (c) =>
        c.startsWith("text, ") && c.includes(sizeWord(f.size, "remaining"));
    case "bytes":
      return (c) =>
        c.startsWith("bytes, ") && c.includes(sizeWord(f.size, "remaining"));
    case "bitArray":
      return (c) => c.startsWith("bits, ");
    case "array": {
      const item = f.items === undefined ? () => false : typeTest(f.items);
      return (c) => {
        const [count, ...rest] = c.split(" × ");
        return (
          (count ?? "").includes(sizeWord(f.size ?? f.count, "to the end")) &&
          item(rest.join(" × "))
        );
      };
    }
    case "struct":
      return (c) => c.includes(f.struct ?? "");
    default:
      return (c) =>
        c ===
        f.type +
          (f.type !== "record" && f.endian === "big" ? ", big-endian" : "");
  }
}
function rowsOf(fields: readonly Field[] = [], prefix = ""): Want[] {
  return fields.flatMap((f) => {
    const name = `${prefix}${f.name}`;
    const values = valuesOf(f);
    const valueRows = (n: string, x: Field): Want[] =>
      Object.entries(x.values ?? {})
        .filter(([, v]) => noted(v.note) !== "")
        .map(([k, v]) => ({
          name: `${n} = ${k}`,
          type: (c: string) => c === `value ${v.name}`,
          present: "",
          what: noted(v.note),
        }));
    let at = 0;
    const kids =
      f.type === "record"
        ? f.fields
        : f.type === "array" && f.items?.type === "record"
          ? f.items.fields
          : [];
    return [
      {
        name,
        type: typeTest(f),
        present: presence(f.present),
        what: `${noted(f.note)}${values === "" ? "" : ` Values: ${values}.`}`,
      },
      ...valueRows(name, f),
      ...(f.type === "array" &&
      f.items !== undefined &&
      noted(f.items.note) !== ""
        ? [
            {
              name: `${name}[]`,
              type: f.items === undefined ? () => false : typeTest(f.items),
              present: "",
              what: noted(f.items.note),
            },
          ]
        : []),
      ...(f.type === "bits" || f.type === "bitArray"
        ? (f.bits ?? [])
        : []
      ).flatMap((b) => {
        const from = at;
        const width = b.width ?? 1;
        at += width;
        const bitValues = valuesOf(b);
        return [
          {
            name: `${name}.${b.name}`,
            type: (c: string) =>
              c ===
              `bit ${from}${width === 1 ? "" : ` to ${from + width - 1}`}`,
            present: "",
            what: `${noted(b.note)}${bitValues === "" ? "" : ` Values: ${bitValues}.`}`,
          },
          ...valueRows(`${name}.${b.name}`, b),
        ];
      }),
      ...rowsOf(kids, `${name}${f.type === "array" ? "[]" : ""}.`),
    ];
  });
}

// The rows of a layout with selectors: the field's bits, the values that leave
// it out, and the recipes its data can follow, which a server's messages show
// the first of and a client's every one.
type Row = readonly string[];
const said = (v: unknown): string =>
  v === null || v === "" || (Array.isArray(v) && v.length === 0)
    ? "empty"
    : Array.isArray(v)
      ? new Set(v.map((x) => JSON.stringify(x))).size === 1
        ? `${v.length} × ${said(v[0])}`
        : v.map(said).join(", ")
      : typeof v === "object" && v !== null
        ? Object.values(v).some((x) => x !== 0)
          ? Object.entries(v)
              .map(([k, x]) => `${k} ${said(x)}`)
              .join(", ")
          : "all zero"
        : String(v);
const plainType = (f: Field): string =>
  f.type === "string"
    ? "text"
    : f.type === "array" && f.items !== undefined
      ? `list of ${plainType(f.items)}`
      : f.type === "record"
        ? f.selectors !== undefined
          ? "part"
          : JSON.stringify(f.selector?.values).includes('"row-')
            ? "point"
            : "bytes, laid out below"
        : f.type;
function selectedRows(
  fields: readonly Field[] = [],
  every: boolean,
  prefix = "",
): Row[] {
  return fields.flatMap((f): Row[] => {
    const name = `${prefix}${f.name}`;
    const at = f.selector;
    const last = at === undefined ? 0 : at.bit + at.width - 1;
    const means = Object.entries(at?.values ?? {});
    const written = means.flatMap(([k, m]) =>
      m.recipe !== undefined
        ? [`${k}: [${m.recipe}](#recipe-${m.recipe})`]
        : m.part === true
          ? [`${k}: the part`]
          : [],
    );
    const never = means.filter(([, m]) => m.unusable === true);
    const values = valuesOf(f);
    const kids = f.type === "array" ? f.items : f;
    const under = `${name}${f.type === "array" ? "[]" : ""}`;
    return [
      [
        name,
        f.size === undefined && f.count === undefined && f.type !== "struct"
          ? plainType(f)
          : "",
        at === undefined
          ? "none"
          : at.width === 1
            ? String(at.bit)
            : `${at.bit} to ${last}`,
        means
          .filter(([, m]) => "is" in m)
          .map(([k, m]) => `${k}: ${said(m.is)}`)
          .join(", "),
        (every ? written : written.slice(0, 1)).join(", "),
        [
          noted(f.note),
          values === "" ? "" : `Values: ${values}.`,
          never.length === 0
            ? ""
            : `A sender MUST NOT use selector value ${never.map(([k]) => k).join(" or ")}.`,
        ]
          .filter((x) => x !== "")
          .join(" "),
      ],
      ...Object.entries(f.values ?? {})
        .filter(([, v]) => noted(v.note) !== "")
        .map(([k, v]) => [
          `${name} = ${k}`,
          `value ${v.name}`,
          "",
          "",
          "",
          noted(v.note),
        ]),
      ...(f.type === "array" && noted(f.items?.note) !== ""
        ? [[under, "", "", "", "", noted(f.items?.note)]]
        : []),
      ...(kids?.type === "record" && kids.selectors !== undefined
        ? selectedRows(kids.fields, every, `${under}.`)
        : rowsOf(kids?.type === "record" ? kids.fields : [], `${under}.`).map(
            (w) => [
              w.name,
              "",
              "",
              "",
              "",
              [w.present === "" ? "" : `Present when ${w.present}.`, w.what]
                .filter((x) => x !== "")
                .join(" "),
            ],
          )),
    ];
  });
}

// A part file as the picker reads it: each line with the build tags of the
// divisions around it.
interface Line {
  readonly text: string;
  readonly tags: readonly string[];
}
function lines(path: string): Line[] {
  const out: Line[] = [];
  const stack: string[] = [];
  for (const text of readFileSync(path, "utf8").split("\n")) {
    const open = /^<div class="build" data-ranges="([^"]*)">$/.exec(text);
    if (open) stack.push(open[1] ?? "");
    else if (text === "</div>") stack.pop();
    else out.push({ text, tags: [...stack] });
  }
  return out;
}
const holds = (tag: string, r: Ranged): boolean =>
  tag.split(";").some((span) => {
    const [from = "", until = ""] = span.split(":");
    return (
      compare(r.from, from) >= 0 &&
      (until === "" || compare(r.from, until) < 0)
    );
  });
const cells = (row: string): string[] =>
  row
    .slice(1, -1)
    .split(/(?<!\\)\|/)
    .map((c) => c.trim());

const vectorVersion = new Map<string, string>();
function walkVectors(dir: string): void {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walkVectors(p);
    else if (e.name.endsWith(".json")) {
      const v = JSON.parse(readFileSync(p, "utf8")) as { version?: string };
      if (v.version !== undefined)
        vectorVersion.set(p.slice(ROOT.length + 1), v.version);
    }
  }
}

const structFiles = new Map(
  readdirSync(join(ROOT, "schema/types"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const d = JSON.parse(
        readFileSync(join(ROOT, "schema/types", f), "utf8"),
      ) as { revisions: Revision[] };
      return [f.replace(/\.json$/, ""), d.revisions] as const;
    }),
);

beforeAll(() => {
  const run = Bun.spawnSync(["bun", "scripts/parts.ts"], { cwd: ROOT });
  if (run.exitCode !== 0) throw new Error(run.stderr.toString());
  walkVectors(join(ROOT, "conformance/vectors"));
}, 300_000);

// Checks one layout division at each range it is shown at.
function checkLayout(
  owner: string,
  revisionsOf: (r: Ranged) => Revision | undefined,
  body: readonly Line[],
  depth: number,
  own: readonly Ranged[],
  wrong: string[],
  count: { layouts: number; rows: number; commands: number; vectors: number },
): void {
  const shownAt = (l: Line): Ranged[] =>
    own.filter((r) => l.tags.slice(depth - 1).every((t) => holds(t, r)));
  const head = body[0];
  if (head === undefined) return;
  for (const r of shownAt(head)) {
    count.layouts += 1;
    const rev = revisionsOf(r);
    if (rev === undefined) {
      wrong.push(`${owner}: a layout is shown at ${r.from}, which has none`);
      continue;
    }
    if (rev.selectors !== undefined) {
      const want = selectedRows(
        rev.fields,
        rev.direction !== "serverToClient",
      );
      const got = body
        .filter((l) => l.text.startsWith("| ") && shownAt(l).includes(r))
        .map((l) => cells(l.text))
        .filter((c) => c[0] !== "Field" && !/^-+$/.test(c[0] ?? ""));
      if (got.length !== want.length)
        wrong.push(
          `${owner} at ${r.from}: ${got.length} rows shown, ${want.length} in the definition`,
        );
      want.forEach((w, i) => {
        count.rows += 1;
        w.forEach((x, k) => {
          const shown = got[i]?.[k] ?? "";
          // A type the definition states by a size or a struct is only named.
          if (k === 1 && x === "" ? shown === "" : shown !== cell(x).trim())
            wrong.push(
              `${owner} at ${r.from}: ${w[0] ?? ""} shows "${shown.slice(0, 60)}", not "${x.slice(0, 60)}"`,
            );
        });
      });
    }
    const want = rev.selectors === undefined ? rowsOf(rev.fields) : [];
    const rows = body
      .filter((l) => l.text.startsWith("| ") && shownAt(l).includes(r))
      .map((l) => cells(l.text))
      .filter((c) => c[0] !== "Field" && !/^-+$/.test(c[0] ?? ""));
    const ruled = rows.some((c) => c.length === 4);
    if (rev.selectors === undefined && rows.length !== want.length)
      wrong.push(
        `${owner} at ${r.from}: ${rows.length} rows shown, ${want.length} in the definition`,
      );
    rows.forEach((c, i) => {
      const w = want[i];
      if (w === undefined) return;
      count.rows += 1;
      const [name = "", type = "", a = "", b = ""] = c;
      const present = ruled ? a : "";
      const what = ruled ? b : a;
      if (name !== w.name)
        wrong.push(`${owner} at ${r.from}: row ${name}, not ${w.name}`);
      else if (!w.type(type))
        wrong.push(`${owner} at ${r.from}: ${name} typed "${type}"`);
      else if (present !== w.present)
        wrong.push(
          `${owner} at ${r.from}: ${name} present "${present}", not "${w.present}"`,
        );
      else if (what !== cell(w.what).trim())
        wrong.push(
          `${owner} at ${r.from}: ${name} reads "${what.slice(0, 60)}"`,
        );
    });
    for (const l of body) {
      if (!shownAt(l).includes(r)) continue;
      const m =
        /^Command (\d+) on /.exec(l.text) ??
        /^In [^:]+: command (\d+) on /.exec(l.text);
      if (m) {
        count.commands += 1;
        if (Number(m[1]) !== rev.command)
          wrong.push(
            `${owner} at ${r.from}: command ${m[1]}, not ${String(rev.command)}`,
          );
      }
      for (const v of l.text.matchAll(
        /\]\([^)]*?blob\/main\/(conformance\/vectors\/[^)]+)\)/g,
      )) {
        count.vectors += 1;
        const version = vectorVersion.get(v[1] ?? "");
        if (version === undefined || seasonOfBuild(version) !== r)
          wrong.push(
            `${owner} at ${r.from}: vector ${v[1] ?? ""} of ${version ?? "no build"}`,
          );
      }
    }
  }
}
const seasonOfBuild = (build: string): Ranged | undefined =>
  ranges.find((r) => covers(r, build));

describe("layouts the books show", () => {
  test("every command line, table cell and vector matches the definitions at each range it is shown at", () => {
    const wrong: string[] = [];
    const count = { layouts: 0, rows: 0, commands: 0, vectors: 0 };
    for (const season of seasons) {
      const own = ranges.filter((r) => seasonOf(r) === season);
      if (own.length === 0) continue;
      const dir = join(ROOT, "dist/parts", season.folder);
      if (!existsSync(dir)) continue;
      for (const f of readdirSync(join(dir, "messages"))) {
        const ls = lines(join(dir, "messages", f));
        let message: (typeof messages)[number] | undefined;
        for (let i = 0; i < ls.length; i++) {
          const t = ls[i]?.text ?? "";
          const m = /^#{1,2} `([A-Za-z0-9]+)` \{#message-/.exec(t);
          if (m) message = messages.find((x) => x.message === m[1]);
          if (!/^#{2,3} In /.test(t) || message === undefined) continue;
          const depth = ls[i]?.tags.length ?? 0;
          let j = i + 1;
          while (
            j < ls.length &&
            (ls[j]?.tags.length ?? 0) >= depth &&
            !/^#{1,3} /.test(ls[j]?.text ?? "")
          )
            j++;
          const msg = message;
          checkLayout(
            msg.message,
            (r) =>
              msg.revisions.find((x) => covers(x, r.from)) as
                Revision | undefined,
            ls.slice(i, j),
            depth,
            own,
            wrong,
            count,
          );
        }
      }
      const ls = lines(join(dir, "structs.md"));
      let struct: string | undefined;
      for (let i = 0; i < ls.length; i++) {
        const t = ls[i]?.text ?? "";
        const m = /^## `([A-Za-z0-9]+)` \{#struct-/.exec(t);
        if (m) struct = m[1];
        if (!t.startsWith("### In ") || struct === undefined) continue;
        const depth = ls[i]?.tags.length ?? 0;
        let j = i + 1;
        while (
          j < ls.length &&
          (ls[j]?.tags.length ?? 0) >= depth &&
          !/^#{2,3} /.test(ls[j]?.text ?? "")
        )
          j++;
        const revs = structFiles.get(struct) ?? [];
        checkLayout(
          struct,
          (r) => revs.find((x) => covers(x, r.from)),
          ls.slice(i, j),
          depth,
          own,
          wrong,
          count,
        );
      }
    }
    console.log(
      `layouts checked: ${count.layouts} layout×range, ${count.rows} rows, ${count.commands} command lines, ${count.vectors} vectors`,
    );
    expect(wrong.slice(0, 20)).toEqual([]);
    expect(count.rows).toBeGreaterThan(0);
  }, 300_000);
});

// The structs appendix shows a struct at a range only where a message the range
// has holds it, directly or through another struct; a struct the chapters name
// that no message holds is shown at every range it exists in.
describe("the structs appendix", () => {
  test("shows each struct where it is held, and each struct the chapters name where it exists", () => {
    const named = readdirSync(join(ROOT, "spec"))
      .filter((f) => f.endsWith(".md"))
      .map((f) => readFileSync(join(ROOT, "spec", f), "utf8"))
      .join("\n");
    const wrong: string[] = [];
    for (const season of seasons) {
      const own = ranges.filter((r) => seasonOf(r) === season);
      if (own.length === 0) continue;
      const ls = lines(join(ROOT, "dist/parts", season.folder, "structs.md"));
      const shown = new Map<string, Set<string>>();
      for (const l of ls) {
        const m = /^## `([A-Za-z0-9]+)` \{#struct-/.exec(l.text);
        if (!m) continue;
        const at = own.filter((r) => l.tags.every((t) => holds(t, r)));
        shown.set(m[1] ?? "", new Set(at.map((r) => r.from)));
      }
      const heldBy = new Map<string, Set<string>>();
      for (const r of own) {
        const held = new Set<string>();
        const walk = (fields: readonly Field[] = []): void => {
          for (const f of fields) {
            const s = f.struct ?? (f.items?.struct as string | undefined);
            if (s !== undefined && !held.has(s)) {
              held.add(s);
              walk(structFiles.get(s)?.find((x) => covers(x, r.from))?.fields);
            }
            walk(f.fields);
            if (f.items !== undefined) walk(f.items.fields);
          }
        };
        for (const m of messages)
          walk(
            (
              m.revisions.find((x) => covers(x, r.from)) as
                Revision | undefined
            )?.fields,
          );
        heldBy.set(r.from, held);
      }
      for (const r of own) {
        const held = heldBy.get(r.from) ?? new Set<string>();
        for (const [name, revs] of structFiles) {
          const exists = revs.some((x) => covers(x, r.from));
          const isShown = shown.get(name)?.has(r.from) ?? false;
          const heldAnywhere = own.some((x) => heldBy.get(x.from)?.has(name));
          const want =
            held.has(name) ||
            (exists &&
              !heldAnywhere &&
              (named.includes(`\`${name}\``) ||
                named.includes(`/${name}.json`)));
          if (isShown && !held.has(name) && heldAnywhere)
            wrong.push(
              `${name} shown at ${r.from}, where no message holds it`,
            );
          if (want && exists && !isShown)
            wrong.push(`${name} not shown at ${r.from}, where it holds`);
        }
      }
    }
    console.log(`structs appendix: ${wrong.length} struct×range faults`);
    expect(wrong.slice(0, 40)).toEqual([]);
  }, 300_000);
});

// Generated parts show a value a note names by its name, list no
// passage on the patches page whose twin with the same text holds on the other
// side of the edge, quote no bare list number as a passage's opening, and lead
// the family headers with the `remaining` rule only where a header uses it.
describe("generated parts read as text", () => {
  test("no raw value references, mirrored passages, bare numbers or orphan leads", () => {
    const bad: string[] = [];
    const families = readFileSync(join(ROOT, "schema/families.json"), "utf8");
    for (const season of seasons) {
      const dir = join(ROOT, "dist/parts", season.folder);
      if (!existsSync(dir)) continue;
      for (const f of readdirSync(dir, { recursive: true }) as string[]) {
        if (!f.endsWith(".md")) continue;
        const text = readFileSync(join(dir, f), "utf8");
        if (/`#[A-Za-z0-9]+`/.test(text))
          bad.push(`${season.folder}/${f}: raw value reference`);
        if (/a passage holds for [^:]+: \d+\.\s*$/m.test(text))
          bad.push(`${season.folder}/${f}: bare list number quoted`);
        const lines = new Set(text.split("\n"));
        for (const l of lines) {
          const m = / a passage holds for (.+?) and not (.+?): (.*)$/.exec(l);
          if (
            m &&
            lines.has(
              l.replace(
                m[0],
                ` a passage holds for ${m[2]} and not ${m[1]}: ${m[3]}`,
              ),
            )
          )
            bad.push(
              `${season.folder}/${f}: mirrored passage ${l.slice(0, 80)}`,
            );
        }
        if (
          !families.includes('"remaining"') &&
          text.includes("A field present when `remaining` is set")
        )
          bad.push(
            `${season.folder}/${f}: remaining rule with no field using it`,
          );
      }
    }
    console.log(`generated parts: ${bad.length} faults`);
    expect(bad.slice(0, 20)).toEqual([]);
  }, 300_000);
});

// A patches line names what the other side of the edge
// does not hold, in words: no quoted heading or table source, no dash runs.
describe("the patches page names passages in words", () => {
  test("no quote the other side holds, and no raw Markdown", () => {
    const bad: string[] = [];
    const byName = new Map(coveredRanges().map((r) => [rangeName(r), r]));
    const flat = (t: string): string =>
      t
        .replace(/\]\([^)]*\)/g, "]")
        .replace(/\\\|/g, "|")
        .replace(/\s+/g, " ")
        .trim();
    for (const season of seasons) {
      const f = join(ROOT, "dist/parts", season.folder, "patches.md");
      if (!existsSync(f)) continue;
      for (const line of readFileSync(f, "utf8").split("\n")) {
        const m =
          /^- In the \[([a-z-]+)\]\([a-z-]+\.md\) chapter, a passage holds for (.+?) and not (.+?): (.*)$/.exec(
            line,
          );
        if (m === null) continue;
        const [, chapter = "", holds = "", not = "", named = ""] = m;
        if (
          /^[#|]/.test(named) ||
          /(^|\s)[-–—]{3,}(\s|$)/.test(named) ||
          /\s\\?\|\s/.test(named)
        )
          bad.push(`raw Markdown: ${line.slice(0, 120)}`);
        const other = byName.get(not);
        const here = byName.get(holds);
        if (other === undefined || here === undefined) continue;
        const units = heldUnits(chapter, other);
        const ours = heldUnits(chapter, here);
        const heading = /^the section “(.*)”$/.exec(named);
        // A named row stands on the side that holds it,
        // not on the other, and is never a table's head.
        const row =
          /^the row for “(.*?)” in the table under “.*?”, reading (“.*”)$/.exec(
            named,
          );
        const text = named.replace(/^… /, "");
        const rowText = row
          ? flat(
              [
                row[1] ?? "",
                ...[...(row[2] ?? "").matchAll(/“(.*?)”(?:, |$)/g)].map(
                  (c) => c[1] ?? "",
                ),
              ].join(" | "),
            )
          : "";
        if (row) {
          if (
            ours.some(
              (u) =>
                u.kind === "head" &&
                flat(u.text).startsWith(flat(row[1] ?? "")),
            ) &&
            !ours.some((u) => u.kind === "row" && flat(u.text) === rowText)
          )
            bad.push(`a table's head named as a row: ${line.slice(0, 120)}`);
          if (!ours.some((u) => u.kind === "row" && flat(u.text) === rowText))
            bad.push(`named row not on its own side: ${line.slice(0, 120)}`);
        }
        const held = heading
          ? units.some(
              (u) =>
                u.kind === "heading" &&
                flat(u.text) === flat(heading[1] ?? ""),
            )
          : row
            ? units.some((u) => u.kind === "row" && flat(u.text) === rowText)
            : !named.startsWith("the table under ") &&
              units.some(
                (u) => u.kind === "text" && flat(u.text) === flat(text),
              );
        if (held) bad.push(`held on the other side: ${line.slice(0, 120)}`);
      }
    }
    console.log(`patches lines naming held or raw text: ${bad.length}`);
    expect(bad.slice(0, 20)).toEqual([]);
  }, 300_000);
});

// A note or layout line for a message names a range that
// holds the message: for one recorded again, the last range before that holds
// it, not the range just before.
describe("the patches page compares a message with a range that holds it", () => {
  test("every note and layout line names a range holding its message", () => {
    const bad: string[] = [];
    const byName = new Map(coveredRanges().map((r) => [rangeName(r), r]));
    const byMessage = new Map(messages.map((m) => [m.message, m]));
    const holdsIt = (name: string, at: string): boolean => {
      const m = byMessage.get(name);
      const r = byName.get(at);
      return (
        m === undefined ||
        r === undefined ||
        m.revisions.some((x) => covers(x, r.from))
      );
    };
    for (const season of seasons) {
      const f = join(ROOT, "dist/parts", season.folder, "patches.md");
      if (!existsSync(f)) continue;
      let current = "";
      for (const line of readFileSync(f, "utf8").split("\n")) {
        const note =
          /^- \[`(\w+)`\][^,]*, .*, where (.+?) has (?:“|none)/.exec(line);
        if (note !== null && !holdsIt(note[1] ?? "", note[2] ?? ""))
          bad.push(`note: ${line.slice(0, 120)}`);
        const head = /^- \[`(\w+)`\]/.exec(line);
        if (head !== null) current = head[1] ?? "";
        const layout = /^ {2}- .* in (.+?) and .* in (.+?)\.$/.exec(line);
        if (
          layout !== null &&
          current !== "" &&
          !holdsIt(current, layout[1] ?? "")
        )
          bad.push(`layout: ${current}: ${line.slice(0, 120)}`);
      }
    }
    console.log(
      `patches lines comparing with a range that lacks the message: ${bad.length}`,
    );
    expect(bad.slice(0, 20)).toEqual([]);
  }, 300_000);
});

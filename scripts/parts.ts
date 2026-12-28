// The generated site: a home page, and a book for each season, all drawn from
// schema/, spec/ and conformance/. Nothing it writes is committed, so nothing
// it says can drift from what it is drawn from.
//
//   bun scripts/parts.ts   write the parts of each season's book, then the books
//
// This writes, for each season, the parts of its book drawn from the
// definitions, under dist/parts/<season>/:
//   about.md     the season's patches and their builds
//   channels.md, families.md and structs.md
//                every channel, family header and struct, with each layout it
//                has
//   messages/    each system's messages, with each layout they have, and a
//                page for each message too long to sit among them
//   lists/       each system's messages by name, for the end of its chapter
//   patches.md   each patch: its checks, and how it differs from the one before
//   index.md     every message by name
// scripts/book.ts then puts each season's book together as an mdBook under
// dist/books/<season>/, which scripts/pages.ts builds into dist/site.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import {
  chapters,
  heldUnits,
  holdsFor,
  passagesOf,
  sectionOf,
  unitsOf,
} from "./passages.ts";
import { compare, covers, ranges as coveredRanges } from "./schema.ts";
import type {
  Amount,
  BitRun,
  Channel,
  Field,
  Presence,
  Ranged,
  Recipes,
  Step,
} from "./schema.ts";
import { patchesOf, seasonOf, seasons } from "./seasons.ts";
import {
  anchorOf,
  by,
  firstSentence,
  messages,
  rangeName,
  revisionAt,
  spanName,
  OWN_PAGE,
  messagesPage,
  ownPage,
} from "./tables.ts";

const ROOT = join(import.meta.dir, "..");
const SITE = join(ROOT, "dist", "parts");
const json = <T>(path: string): T =>
  JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T;
const slug = (build: string): string => build.replace(/\./g, "-");

interface Range extends Ranged {
  readonly channels: readonly Channel[];
}
const channelRevisions = json<{
  revisions: (Ranged & { channels: Channel[] })[];
}>("schema/channels.json").revisions;
const ranges: Range[] = coveredRanges().map((r) => ({
  ...r,
  channels: channelRevisions.find((c) => covers(c, r.from))?.channels ?? [],
}));
const systems = json<{ properties: { system: { enum: string[] } } }>(
  "schema/meta/message.json",
).properties.system.enum;
const span = (r: Ranged): string =>
  r.until === undefined
    ? `${r.from} on`
    : `${r.from} up to, not including, ${r.until}`;

// A book is read apart from the repository, so its links into the repository
// go to it on GitHub, and its links within itself to anchors.
const REPOSITORY = "https://github.com/dacevedo12/trueshot-spec";
const repo = `${REPOSITORY}/blob/main/`;
const pages = new Map<string, string>();
const put = (path: string, lines: readonly string[]): void => {
  pages.set(path, `${lines.join("\n").replace(/\n{3,}/g, "\n\n")}\n`);
};
// Two ranges named alike would read as one in a book.
{
  const names = ranges.map((r) => rangeName(r));
  const twice = names.filter((n, i) => names.indexOf(n) !== i);
  if (twice.length > 0)
    throw new Error(
      `ranges are named alike (${[...new Set(twice)].join(", ")}); a checked build must tell them apart`,
    );
}
const rangeAnchor = (r: Ranged): string =>
  `patch-${rangeName(r).replace(/[.–]/g, "-")}`;
const structAnchor = (s: string): string => `struct-${s.toLowerCase()}`;
// A note names another value of its field as `#name`; a reader sees the name.
const cell = (s: string): string =>
  s
    .replace(/\|/g, "\\|")
    .replace(/\n/g, " ")
    .replace(/`#([A-Za-z0-9]+)`/g, "`$1`");

// Structs, by name, with the revision that covers a build.
interface StructFile {
  readonly struct: string;
  readonly file: string;
  readonly revisions: readonly (Ranged & {
    readonly fields: readonly Field[];
  })[];
}
const structs: StructFile[] = readdirSync(join(ROOT, "schema/types"))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((file) => ({
    file,
    ...json<Omit<StructFile, "file">>(`schema/types/${file}`),
  }));
const structAt = (
  s: StructFile,
  build: string,
): readonly Field[] | undefined =>
  s.revisions.find((r) => covers(r, build))?.fields;

// The vectors, by the message or struct they lay out.
interface Vector {
  readonly path: string;
  readonly subject: string;
  readonly message?: string;
  readonly struct?: string;
  readonly version?: string;
}
const vectors: Vector[] = readdirSync(join(ROOT, "conformance/vectors"), {
  recursive: true,
})
  .map(String)
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => ({
    path: `conformance/vectors/${f}`,
    ...json<Omit<Vector, "path">>(`conformance/vectors/${f}`),
  }));
const vectorsIn = (r: Ranged): Vector[] =>
  vectors.filter((v) => v.version !== undefined && covers(r, v.version));

// The builds the live checks have run on, each with how its checks fared.
interface Result {
  readonly build: string;
  readonly commit: string;
  readonly date: string;
  readonly checks: readonly { readonly outcome: string }[];
}
const RESULTS = "conformance/live/results";
const results: Result[] = existsSync(join(ROOT, RESULTS))
  ? readdirSync(join(ROOT, RESULTS))
      .filter((f) => f.endsWith(".json"))
      .map((f) => json<Result>(`${RESULTS}/${f}`))
      .sort((a, b) => compare(a.build, b.build))
  : [];

// How the messages page and the changes page name a field's type.
const named = (a: Amount | "remaining" | "terminated"): string =>
  typeof a === "string"
    ? a
    : typeof a === "number"
      ? String(a)
      : "bitsSet" in a
        ? `the bits set in ${a.field}`
        : `${a.field} minus ${a.minus}`;
const recipeSized = (f: Field): boolean =>
  f.type === "record" && f.selectors !== undefined;
// A row's fields are numbers of one type; anything else is a run of bytes.
const isRun = (f: Field): boolean =>
  f.type === "record" &&
  f.fields.some((x) => x.type !== "f32" || x.present !== undefined);
const typeOf = (f: Field, link: (struct: string) => string): string => {
  // A selector's recipe says how much there is, so no field does.
  if (f.selector !== undefined || recipeSized(f)) {
    if (f.type === "string") return "text";
    if (f.type === "bytes") return "bytes";
    if (f.type === "array" && f.size === undefined && f.count === undefined)
      return `list of ${typeOf(f.items, link)}`;
    if (f.type === "record")
      return f.selectors !== undefined
        ? "part"
        : isRun(f)
          ? "bytes, laid out below"
          : "point";
  }
  switch (f.type) {
    case "string":
      return `text, ${typeof f.size === "number" ? `${f.size} bytes` : f.size === "terminated" ? "ended by a zero byte" : `sized by ${named(f.size)}`}`;
    case "bytes":
      return `bytes, ${typeof f.size === "number" ? f.size : `sized by ${named(f.size)}`}`;
    case "bits":
      return `${f.size}-byte bits`;
    case "bitArray":
      return `bits, ${f.count === "remaining" ? "to the end" : `count in ${named(f.count)}`}`;
    case "array": {
      const count =
        f.size !== undefined
          ? `sized by ${named(f.size)}`
          : f.count === "remaining" || f.count === undefined
            ? "to the end"
            : typeof f.count === "number"
              ? String(f.count)
              : `count in ${named(f.count)}`;
      return `${count} × ${typeOf(f.items, link)}`;
    }
    case "struct":
      return link(f.struct);
    default:
      return (
        f.type +
        (f.type !== "record" && "endian" in f && f.endian === "big"
          ? ", big-endian"
          : "")
      );
  }
};
const runs = (f: Field): readonly BitRun[] =>
  f.type === "bits" || f.type === "bitArray" ? f.bits : [];
const presence = (p: Presence | undefined): string =>
  p === undefined
    ? ""
    : p.equals !== undefined
      ? `${p.when} = ${([] as number[]).concat(p.equals).join(" or ")}`
      : `${p.when} set`;
const children = (f: Field): readonly Field[] =>
  f.type === "record"
    ? f.fields
    : f.type === "array" && f.items.type === "record"
      ? f.items.fields
      : [];

// 1. Every message and struct of a season, with each layout it has there, and
// the channels and family headers it travels under.
interface FamilyDef {
  readonly name: string;
  readonly header: readonly Field[];
}
const familyRevisions = json<{
  revisions: (Ranged & { families: FamilyDef[] })[];
}>("schema/families.json").revisions;
// A note naming a chapter by its file names it by its title, linked.
const titles = new Map(
  chapters.map((c) => [
    c,
    /^# (.+)$/m.exec(
      readFileSync(join(ROOT, "spec", `${c}.md`), "utf8"),
    )?.[1] ?? c,
  ]),
);
const noted = (x: unknown): string => {
  const n = (x as { note?: string }).note;
  return n === undefined || n === ""
    ? ""
    : n.replace(/`?spec\/([a-z-]+)\.md`?/g, (whole, c: string) =>
        titles.has(c) ? `[${titles.get(c)}](${c}.md)` : whole,
      );
};
const structLink = (s: string): string => `[${s}](#${structAnchor(s)})`;
const valuesOf = (f: Field): string =>
  Object.entries(f.values ?? {})
    .map(([k, v]) => `${k} ${v.name}`)
    .join(", ");
// A row for each field, named by its path from the body, as the patches
// appendix names it: a field of a record follows a dot, and a field of each
// item of an array follows `[].`.
interface Row {
  readonly name: string;
  readonly type: string;
  readonly present: string;
  readonly what: string;
}
// A row for each value a field or bit run gives a note of its own, after the
// row that lists the values' names.
type Valued = {
  readonly values?: Readonly<
    Record<string, { readonly name: string; readonly note?: string }>
  >;
};
const valueRows = (name: string, x: Valued): Row[] =>
  Object.entries(x.values ?? {})
    .filter(([, v]) => noted(v) !== "")
    .map(([k, v]) => ({
      name: `${name} = ${k}`,
      type: `value ${v.name}`,
      present: "",
      what: noted(v),
    }));
const rows = (fields: readonly Field[], prefix = ""): Row[] =>
  fields.flatMap((f) => {
    const name = `${prefix}${f.name}`;
    const values = valuesOf(f);
    let at = 0;
    return [
      {
        name,
        type: typeOf(f, structLink),
        present: presence(f.present),
        what: `${noted(f)}${values === "" ? "" : ` Values: ${values}.`}`,
      },
      ...valueRows(name, f),
      // An array's item, where the item has a note of its own.
      ...(f.type === "array" && noted(f.items) !== ""
        ? [
            {
              name: `${name}[]`,
              type: typeOf(f.items, structLink),
              present: "",
              what: noted(f.items),
            },
          ]
        : []),
      ...runs(f).flatMap((b) => {
        const bitValues = Object.entries((b as Valued).values ?? {})
          .map(([k, v]) => `${k} ${v.name}`)
          .join(", ");
        const row = {
          name: `${name}.${b.name}`,
          type: `bit ${at}${b.width === 1 ? "" : ` to ${at + b.width - 1}`}`,
          present: "",
          what: `${noted(b)}${bitValues === "" ? "" : ` Values: ${bitValues}.`}`,
        };
        at += b.width;
        return [row, ...valueRows(`${name}.${b.name}`, b as Valued)];
      }),
      ...rows(children(f), `${name}${f.type === "array" ? "[]" : ""}.`),
    ];
  });
// A table leaves out the column for when a field is present where no field
// of it has a rule.
const table = (fields: readonly Field[]): string[] => {
  if (fields.length === 0) return ["No body."];
  const all = rows(fields);
  const ruled = all.some((r) => r.present !== "");
  return ruled
    ? [
        "| Field | Type | Present when | What it is |",
        "| --- | --- | --- | --- |",
        ...all.map(
          (r) =>
            `| ${cell(r.name)} | ${cell(r.type)} | ${cell(r.present)} | ${cell(r.what)} |`,
        ),
      ]
    : [
        "| Field | Type | What it is |",
        "| --- | --- | --- |",
        ...all.map(
          (r) => `| ${cell(r.name)} | ${cell(r.type)} | ${cell(r.what)} |`,
        ),
      ];
};
// The layout of a body with selectors: where each field's bits are, what they
// leave out, and the recipes its data can follow. A server picks what it
// writes, so its messages name one recipe; it reads what a client picks, so a
// client's messages name every one.
const recipeLink = (name: string): string => `[${name}](#recipe-${name})`;
const shownValue = (v: unknown): string => {
  if (v === null || v === "" || (Array.isArray(v) && v.length === 0))
    return "empty";
  if (Array.isArray(v))
    return v.every((x) => JSON.stringify(x) === JSON.stringify(v[0]))
      ? `${v.length} × ${shownValue(v[0])}`
      : v.map(shownValue).join(", ");
  if (v !== null && typeof v === "object")
    return Object.values(v).every((x) => x === 0)
      ? "all zero"
      : Object.entries(v)
          .map(([k, x]) => `${k} ${shownValue(x)}`)
          .join(", ");
  return String(v);
};
const selectorRows = (
  fields: readonly Field[],
  every: boolean,
  prefix = "",
): string[] =>
  fields.flatMap((f) => {
    const name = `${prefix}${f.name}`;
    const s = f.selector;
    const all = Object.entries(s?.values ?? {});
    const out = all.flatMap(([k, m]) =>
      "is" in m ? [`${k}: ${shownValue(m.is)}`] : [],
    );
    const never = all.flatMap(([k, m]) => ("unusable" in m ? [k] : []));
    const recipes = all.flatMap(([k, m]) =>
      "recipe" in m
        ? [`${k}: ${recipeLink(m.recipe)}`]
        : "part" in m
          ? [`${k}: the part`]
          : [],
    );
    const values = valuesOf(f);
    const what = [
      noted(f),
      values === "" ? "" : `Values: ${values}.`,
      never.length === 0
        ? ""
        : `A sender MUST NOT use selector value ${never.join(" or ")}.`,
    ]
      .filter((x) => x !== "")
      .join(" ");
    const bits =
      s === undefined
        ? "none"
        : s.width === 1
          ? `${s.bit}`
          : `${s.bit} to ${s.bit + s.width - 1}`;
    const inner =
      f.type === "record" && f.selectors !== undefined
        ? selectorRows(f.fields, every, `${name}.`)
        : f.type === "array" &&
            f.items.type === "record" &&
            f.items.selectors !== undefined
          ? selectorRows(f.items.fields, every, `${name}[].`)
          : // A point, or a run holding a layout of its own.
            rows(children(f), `${name}${f.type === "array" ? "[]" : ""}.`).map(
              (r) =>
                `| ${cell(r.name)} | ${cell(r.type)} | | | | ${cell([r.present === "" ? "" : `Present when ${r.present}.`, r.what].filter((x) => x !== "").join(" "))} |`,
            );
    return [
      `| ${cell(name)} | ${cell(typeOf(f, structLink))} | ${bits} | ${cell(out.join(", "))} | ${(every ? recipes : recipes.slice(0, 1)).join(", ")} | ${cell(what)} |`,
      ...valueRows(name, f).map(
        (r) => `| ${cell(r.name)} | ${cell(r.type)} | | | | ${cell(r.what)} |`,
      ),
      ...(f.type === "array" && noted(f.items) !== ""
        ? [
            `| ${cell(`${name}[]`)} | ${cell(typeOf(f.items, structLink))} | | | | ${cell(noted(f.items))} |`,
          ]
        : []),
      ...inner,
    ];
  });
const layoutTable = (r: MessageRevision): string[] =>
  r.selectors === undefined
    ? table(r.fields)
    : r.fields.length === 0
      ? ["No body."]
      : [
          `${r.selectors} selector ${r.selectors === 1 ? "byte" : "bytes"}.`,
          "",
          `| Field | Type | Selector bits | Left out | ${r.direction === "serverToClient" ? "Written" : "Written as any of"} | What it is |`,
          "| --- | --- | --- | --- | --- | --- |",
          ...selectorRows(r.fields, r.direction !== "serverToClient"),
        ];

// The recipes of a season's ranges, for an appendix.
const recipeRevisions = json<{ revisions: (Ranged & Recipes)[] }>(
  "schema/recipes.json",
).revisions;
const stepText = (steps: readonly Step[]): string =>
  steps.length === 0
    ? "none"
    : steps.map(([op, n]) => (n === undefined ? op : `${op} ${n}`)).join(", ");
const ORDERS = {
  forward: "first to last",
  backward: "last to first",
  ends: "from both ends inward",
} as const;
function recipesPart(season: readonly Range[]): string[] {
  const own = within(recipeRevisions, season);
  if (own.length === 0) return [];
  return [
    "# Recipes {#appendix-recipes}",
    "",
    "How the data of each field travels in a message that has selectors. [Encoding](encoding.md) says how a recipe is applied. The steps are those of a reading end, in order.",
    `[Definition](${repo}schema/recipes.json).`,
    ...own.flatMap(({ revision, here }) => [
      "",
      opened(here),
      "",
      `## ${inRanges(here, season)}`,
      "",
      "| Recipe | What it carries | Steps for each byte |",
      "| --- | --- | --- |",
      ...Object.entries(revision.recipes).map(([name, x]) => {
        const id = `<a id="recipe-${name}"></a>${name}`;
        if (x.shape === "fixed" || x.shape === "varint")
          return `| ${id} | ${x.shape === "varint" ? "a number of variable length" : x.size === 1 ? "one byte" : `${x.size} bytes, ${x.endian}-endian`} | ${stepText(revision.steps[x.steps] ?? [])} |`;
        const what =
          x.shape === "row"
            ? `${x.length} items`
            : `a count by ${recipeLink(x.count)}, then ${x.shape === "text" ? "characters" : x.shape === "bytes" ? "bytes" : "items"}`;
        return `| ${id} | ${what}, ${ORDERS[x.order]}${x.item === undefined ? ", each a part" : `, each by ${recipeLink(x.item)}`} | |`;
      }),
      "",
      "</div>",
    ]),
  ];
}
// Each vector is shown at the range its build is in, so the picker narrows
// the list to that range's own.
const vectorLinks = (
  shown: readonly Vector[],
  season: readonly Range[],
): string[] =>
  shown.length === 0
    ? []
    : [
        "",
        "<details><summary>Vectors</summary>",
        "",
        ...shown.flatMap((v) => {
          const at = season.filter((r) => covers(r, v.version ?? ""));
          const link = `[${v.path
            .split("/")
            .pop()
            ?.replace(/\.json$/, "")}](${repo}${v.path})`;
          return at.length === 0
            ? [link, ""]
            : [opened(at), "", link, "", "</div>", ""];
        }),
        "</details>",
      ];

// The revisions of a list that cover some of a season's ranges, each with
// those ranges.
function within<T extends Ranged>(
  revisions: readonly T[],
  season: readonly Range[],
): { revision: T; here: Range[] }[] {
  return revisions.flatMap((revision) => {
    const here = season.filter((r) => covers(revision, r.from));
    return here.length === 0 ? [] : [{ revision, here }];
  });
}
// A heading for one layout of several: the ranges it holds for.
const inRanges = (here: readonly Range[], season: readonly Range[]): string =>
  here.length === season.length
    ? "In every range of this book"
    : `In ${spanName(here, ranges)}`;

type MessageRevision = (typeof messages)[number]["revisions"][number];
// How a layout travels: its command, channel, sender and delivery. Where the
// revisions sharing a layout number it differently, each number names its
// ranges.
// A second channel follows the first's own carriage, with its delivery.
const carried = (r: MessageRevision): string =>
  `on ${r.channel}, ${by(r) === "both" ? "sent by either side" : `sent by the ${by(r)}`}, ${r.reliability}${(r.alsoOn ?? []).map((o) => `; or on ${o.channel}, ${o.reliability}`).join("")}`;
function carriage(
  rs: readonly MessageRevision[],
  season: readonly Range[],
): string[] {
  const first = rs[0] as MessageRevision;
  const how = new Set(rs.map(carried));
  const commands = new Set(rs.map((r) => r.command));
  // A second channel's own note follows the line that names it.
  const also = (r: MessageRevision): string[] =>
    (r.alsoOn ?? [])
      .map((o) => noted(o))
      .filter((n) => n !== "")
      .flatMap((n) => ["", n]);
  if (how.size === 1 && commands.size === 1)
    return [`Command ${first.command} ${carried(first)}.`, ...also(first)];
  // Where its numbering or carriage changes within the layout, each set of
  // builds has a line of its own, which the picker shows at those builds.
  return rs.flatMap((r) => {
    const here = season.filter((x) => covers(r, x.from));
    return here.length === 0
      ? []
      : [
          opened(here),
          "",
          `In ${spanName(here, ranges)}: command ${r.command} ${carried(r)}.`,
          ...also(r),
          "",
          "</div>",
          "",
        ];
  });
}

// The parts of a book drawn from the definitions: the channels, for the
// Transport chapter; the family headers, for the Messages chapter; the pages
// of each system's messages, which follow its chapter; and the structs they
// hold, for an appendix of their own.
interface Layouts {
  readonly channels: string[];
  readonly protocol: string[];
  readonly families: string[];
  // Each page of messages, by name: a system's, and that of a message with a
  // page to itself.
  readonly pages: ReadonlyMap<string, string[]>;
  // Each system's messages by name, for the end of its chapter.
  readonly lists: ReadonlyMap<string, string[]>;
  readonly structs: string[];
}
const protocolRevisions = json<{
  revisions: (Ranged & {
    endian: string;
    cipher: {
      name: string;
      mode: string;
      blockSize: number;
      blockEndian: string;
      keySize: number;
      padded?: string[];
      keyForm?: string;
    };
    transport: {
      base: { name: string; version: string };
      header: Field[];
      constants: {
        name: string;
        value: number;
        stock: number;
        note?: string;
      }[];
    };
  })[];
}>("schema/protocol.json").revisions;
// Revisions of a list that render alike for this season's ranges read as one,
// under the ranges they hold for together.
function rendered<T extends Ranged>(
  revisions: readonly T[],
  season: readonly Range[],
  render: (r: T) => string[],
): { here: Range[]; lines: string[] }[] {
  const out: { here: Range[]; lines: string[] }[] = [];
  for (const { revision, here } of within(revisions, season)) {
    const lines = render(revision);
    const last = out[out.length - 1];
    if (
      last !== undefined &&
      JSON.stringify(last.lines) === JSON.stringify(lines)
    )
      last.here.push(...here);
    else out.push({ here: [...here], lines });
  }
  return out;
}

// The ranges a part of a book holds for, as the site's build picker reads
// them: each range's bounds, from:until, separated by semicolons.
const tagOf = (here: readonly Ranged[]): string => {
  const spans: { from: string; until: string }[] = [];
  for (const r of here) {
    const last = spans[spans.length - 1];
    if (last !== undefined && last.until === r.from)
      last.until = r.until ?? "";
    else spans.push({ from: r.from, until: r.until ?? "" });
  }
  return spans.map((x) => `${x.from}:${x.until}`).join(";");
};
const opened = (here: readonly Ranged[]): string =>
  `<div class="build" data-ranges="${tagOf(here)}">`;

// What a page says at the ranges where nothing on it holds.
const absent = (none: readonly Range[], text: string): string[] =>
  none.length === 0
    ? []
    : [
        "",
        opened(none),
        "",
        `> **In ${spanName(none, ranges)}**`,
        ">",
        `> ${text}`,
        "",
        "</div>",
      ];
// What a message is for, in the first sentence of its note, as HTML.
const purposeOf = (m: (typeof messages)[number]): string =>
  `${firstSentence(noted(m))}.`
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "<code>$1</code>");

// Where each message's layout for a range sits in its book, for the map of
// each range.
const layoutAnchors = new Map<string, string>();
// Which structs each book's appendix lays out, keyed by struct and the book's
// first range.
const structsShown = new Set<string>();
// Which structs each range's view of the appendix shows, keyed by struct and range.
const structShownAt = new Set<string>();
function layoutsParts(season: readonly Range[]): Layouts {
  const channels: string[] = [];
  for (const { here, lines } of rendered(
    channelRevisions,
    season,
    (revision) => [
      "| Channel | Name | Family |",
      "| --- | --- | --- |",
      ...revision.channels.map((c) => `| ${c.id} | ${c.name} | ${c.family} |`),
    ],
  ))
    channels.push(
      "",
      opened(here),
      "",
      `### ${inRanges(here, season)}`,
      "",
      ...lines,
      "",
      "</div>",
    );
  const protocol: string[] = [];
  for (const { here, lines } of rendered(protocolRevisions, season, (r) => [
    `${r.transport.base.name} ${r.transport.base.version} beneath, its own fields in its own byte order; a message's fields are ${r.endian}-endian. ${r.cipher.name} in ${r.cipher.mode} mode over ${r.cipher.blockSize}-byte blocks, each read ${r.cipher.blockEndian}-endian, under a ${r.cipher.keySize}-byte key given ${r.cipher.keyForm === "text" ? "as text" : "in base64"}. ${(r.cipher.padded ?? []).includes("clientToServer") ? "A client pads what it sends to whole blocks." : "Neither end pads."}`,
    "",
    ...table(r.transport.header),
    "",
    "| Constant | Value | Stock ENet | What it is |",
    "| --- | --- | --- | --- |",
    ...r.transport.constants.map(
      (c) => `| ${c.name} | ${c.value} | ${c.stock} | ${cell(c.note ?? "")} |`,
    ),
  ]))
    protocol.push(
      "",
      opened(here),
      "",
      `### ${inRanges(here, season)}`,
      "",
      ...lines,
      "",
      "</div>",
    );
  // The rule for a field present when `remaining` is set leads the family
  // headers only where one of their fields is so present.
  const families: string[] = familyRevisions.some((r) =>
    JSON.stringify(r).includes('"remaining"'),
  )
    ? [
        "",
        "A field present when `remaining` is set is present exactly where the payload has bytes left at that point.",
      ]
    : [];
  for (const { here, lines } of rendered(familyRevisions, season, (revision) =>
    revision.families.flatMap((f) => [
      "",
      `The ${f.name} family:`,
      "",
      ...(f.header.length === 0 ? ["No header."] : table(f.header)),
    ]),
  ))
    families.push(
      "",
      opened(here),
      "",
      `### ${inRanges(here, season)}`,
      ...lines,
      "",
      "</div>",
    );
  const held = new Set<string>();
  const hold = (fields: readonly Field[]): void => {
    for (const f of fields) {
      const name =
        f.type === "struct"
          ? f.struct
          : f.type === "array" && f.items.type === "struct"
            ? f.items.struct
            : undefined;
      if (name !== undefined && !held.has(name)) {
        held.add(name);
        const s = structs.find((x) => x.struct === name);
        for (const r of s?.revisions ?? []) hold(r.fields);
      }
      hold(children(f));
      if (f.type === "array") hold([f.items]);
    }
  };
  const messagePages = new Map<string, string[]>();
  const lists = new Map<string, string[]>();
  for (const system of systems) {
    // In the order the chapter first names them, then the rest by name.
    const prose = readFileSync(join(ROOT, "spec", `${system}.md`), "utf8");
    const at = (name: string): number => {
      const i = prose.indexOf(`\`${name}\``);
      return i < 0 ? Number.MAX_SAFE_INTEGER : i;
    };
    const own = messages
      .filter(
        (m) => m.system === system && within(m.revisions, season).length > 0,
      )
      .sort(
        (a, b) =>
          at(a.message) - at(b.message) || a.message.localeCompare(b.message),
      );
    if (own.length === 0) {
      lists.set(system, []);
      continue;
    }
    const title = titles.get(system) ?? system;
    const shared: string[] = [
      `# ${title}: message layouts`,
      "",
      `Each message of [${title}](${system}.md), with each layout it has across the book's patches. A layout is the message's body, after the header its channel's family puts in front (see [Messages](messages.md)).`,
      ...absent(
        season.filter((r) =>
          own.every((m) => revisionAt(m, r.from) === undefined),
        ),
        "Other ranges of this book have messages of this system, and this one has none.",
      ),
    ];
    const list: string[] = [
      "",
      `Each message below links to its layouts, on [the page of this chapter's layouts](${messagesPage(system)}.md) or a page of its own.`,
      "",
      "<ul>",
    ];
    for (const m of own) {
      const alone = OWN_PAGE.includes(m.message);
      const here = within(m.revisions, season).flatMap((x) => x.here);
      const page = alone ? ownPage(m.message) : messagesPage(system);
      list.push(
        `<li class="build" data-ranges="${tagOf(here)}"><a href="${page}.md#${anchorOf(m.message)}"><code>${m.message}</code></a>: ${purposeOf(m)}</li>`,
      );
      const depth = alone ? "#" : "##";
      const lines: string[] = alone ? [] : shared;
      if (alone) {
        messagePages.set(page, lines);
        shared.push(
          "",
          opened(here),
          "",
          `\`${m.message}\` has [a page of its own](#${anchorOf(m.message)}).`,
          "",
          "</div>",
        );
      } else lines.push("", opened(here), "");
      lines.push(
        `${depth} \`${m.message}\` {#${anchorOf(m.message)}}`,
        ...(alone
          ? absent(
              season.filter((r) => !here.includes(r)),
              "Other ranges of this book have this message, and this one does not.",
            )
          : []),
        ...[noted(m)].filter((n) => n !== "").flatMap((n) => ["", n]),
        "",
        `[Definition](${repo}schema/messages/${m.file}).`,
      );
      // Neighbouring revisions that lay the body out alike, and differ only in
      // how the message is numbered or carried, share one layout.
      const groups: { revisions: MessageRevision[]; here: Range[] }[] = [];
      let last = "";
      for (const { revision: r, here: rs } of within(m.revisions, season)) {
        hold(r.fields);
        const body = JSON.stringify([noted(r), layoutTable(r)]);
        const open = groups[groups.length - 1];
        if (open !== undefined && body === last) {
          open.revisions.push(r);
          open.here.push(...rs);
        } else groups.push({ revisions: [r], here: [...rs] });
        last = body;
      }
      for (const { revisions: rs, here } of groups) {
        const r = rs[0] as MessageRevision;
        const anchor = `${anchorOf(m.message)}-${slug((here[0] ?? r).from)}`;
        for (const x of here)
          layoutAnchors.set(`${m.message}@${x.from}`, anchor);
        lines.push(
          "",
          opened(here),
          "",
          `${depth}# ${inRanges(here, season)} {#${anchor}}`,
          "",
          ...carriage(rs, season),
          ...[noted(r)].filter((n) => n !== "").flatMap((n) => ["", n]),
          "",
          ...layoutTable(r),
          ...vectorLinks(
            vectors
              .filter(
                (v) =>
                  v.message === m.message &&
                  v.version !== undefined &&
                  rs.some((x) => covers(x, v.version as string)) &&
                  season.some((x) => covers(x, v.version as string)),
              )
              .sort((a, b) =>
                compare(a.version as string, b.version as string),
              ),
            season,
          ),
          "",
          "</div>",
        );
      }
      if (!alone) lines.push("", "</div>");
    }
    list.push("</ul>");
    messagePages.set(messagesPage(system), shared);
    lists.set(system, list);
  }
  const structLines: string[] = [
    "# Structs {#appendix-structs}",
    "",
    "The groups of fields messages hold, each with the layout it has across the book's patches.",
  ];
  // A struct is shown at a range where a message the range has holds it,
  // directly or through another struct, and, where no message holds it, at
  // the ranges it exists in if the chapters name it.
  const named = chapters
    .map((c) => readFileSync(join(ROOT, "spec", `${c}.md`), "utf8"))
    .join("\n");
  const heldAt = new Map<string, Set<string>>();
  for (const r of season) {
    const here = new Set<string>();
    const walk = (fields: readonly Field[]): void => {
      for (const f of fields) {
        const name =
          f.type === "struct"
            ? f.struct
            : f.type === "array" && f.items.type === "struct"
              ? f.items.struct
              : undefined;
        if (name !== undefined && !here.has(name)) {
          here.add(name);
          const sr = structs
            .find((x) => x.struct === name)
            ?.revisions.find((x) => covers(x, r.from));
          if (sr !== undefined) walk(sr.fields);
        }
        walk(children(f));
        if (f.type === "array") walk([f.items]);
      }
    };
    for (const m of messages) {
      const mr = m.revisions.find((x) => covers(x, r.from));
      if (mr !== undefined) walk(mr.fields);
    }
    heldAt.set(r.from, here);
  }
  const shownStructs = [
    ...new Set([
      ...held,
      ...structs
        .map((x) => x.struct)
        .filter(
          (x) => named.includes(`\`${x}\``) || named.includes(`/${x}.json`),
        ),
    ]),
  ].sort();
  for (const name of shownStructs) {
    const s = structs.find((x) => x.struct === name);
    if (s === undefined) continue;
    const anyHeld = season.some((r) => heldAt.get(r.from)?.has(name));
    const layouts = within(s.revisions, season)
      .map(({ revision, here }) => ({
        revision,
        here: here.filter(
          (r) =>
            heldAt.get(r.from)?.has(name) || (!held.has(name) && !anyHeld),
        ),
      }))
      .filter((x) => x.here.length > 0);
    if (layouts.length === 0) continue;
    structsShown.add(`${name}@${season[0]?.from ?? ""}`);
    for (const r of layouts.flatMap((x) => x.here))
      structShownAt.add(`${name}@${r.from}`);
    // The picker shows a struct, and each of its layouts, only at the ranges
    // that have it.
    const all = layouts.flatMap((x) => x.here);
    structLines.push(
      "",
      opened(all),
      "",
      `## \`${name}\` {#${structAnchor(name)}}`,
      ...[noted(s)].filter((n) => n !== "").flatMap((n) => ["", n]),
      "",
      `[Definition](${repo}schema/types/${s.file}).`,
      "",
      "</div>",
    );
    for (const { revision, here } of layouts)
      structLines.push(
        "",
        opened(here),
        "",
        `### ${inRanges(here, season)}`,
        // A layout's own note, as a message's layout shows it.
        ...[noted(revision)].filter((n) => n !== "").flatMap((n) => ["", n]),
        "",
        ...table(revision.fields),
        ...vectorLinks(
          vectors.filter(
            (v) =>
              v.struct === name &&
              v.version !== undefined &&
              covers(revision, v.version) &&
              season.some((x) => covers(x, v.version as string)),
          ),
          season,
        ),
        "",
        "</div>",
      );
  }
  return {
    channels,
    protocol,
    families,
    pages: messagePages,
    lists,
    structs: structLines,
  };
}

// 2. What differs between two ranges.
//
// Fields are compared by where they sit: the path of names that leads to each.
// A field whose name changes reads as one removed and one added.
interface Flat {
  readonly path: string;
  readonly type: string;
  readonly present: string;
  readonly values: string;
  readonly bits: readonly { name: string; at: number; width: number }[];
}
function flatten(fields: readonly Field[], prefix = ""): Flat[] {
  return fields.flatMap((f) => {
    const path = `${prefix}${f.name}`;
    let at = 0;
    const own: Flat = {
      path,
      type: typeOf(f, (s) => s),
      present: presence(f.present),
      values: Object.entries(f.values ?? {})
        .map(([k, v]) => `${k} ${v.name}`)
        .join(", "),
      bits: runs(f).map((b) => {
        const placed = { name: b.name, at, width: b.width };
        at += b.width;
        return placed;
      }),
    };
    const inner = children(f);
    return [
      own,
      ...flatten(inner, f.type === "array" ? `${path}[].` : `${path}.`),
    ];
  });
}
const withoutNotes = (v: unknown): unknown =>
  JSON.parse(
    JSON.stringify(v, (k, x: unknown) => (k === "note" ? undefined : x)),
  );
const same = (a: unknown, b: unknown): boolean =>
  JSON.stringify(a) === JSON.stringify(b);

// The differences between two field lists, one line each.
// P names the earlier range and C the later.
function fieldChanges(
  before: readonly Field[],
  after: readonly Field[],
  P: string,
  C: string,
): string[] {
  const a = flatten(before);
  const b = flatten(after);
  const old = new Map(a.map((f) => [f.path, f]));
  const now = new Map(b.map((f) => [f.path, f]));
  const out: string[] = [];
  // A field inside one that comes or goes with it is said with its root.
  const under = (path: string, roots: ReadonlySet<string>): boolean =>
    [...roots].some(
      (r) =>
        r !== path && (path.startsWith(`${r}.`) || path.startsWith(`${r}[]`)),
    );
  const came = new Set(b.filter((f) => !old.has(f.path)).map((f) => f.path));
  const went = new Set(a.filter((f) => !now.has(f.path)).map((f) => f.path));
  for (const f of b) {
    const was = old.get(f.path);
    if (was === undefined && under(f.path, came)) continue;
    if (was === undefined) {
      const after = b[b.indexOf(f) - 1];
      out.push(
        `\`${f.path}\` is in ${C} (${f.type})${after === undefined ? " at the start" : `, after \`${after.path}\``}, and not in ${P}.`,
      );
      continue;
    }
    if (was.type !== f.type)
      out.push(`\`${f.path}\` is ${was.type} in ${P} and ${f.type} in ${C}.`);
    if (was.present !== f.present)
      out.push(
        `\`${f.path}\` is ${was.present === "" ? "always present" : `present when ${was.present}`} in ${P}, and ${f.present === "" ? "always present" : `present when ${f.present}`} in ${C}.`,
      );
    if (was.values !== f.values) {
      const list = (v: string): string[] => (v === "" ? [] : v.split(", "));
      const gone = list(was.values).filter((v) => !list(f.values).includes(v));
      const come = list(f.values).filter((v) => !list(was.values).includes(v));
      if (come.length > 0)
        out.push(
          `\`${f.path}\` takes ${come.join(", ")} in ${C} and not in ${P}.`,
        );
      if (gone.length > 0)
        out.push(
          `\`${f.path}\` takes ${gone.join(", ")} in ${P} and not in ${C}.`,
        );
    }
    const bitsWere = new Map(was.bits.map((x) => [x.name, x]));
    const bitsNow = new Map(f.bits.map((x) => [x.name, x]));
    // A bit that keeps its place under another name is renamed, not moved.
    const renamed = new Set<string>();
    for (const x of f.bits) {
      const y = was.bits.find(
        (b) => b.at === x.at && b.width === x.width && !bitsNow.has(b.name),
      );
      if (!bitsWere.has(x.name) && y !== undefined) {
        out.push(
          `\`${f.path}\` names bit ${x.at} \`${y.name}\` in ${P} and \`${x.name}\` in ${C}.`,
        );
        renamed.add(x.name).add(y.name);
      }
    }
    for (const x of f.bits) {
      if (renamed.has(x.name)) continue;
      const y = bitsWere.get(x.name);
      if (y === undefined)
        out.push(
          `\`${f.path}\` has \`${x.name}\` at bit ${x.at} in ${C}, and not in ${P}.`,
        );
      else if (y.at !== x.at || y.width !== x.width)
        out.push(
          `\`${f.path}.${x.name}\` is at bit ${y.at}${y.width === x.width ? "" : `, ${y.width} bits wide,`} in ${P} and at bit ${x.at}${y.width === x.width ? "" : `, ${x.width} bits wide,`} in ${C}.`,
        );
    }
    for (const y of was.bits)
      if (!bitsNow.has(y.name) && !renamed.has(y.name))
        out.push(
          `\`${f.path}\` has \`${y.name}\` at bit ${y.at} in ${P}, and not in ${C}.`,
        );
  }
  for (const f of a)
    if (!now.has(f.path) && !under(f.path, went))
      out.push(`\`${f.path}\` is in ${P} and not in ${C}.`);
  const kept = (list: Flat[], other: Map<string, Flat>): string[] =>
    list.filter((f) => other.has(f.path)).map((f) => f.path);
  if (out.length === 0 && !same(kept(a, now), kept(b, old)))
    out.push(`The same fields come in another order in ${C}.`);
  return out;
}

// Every note a revision gives, by the path of what it describes: "" for the
// layout itself.
function notesByPath(r: {
  note?: string;
  fields: readonly Field[];
}): Map<string, string> {
  const out = new Map<string, string>([["", noted(r)]]);
  const walk = (fields: readonly Field[], prefix: string): void => {
    for (const f of fields) {
      const path = `${prefix}${f.name}`;
      out.set(path, noted(f));
      for (const b of runs(f)) out.set(`${path}.${b.name}`, noted(b));
      walk(children(f), `${path}${f.type === "array" ? "[]" : ""}.`);
    }
  };
  walk(r.fields, "");
  return out;
}

interface Changed {
  readonly name: string;
  readonly lines: readonly string[];
}

// Whether a range lacks a message that the nearest ranges on both sides of
// the run of ranges lacking it define: a gap in what is recorded.
const gapAt = (m: (typeof messages)[number], i: number): boolean => {
  const has = (k: number): boolean => {
    const r = ranges[k];
    return r !== undefined && revisionAt(m, r.from) !== undefined;
  };
  if (i < 0 || i >= ranges.length || has(i)) return false;
  let before = i - 1;
  while (before >= 0 && !has(before)) before -= 1;
  let after = i + 1;
  while (after < ranges.length && !has(after)) after += 1;
  return before >= 0 && after < ranges.length;
};

// Commands that move together: a run of messages on one channel whose
// commands all shift by the same amount, as a renumbering moves them.
function shifts(
  moved: readonly { link: string; channel: string; a: number; b: number }[],
): string[] {
  const sorted = [...moved].sort(
    (x, y) => x.channel.localeCompare(y.channel) || x.a - y.a,
  );
  const runs: (typeof sorted)[] = [];
  for (const m of sorted) {
    const run = runs[runs.length - 1];
    const last = run?.[run.length - 1];
    if (
      run !== undefined &&
      last !== undefined &&
      last.channel === m.channel &&
      last.b - last.a === m.b - m.a
    )
      run.push(m);
    else runs.push([m]);
  }
  const span = (lo: number, hi: number): string =>
    lo === hi ? `${lo}` : `${lo}–${hi}`;
  return runs.map((run) => {
    const first = run[0] as (typeof run)[number];
    const last = run[run.length - 1] as (typeof run)[number];
    return `| ${first.channel} | ${span(first.a, last.a)} | ${span(first.b, last.b)} | ${run.map((m) => m.link).join(", ")} |`;
  });
}

function changesPart(prev: Range, range: Range): string[] {
  const i = ranges.indexOf(range);
  const P = rangeName(prev);
  const C = rangeName(range);
  const lines = [
    `### Against ${P}`,
    "",
    `Where a build from ${span(range)} differs from one from ${span(prev)}. Anything not named here is the same in both.`,
  ];
  const section = (title: string, body: readonly string[]): void => {
    if (body.length > 0) lines.push("", `#### ${title}`, "", ...body);
  };

  // The header, the channels and the families.
  const header: string[] = [];
  for (const [file, what] of [
    ["schema/protocol.json", "packet header differs"],
    ["schema/families.json", "families differ"],
  ] as const) {
    const revs = json<{ revisions: Ranged[] }>(file).revisions;
    const a = revs.find((r) => covers(r, prev.from));
    const b = revs.find((r) => covers(r, range.from));
    if (a !== b)
      header.push(
        `- The ${what}: see [${file.split("/")[1]}](${repo}${file}).`,
      );
  }
  const ids = (cs: readonly Channel[]): Map<string, Channel> =>
    new Map(cs.map((c) => [c.name, c]));
  const was = ids(prev.channels);
  const now = ids(range.channels);
  for (const c of range.channels) {
    const w = was.get(c.name);
    if (w === undefined)
      header.push(
        `- Channel ${c.id}, ${c.name}, in the ${c.family} family, is in ${C} and not in ${P}.`,
      );
    else if (w.id !== c.id || w.family !== c.family)
      header.push(
        `- Channel ${c.name} is ${w.id} in the ${w.family} family in ${P}, and ${c.id} in the ${c.family} family in ${C}.`,
      );
  }
  for (const c of prev.channels)
    if (!now.has(c.name))
      header.push(`- Channel ${c.id}, ${c.name}, is in ${P} and not in ${C}.`);
  section("Transport", header);

  // The messages.
  const added: string[] = [];
  const removed: string[] = [];
  const changed: Changed[] = [];
  const notesOnly: string[] = [];
  const noteLines: string[] = [];
  const unrecorded: string[] = [];
  const again: string[] = [];
  const renumbered: { link: string; channel: string; a: number; b: number }[] =
    [];
  // A message this book holds links to its section; one only another
  // season's book holds, to its definition.
  const inBook = new Set(
    messages
      .filter((m) => within(m.revisions, seasonRanges(range)).length > 0)
      .map((m) => m.file),
  );
  // A patch is shown only at its own range, so a message the range lacks is
  // named without a link: its section is hidden there.
  const hereFiles = new Set(
    messages
      .filter((m) => revisionAt(m, range.from) !== undefined)
      .map((m) => m.file),
  );
  const def = (file: string, name: string): string =>
    !inBook.has(file)
      ? `[\`${name}\`](${repo}schema/messages/${file})`
      : hereFiles.has(file)
        ? `[\`${name}\`](#${anchorOf(name)})`
        : `\`${name}\``;
  for (const m of messages) {
    let a = revisionAt(m, prev.from);
    let PA = P;
    const b = revisionAt(m, range.from);
    if (a === b) continue;
    // A message the range before did not record is measured from the
    // nearest range before that does.
    if (a === undefined && b !== undefined && gapAt(m, i - 1)) {
      again.push(def(m.file, m.message));
      for (let k = i - 2; k >= 0 && a === undefined; k -= 1) {
        a = revisionAt(m, ranges[k]?.from ?? "");
        // The lines below name the range compared, the last that holds it.
        if (a !== undefined) PA = rangeName(ranges[k] as Range);
      }
      if (a === b) continue;
    }
    if (b === undefined && a !== undefined && gapAt(m, i)) {
      unrecorded.push(def(m.file, m.message));
      continue;
    }
    if (a === undefined && b !== undefined) {
      added.push(
        `| ${def(m.file, m.message)} | ${by(b)} | ${b.command} on ${b.channel} | ${cell(firstSentence(m.note))} |`,
      );
      continue;
    }
    if (b === undefined && a !== undefined) {
      removed.push(
        `| ${def(m.file, m.message)} | ${by(a)} | ${a.command} on ${a.channel} |`,
      );
      continue;
    }
    if (a === undefined || b === undefined) continue;
    const strip = (r: typeof a): unknown =>
      withoutNotes({ ...r, from: undefined, until: undefined });
    if (same(strip(a), strip(b))) {
      if (!same({ ...a, from: 0, until: 0 }, { ...b, from: 0, until: 0 }))
        notesOnly.push(def(m.file, m.message));
      // What each changed note says now, and said before.
      const was = notesByPath(a);
      for (const [path, note] of notesByPath(b))
        if (was.get(path) !== note)
          noteLines.push(
            `- ${def(m.file, m.message)}, ${path === "" ? "its layout" : `\`${path}\``}: ${note === "" ? "no note" : `“${note}”`}, where ${PA} has ${(was.get(path) ?? "") === "" ? "none" : `“${was.get(path)}”`}`,
          );
      for (const [path, note] of was)
        if (!notesByPath(b).has(path) && note !== "")
          noteLines.push(
            `- ${def(m.file, m.message)}, \`${path}\`: no note, where ${PA} has “${note}”`,
          );
      continue;
    }
    if (
      PA === P &&
      a.command !== b.command &&
      same(strip(a), strip({ ...b, command: a.command }))
    ) {
      renumbered.push({
        link: def(m.file, m.message),
        channel: b.channel,
        a: a.command,
        b: b.command,
      });
      continue;
    }
    const out: string[] = [];
    if (a.command !== b.command)
      out.push(
        `Its command is ${a.command} in ${PA} and ${b.command} in ${C}.`,
      );
    if (a.channel !== b.channel)
      out.push(
        `It travels on ${a.channel} in ${PA} and ${b.channel} in ${C}.`,
      );
    if (a.direction !== b.direction)
      out.push(`The ${by(a)} sends it in ${PA}, and the ${by(b)} in ${C}.`);
    if (a.reliability !== b.reliability)
      out.push(
        `It is sent ${a.reliability} in ${PA} and ${b.reliability} in ${C}.`,
      );
    if (!same(a.alsoOn ?? [], b.alsoOn ?? []))
      out.push("The other channels it may come on change.");
    // A body that gains or loses selectors is another layout throughout.
    if ((a.selectors === undefined) !== (b.selectors === undefined))
      out.push(
        `Its body has selectors in ${b.selectors === undefined ? PA : C} and none in ${b.selectors === undefined ? C : PA}: every field is laid out anew.`,
      );
    else out.push(...fieldChanges(a.fields, b.fields, PA, C));
    if (out.length === 0) out.push("Its layout changes in a detail.");
    const backing = vectorsIn(range).filter((v) => v.message === m.message);
    changed.push({
      name: `${def(m.file, m.message)}${
        backing.length === 0
          ? ""
          : ` (vectors: ${backing
              .map(
                (v) =>
                  `[${v.path
                    .split("/")
                    .pop()
                    ?.replace(/\.json$/, "")}](${repo}${v.path})`,
              )
              .join(", ")})`
      }`,
      lines: out,
    });
  }
  section(
    `In ${C}, not in ${P}`,
    added.length === 0
      ? []
      : [
          "| Message | Sent by | Command | What it does |",
          "| --- | --- | --- | --- |",
          ...added,
        ],
  );
  section(
    `In ${P}, not in ${C}`,
    removed.length === 0
      ? []
      : [
          "| Message | Sent by | Command it had |",
          "| --- | --- | --- |",
          ...removed,
        ],
  );
  section(
    "Not recorded",
    unrecorded.length === 0
      ? []
      : [
          `The nearest ranges on either side of ${C} that define these both do, and ${C} does not: the specification says nothing of whether a build in it sends or takes them, rather than that it does not. ${unrecorded.join(", ")}.`,
        ],
  );
  section(
    "Recorded again",
    again.length === 0
      ? []
      : [
          `${P} does not record these, and the nearest ranges on either side of it that define them both do: ${again.join(", ")}. Where they differ from the nearest range before that does, they are under the layouts that differ.`,
        ],
  );
  section(
    "Commands",
    renumbered.length === 0
      ? []
      : [
          "These differ only in their command. Each row is a run of commands moved by the same amount:",
          "",
          `| Channel | ${P} | ${C} | Messages |`,
          "| --- | --- | --- | --- |",
          ...shifts(renumbered),
        ],
  );
  section(
    "Laid out differently",
    changed.flatMap((c) => [`- ${c.name}`, ...c.lines.map((l) => `  - ${l}`)]),
  );

  // Structs that change between the two.
  const structLines: string[] = [];
  for (const s of structs) {
    const a = structAt(s, prev.from);
    const b = structAt(s, range.from);
    if (a === b) continue;
    // The patch shows only at its range, so a struct the appendix hides there
    // is named without a link.
    const name = !structsShown.has(
      `${s.struct}@${seasonRanges(range)[0]?.from ?? ""}`,
    )
      ? `[\`${s.struct}\`](${repo}schema/types/${s.file})`
      : structShownAt.has(`${s.struct}@${range.from}`)
        ? `[\`${s.struct}\`](#${structAnchor(s.struct)})`
        : `\`${s.struct}\``;
    if (a === undefined)
      structLines.push(`- ${name} is in ${C} and not in ${P}.`);
    else if (b === undefined)
      structLines.push(`- ${name} is in ${P} and not in ${C}.`);
    else if (!same(withoutNotes(a), withoutNotes(b)))
      structLines.push(
        `- ${name}`,
        ...fieldChanges(a, b, P, C).map((l) => `  - ${l}`),
      );
  }
  section("Structs", structLines);

  // The passages of the chapters that hold for one of the two and not the
  // other.
  // Quoted here, a passage's links to the repository point at it whole.
  const quote = (t: string): string =>
    cell(
      t
        .replace(/\s+/g, " ")
        .replace(
          /\]\(\.\.\/([^)]+)\)/g,
          (_, path: string) => `](${repo}${path})`,
        ),
    );
  // Each passage is named by its first unit (a sentence, a heading or a table
  // row) that the chapter does not hold on the other side of the edge, in
  // words: a heading as the section, a row by its first cell and the section
  // its table is in. A passage whose every unit holds there too is not listed.
  const heldAt = new Map<string, Set<string>>();
  const held = (chapter: string, r: Range): Set<string> => {
    const k = `${chapter}@${r.from}`;
    let s = heldAt.get(k);
    if (s === undefined) {
      s = new Set(heldUnits(chapter, r).map((u) => `${u.kind}:${u.text}`));
      heldAt.set(k, s);
    }
    return s;
  };
  const passageLines: string[] = [];
  for (const chapter of chapters)
    for (const p of passagesOf(chapter)) {
      const is = holdsFor(p, range);
      if (holdsFor(p, prev) === is) continue;
      const units = unitsOf(p.body);
      const there = held(chapter, is ? prev : range);
      const k = units.findIndex((u) => !there.has(`${u.kind}:${u.text}`));
      const u = units[k];
      if (u === undefined) continue;
      const section =
        units
          .slice(0, k)
          .reverse()
          .find((x) => x.kind === "heading")?.text ?? sectionOf(p);
      const named =
        u.kind === "heading"
          ? `the section “${u.text}”`
          : u.kind === "head"
            ? `the table under “${section}”`
            : u.kind === "row"
              ? `the row for “${u.text.split(" | ")[0] ?? ""}” in the table under “${section}”, reading ${u.text
                  .split(" | ")
                  .slice(1)
                  .map((c) => `“${c}”`)
                  .join(", ")}`
              : k > 0
                ? `… ${u.text}`
                : u.text;
      // A passage that no longer holds can link to a section that shows only
      // on the other side, so its links name the chapter alone.
      const shown = is
        ? named
        : named.replace(/\]\(([a-z-]+\.md)#[a-z0-9-]+\)/g, "]($1)");
      passageLines.push(
        `- In the [${chapter}](${chapter}.md) chapter, a passage holds for ${is ? C : P} and not ${is ? P : C}: ${quote(shown)}`,
      );
    }
  // Two passages that take each other's place and are named alike are one
  // line, saying that what they name changed.
  const lead = (from: string, to: string): string =>
    ` a passage holds for ${from} and not ${to}: `;
  const named = new Set(passageLines);
  section(
    "Chapters",
    passageLines.flatMap((l) => {
      if (l.includes(lead(C, P)))
        return named.has(l.replace(lead(C, P), lead(P, C)))
          ? [`${l.replace(lead(C, P), " ")} differs between ${P} and ${C}.`]
          : [l];
      return named.has(l.replace(lead(P, C), lead(C, P))) ? [] : [l];
    }),
  );

  section(
    "Only notes",
    notesOnly.length === 0
      ? []
      : [
          `These read the same on the wire, and only their notes change. What each says in ${C}:`,
          "",
          ...noteLines,
        ],
  );
  if (lines.length === 3) lines.push("", "Nothing differs on the wire.");
  return lines;
}

// 3. Each range of a season: its builds, its checks, what the specification
// leaves unrecorded there, and how it differs from the range before it.
const seasonRanges = (r: Ranged): Range[] =>
  ranges.filter((x) => seasonOf(x) === seasonOf(r));

function patchesPart(season: readonly Range[]): string[] {
  const lines = [
    "# Patches {#appendix-patches}",
    "",
    "What is particular to each patch this book covers: the builds it shipped, the live checks that ran on them, every message it carries, what the specification leaves unrecorded there, and how it differs from the patch before it. Where builds of two patches are held to the same facts, they share a section.",
  ];
  // Messages the chapters name that no build of this book has, said once.
  const prose = chapters
    .map((c) => readFileSync(join(ROOT, "spec", `${c}.md`), "utf8"))
    .join("\n");
  const mentioned = new Set(
    [...prose.matchAll(/`([A-Z][A-Za-z0-9]*)`/g)].map((m) => m[1]),
  );
  const never = messages
    .filter(
      (m) =>
        mentioned.has(m.message) && within(m.revisions, season).length === 0,
    )
    .sort((a, b) => a.message.localeCompare(b.message));
  if (never.length > 0)
    lines.push(
      "",
      `No build of this book has these, though the chapters name them, so what the chapters say of them says nothing of this book: ${never.map((m) => `[\`${m.message}\`](${repo}schema/messages/${m.file})`).join(", ")}.`,
    );
  for (const range of season) {
    const i = ranges.indexOf(range);
    const prev = ranges[i - 1];
    const ran = results.filter((r) => covers(range, r.build));
    const lacks = messages.filter((m) => gapAt(m, i));
    // What the chapters say to this range: each without the passages that
    // hold for other ranges.
    const told = chapters
      .map((c) =>
        passagesOf(c)
          .filter((p) => !holdsFor(p, range))
          .reduce(
            (text, p) => text.replace(p.whole, ""),
            readFileSync(join(ROOT, "spec", `${c}.md`), "utf8"),
          ),
      )
      .join("\n");
    const named = new Set(
      [...told.matchAll(/`([A-Z][A-Za-z0-9]*)`/g)].map((m) => m[1]),
    );
    const absent = messages.filter(
      (m) =>
        named.has(m.message) &&
        revisionAt(m, range.from) === undefined &&
        within(m.revisions, season).length > 0,
    );
    const list = (ms: readonly (typeof messages)[number][]): string =>
      ms
        .map((m) =>
          within(m.revisions, season).length === 0
            ? `[\`${m.message}\`](${repo}schema/messages/${m.file})`
            : revisionAt(m, range.from) !== undefined
              ? `[\`${m.message}\`](#${anchorOf(m.message)})`
              : // its section is hidden at this range, where the patch shows
                `\`${m.message}\``,
        )
        .join(", ");
    if (season.indexOf(range) > 0) lines.push("", "</div>");
    lines.push(
      "",
      opened([range]),
      "",
      `## ${rangeName(range)} {#${rangeAnchor(range)}}`,
      "",
      `Client builds from ${span(range)}. Patch notes: ${patchesOf(range)
        .map((p) => `[V${p.name}](${p.url})`)
        .join(", ")}.`,
      "",
      ...(ran.length === 0
        ? ["No build in this range has been checked against a live client."]
        : [
            "| Build checked | Passed | Failed | Skipped | Commit | Date |",
            "| --- | --- | --- | --- | --- | --- |",
            ...ran.map((r) => {
              const n = (o: string): number =>
                r.checks.filter((c) => c.outcome === o).length;
              return `| [${r.build}](${repo}${RESULTS}/${slug(r.build)}.json) | ${n("passed")} | ${n("failed")} | ${n("skipped")} | ${r.commit.slice(0, 7)} | ${r.date} |`;
            }),
          ]),
    );
    if (lacks.length > 0)
      lines.push(
        "",
        `The nearest ranges on either side of this one that define these both do, and this one does not; the specification says nothing of whether a build in it sends or takes them: ${list(lacks)}.`,
      );
    if (absent.length > 0)
      lines.push(
        "",
        `Other ranges of this book have these, and this one does not, so what the chapters say of them says nothing of it: ${list(absent)}.`,
      );
    // Every message this range carries, with where its layout is.
    const carriedHere = messages
      .map((m) => ({ m, r: revisionAt(m, range.from) }))
      .filter(
        (x): x is { m: (typeof messages)[number]; r: MessageRevision } =>
          x.r !== undefined,
      )
      .sort((a, b) => a.m.message.localeCompare(b.m.message));
    if (carriedHere.length > 0)
      lines.push(
        "",
        `<details><summary>Every message of this range (${carriedHere.length})</summary>`,
        "",
        "| Message | Command |",
        "| --- | --- |",
        ...carriedHere.map(({ m, r }) => {
          const at = layoutAnchors.get(`${m.message}@${range.from}`);
          const name = `\`${m.message}\``;
          return `| ${at === undefined ? name : `[${name}](#${at})`} | ${r.command} |`;
        }),
        "",
        "</details>",
      );
    // A range is set against the one before it in the same book; the first of
    // a season stands on its own, since the season before has a book of its
    // own.
    if (prev !== undefined && seasonOf(prev) === seasonOf(range))
      lines.push("", ...changesPart(prev, range));
  }
  if (season.length > 0) lines.push("", "</div>");
  return lines;
}

// 4. Every message of a season by name, and the season's ranges for the book's
// opening.
function indexPart(season: readonly Range[]): string[] {
  const own = messages
    .filter((m) => within(m.revisions, season).length > 0)
    .sort((a, b) => a.message.localeCompare(b.message));
  // Each message is a line of its own, which the picker shows only at the
  // ranges that have it.
  return [
    "# Index of messages {#appendix-index}",
    "",
    "Each message of this book: who sends it, its system, and the ranges that have it.",
    ...own.flatMap((m) => {
      const here = season.filter((r) => revisionAt(m, r.from) !== undefined);
      return [
        "",
        opened(here),
        "",
        `[\`${m.message}\`](#${anchorOf(m.message)}): ${((who) => (who === "both" ? "sent by either side" : `sent by the ${who}`))(by(m.revisions.find((r) => within([r], season).length > 0)))}, ${m.system}, in ${spanName(here, ranges)}.`,
        "",
        "</div>",
      ];
    }),
  ];
}
// A book's patches, one line each. Each links to that patch's section of the
// appendix, which shows only at its own range, so each line carries its range
// and the picker shows it only there ("Every build" shows them all).
const patchRows = (season: readonly Range[]): string[] =>
  season.flatMap((r) => [
    "",
    opened([r]),
    "",
    `- [${rangeName(r)}](#${rangeAnchor(r)}): ${r.until === undefined ? `builds from ${r.from} on` : `builds ${r.from} up to ${r.until}`}; patch notes ${
      patchesOf(r)
        .map((p) => `[V${p.name}](${p.url})`)
        .join(", ") || "none"
    }; builds checked: ${results.filter((x) => covers(r, x.build)).length}.`,
    "",
    "</div>",
  ]);
function aboutPart(season: readonly Range[]): string[] {
  const first = season[0];
  const last = season[season.length - 1];
  return [
    "The pages open on the last patch of the book. The picker in the bar shows another one, or every build at once.",
    "",
    `This book covers client builds from ${first?.from ?? ""} up to, not including, ${last?.until ?? "the end"}, in ${season.length === 1 ? "one range" : `${season.length} ranges`}. Every build in a range is held to the same facts.`,
    "",
    ...patchRows(season),
    "",
    "What the chapters say of a message says nothing of a patch that has no layout for it. A message the chapters name with a link is one the ranges that text holds for have; one named without a link is one they do not have. The [index of messages](#appendix-index) finds any message, and [the appendix on patches](#appendix-patches) gives each patch's checks, every message it carries, and how it differs from the one before it.",
  ];
}

const held = seasons.filter((s) => ranges.some((r) => seasonOf(r) === s));
for (const s of held) {
  const own = ranges.filter((r) => seasonOf(r) === s);
  put(`${s.folder}/about.md`, aboutPart(own));
  const layouts = layoutsParts(own);
  put(`${s.folder}/channels.md`, layouts.channels);
  put(`${s.folder}/protocol.md`, layouts.protocol);
  put(`${s.folder}/families.md`, layouts.families);
  put(`${s.folder}/structs.md`, layouts.structs);
  put(`${s.folder}/recipes.md`, recipesPart(own));
  for (const [page, lines] of layouts.pages)
    put(`${s.folder}/messages/${page}.md`, lines);
  for (const [system, lines] of layouts.lists)
    put(`${s.folder}/lists/${system}.md`, lines);
  put(`${s.folder}/patches.md`, patchesPart(own));
  put(`${s.folder}/index.md`, indexPart(own));
}

rmSync(SITE, { recursive: true, force: true });
for (const [path, text] of pages) {
  const full = join(SITE, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
}
// The books are put together from the parts at once, so the parts never stand
// without them.
const books = Bun.spawnSync(
  ["bun", join(ROOT, "scripts/book.ts"), ...process.argv.slice(2)],
  { stdout: "inherit", stderr: "inherit" },
);
if (books.exitCode !== 0) process.exit(books.exitCode);
console.log(
  `wrote the parts of ${held.length} books, over ${ranges.length} ranges, to dist/parts`,
);

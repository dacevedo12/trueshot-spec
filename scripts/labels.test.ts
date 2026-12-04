// Holds the books' range labels to the ranges they are shown at: every label
// names each range it heads, every command table has a row naming each range
// its layout is shown at, and every struct a message holds at a range has a
// layout there for the structs appendix to show.

import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compare, covers, ranges as coveredRanges } from "./schema.ts";
import type { Ranged } from "./schema.ts";
import { seasonOf, seasons } from "./seasons.ts";
import { messages, rangeName, spanName } from "./tables.ts";

const ROOT = join(import.meta.dir, "..");
const ranges = coveredRanges();
const bySeason = seasons
  .map((s) => ranges.filter((r) => seasonOf(r) === s))
  .filter((own) => own.length > 0);

// What a label names: each of its comma-separated parts is one build or
// patch, or two joined by a dash, and names a range whose first build falls
// from the one to the other. A patch (two parts) stands for every build in it.
const key = (bound: string, build: string): string =>
  bound.split(".").length === 4
    ? build
    : build.split(".").slice(0, 2).join(".");
const later = (a: string, b: string): number =>
  compare(
    a.split(".").length === 2 ? `${a}.0.0` : a,
    b.split(".").length === 2 ? `${b}.0.0` : b,
  );
function names(label: string, r: Ranged): boolean {
  return label.split(", ").some((part) => {
    const upTo = / up to (\S+)$/.exec(part)?.[1];
    const bare = part.replace(/ (on|up to \S+)$/, "");
    const [from = "", to = from] = bare.split("–");
    const at = (bound: string): string => key(bound, r.from);
    const end = part.endsWith(" on")
      ? true
      : upTo !== undefined
        ? compare(r.from, upTo) < 0
        : later(at(to), to) <= 0;
    return later(at(from), from) >= 0 && end;
  });
}

describe("range labels", () => {
  test("a label for a run of ranges names each of them, and no other", () => {
    const wrong: string[] = [];
    for (const own of bySeason)
      for (let i = 0; i < own.length; i++)
        for (let j = i; j < own.length; j++) {
          const run = own.slice(i, j + 1);
          const label = spanName(run, ranges);
          for (const r of own)
            if (names(label, r) !== run.includes(r))
              wrong.push(
                `"${label}" ${run.includes(r) ? "leaves out" : "names"} ${rangeName(r)}`,
              );
        }
    expect(wrong.slice(0, 20)).toEqual([]);
  });

  test("a command table has a row naming each range its layout is shown at", () => {
    const wrong: string[] = [];
    for (const own of bySeason)
      for (const m of messages)
        for (const r of m.revisions) {
          const here = own.filter((x) => covers(r, x.from));
          if (here.length === 0) continue;
          const label = spanName(here, ranges);
          for (const x of here)
            if (!names(label, x))
              wrong.push(
                `${m.message} from ${r.from}: "${label}" leaves out ${rangeName(x)}`,
              );
        }
    expect(wrong.slice(0, 20)).toEqual([]);
  });
});

interface Field {
  readonly type?: string;
  readonly struct?: string;
  readonly fields?: readonly Field[];
  readonly items?: Field;
}
interface Revision extends Ranged {
  readonly fields?: readonly Field[];
}
const structsIn = (fields: readonly Field[] = []): string[] =>
  fields.flatMap((f) => [
    ...(f.struct === undefined ? [] : [f.struct]),
    ...structsIn(f.fields),
    ...(f.items === undefined ? [] : structsIn([f.items])),
  ]);
const structs = new Map(
  readdirSync(join(ROOT, "schema/types"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const d = JSON.parse(
        readFileSync(join(ROOT, "schema/types", f), "utf8"),
      ) as {
        revisions: Revision[];
      };
      return [f.replace(/\.json$/, ""), d.revisions] as const;
    }),
);

describe("structs", () => {
  test("every struct a message holds at a range has a layout at that range", () => {
    const wrong: string[] = [];
    const held = (
      revs: readonly Revision[],
      r: Ranged,
    ): Revision | undefined => revs.find((x) => covers(x, r.from));
    const check = (
      owner: string,
      fields: readonly Field[] | undefined,
      r: Ranged,
      seen: Set<string>,
    ): void => {
      for (const s of structsIn(fields)) {
        const revs = structs.get(s);
        const at = revs === undefined ? undefined : held(revs, r);
        if (at === undefined)
          wrong.push(
            `${owner} holds ${s} at ${rangeName(r)}, which has no layout there`,
          );
        else if (!seen.has(s)) check(s, at.fields, r, new Set([...seen, s]));
      }
    };
    for (const r of ranges)
      for (const m of messages) {
        const rev = (m.revisions as readonly Revision[]).find((x) =>
          covers(x, r.from),
        );
        if (rev !== undefined) check(m.message, rev.fields, r, new Set());
      }
    expect(wrong.slice(0, 20)).toEqual([]);
  });
});

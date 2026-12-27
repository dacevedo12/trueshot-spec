// What the site and the books both write about messages: the table at the
// end of each system's chapter in a book, and the names of the ranges.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compare, covers } from "./schema.ts";
import type { Ranged, Revision } from "./schema.ts";

interface MessageFile {
  readonly file: string;
  readonly message: string;
  readonly system: string;
  readonly note?: string;
  readonly revisions: readonly Revision[];
}

const ROOT = join(import.meta.dir, "..");
const json = <T>(path: string): T =>
  JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T;

const messages: readonly MessageFile[] = readdirSync(
  join(ROOT, "schema/messages"),
)
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((file) => ({
    file,
    ...json<Omit<MessageFile, "file">>(`schema/messages/${file}`),
  }));

// The builds the live checks bear out: those with a results file where no
// check failed. A range claims these as well as its first build.
const RESULTS = join(ROOT, "conformance/live/results");
const checked: readonly string[] = existsSync(RESULTS)
  ? readdirSync(RESULTS)
      .filter((f) => f.endsWith(".json"))
      .map((f) =>
        json<{ build: string; checks: { outcome: string }[] }>(
          `conformance/live/results/${f}`,
        ),
      )
      .filter((r) => r.checks.every((c) => c.outcome !== "failed"))
      .map((r) => r.build)
  : [];

// The patch a build belongs to: its first two parts, or the whole build for a
// beta or 1.0 patch, which is named by it.
const twoParts = (build: string): string =>
  build.startsWith("0.") || build.startsWith("1.0.")
    ? build
    : build.split(".").slice(0, 2).join(".");

// A range is named for its first build's patch, and, where the builds checked
// within it reach a later patch, that patch after a dash: 4.18–4.19 for the
// range from 4.18.0.271 whose last checked build is a 4.19.
// A beta or 1.0 range is named by its bounds instead, so every build it holds
// is named: its first build, and the last before the range that follows.
const wholeBuilds = (build: string): boolean =>
  build.startsWith("0.") || build.startsWith("1.0.");
// The last build is the bound's build less one, its other parts written as the
// bound writes them (3.01.0.5 gives 3.01.0.4). A bound whose last part is 1
// opens a line of builds (3.01.0.1), so no build of that line comes before it:
// the range's last build is then its first.
function lastBuild(r: Ranged): string | undefined {
  if (r.until === undefined) return undefined;
  const parts = r.until.split(".");
  const tail = Number(parts[3]);
  if (parts[3] === undefined || tail === 0) return undefined;
  if (tail === 1) return r.from;
  parts[3] = String(tail - 1);
  return parts.join(".");
}
function boundsName(r: Ranged): string {
  const last = lastBuild(r);
  if (last === undefined)
    return r.until === undefined
      ? `${r.from} on`
      : `${r.from} up to ${r.until}`;
  return last === r.from ? r.from : `${r.from}–${last}`;
}
function rangeName(r: Ranged): string {
  if (wholeBuilds(r.from)) return boundsName(r);
  const inside = checked.filter((b) => covers(r, b)).sort(compare);
  const last = inside[inside.length - 1];
  const first = twoParts(r.from);
  return last === undefined || twoParts(last) === first
    ? first
    : `${first}–${twoParts(last)}`;
}

const revisionAt = (m: MessageFile, build: string): Revision | undefined =>
  m.revisions.find((r) => covers(r, build));

// A note's first sentence, whole: cut down to its verb, a "What a server
// sends to …" sentence leaves "or to" and "it" with nothing to lean on.
const firstSentence = (note = ""): string => {
  const end = note.search(/\.(\s|$)/);
  return end >= 0 ? note.slice(0, end) : note;
};
const by = (r: Revision | undefined): string =>
  r?.direction === "clientToServer"
    ? "client"
    : r?.direction === "bidirectional"
      ? "both"
      : "server";

// Ranges named together: a run of ranges that follow one another reads as
// one span, from the first's name to the last's, so 4.17, 4.18–4.19 and 4.20
// read 4.17–4.20, and runs apart are listed apart.
function spanName(some: readonly Ranged[], all: readonly Ranged[]): string {
  const runs: Ranged[][] = [];
  for (const r of some) {
    const run = runs[runs.length - 1];
    const prev = run?.[run.length - 1];
    if (
      run !== undefined &&
      prev !== undefined &&
      all.indexOf(prev) + 1 === all.indexOf(r) &&
      prev.until === r.from
    )
      run.push(r);
    else runs.push([r]);
  }
  return runs
    .map((run) => {
      const first = run[0];
      const last = run[run.length - 1];
      if (first === undefined || last === undefined) return "";
      if (first === last) return rangeName(first);
      // A run is named from its first build to the last build of its last
      // range, so it names every range it holds: where the last range's
      // bound opens a line of builds (3.01.0.1), that range is named by its
      // first build, and so is the run's end.
      if (wholeBuilds(first.from) && wholeBuilds(last.from)) {
        const end = lastBuild(last);
        return end === undefined
          ? boundsName(
              last.until === undefined
                ? { from: first.from }
                : { from: first.from, until: last.until },
            )
          : `${first.from}–${end}`;
      }
      const end = rangeName(last).split("–");
      return `${wholeBuilds(first.from) ? first.from : twoParts(first.from)}–${end[end.length - 1] ?? ""}`;
    })
    .join(", ");
}

// A message's anchor in a book.
const anchorOf = (message: string): string =>
  `message-${message.toLowerCase()}`;

// The messages whose layouts run so long that each has a page of its own in a
// book, rather than a section among its system's messages.
const OWN_PAGE: readonly string[] = [
  "ClientEvent",
  "DeathHistory",
  "VersionSync",
  "WorldEvent",
];
// The page a system's messages are on, and the page of a message that has one
// to itself, each without its extension.
const messagesPage = (system: string): string => `${system}-messages`;
const ownPage = (message: string): string =>
  message.replace(/(?<!^)([A-Z])/g, "-$1").toLowerCase();

export {
  by,
  checked,
  firstSentence,
  messages,
  OWN_PAGE,
  anchorOf,
  messagesPage,
  ownPage,
  rangeName,
  revisionAt,
  spanName,
};
export type { MessageFile };

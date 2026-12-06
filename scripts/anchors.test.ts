// Holds the built site's links within a book to the build picker: at every
// range where a link to a fragment on the same site shows, a copy of its
// target shows too, and the first copy of that id is one that shows. Runs on
// dist/site, which `bun run books` writes; it is skipped where no site is
// built.

import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { compare } from "./schema.ts";

const SITE = join(import.meta.dir, "..", "dist", "site");

// Whether a build falls in a picker tag ("from:until;from:until").
const holds = (tag: string, build: string): boolean =>
  tag.split(";").some((part) => {
    const [from = "", until = ""] = part.split(":");
    return (
      compare(build, from) >= 0 && (until === "" || compare(build, until) < 0)
    );
  });
const shows = (tags: readonly string[], build: string): boolean =>
  tags.every((t) => holds(t, build));

const VOID = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "source",
  "track",
  "wbr",
]);

interface Page {
  ids: Map<string, string[][]>;
  links: { href: string; tags: string[] }[];
}

// The ids and links of a page, each with the picker tags of the elements
// around it (any element of class "build" with a data-ranges attribute).
function read(html: string): Page {
  const ids = new Map<string, string[][]>();
  const links: Page["links"] = [];
  const stack: { tag: string; ranges: string | undefined }[] = [];
  const open = (): string[] =>
    stack.flatMap((s) => (s.ranges === undefined ? [] : [s.ranges]));
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g)) {
    const [, close, name = "", attrs = ""] = m;
    const tag = name.toLowerCase();
    if (close === "/") {
      const at = stack.map((s) => s.tag).lastIndexOf(tag);
      if (at >= 0) stack.length = at;
      continue;
    }
    const attr = (a: string): string | undefined =>
      new RegExp(`\\s${a}="([^"]*)"`).exec(attrs)?.[1];
    const ranges = (attr("class") ?? "").split(/\s+/).includes("build")
      ? attr("data-ranges")
      : undefined;
    const here = [...open(), ...(ranges === undefined ? [] : [ranges])];
    const id = attr("id");
    if (id !== undefined) ids.set(id, [...(ids.get(id) ?? []), here]);
    const href = attr("href");
    if (tag === "a" && href !== undefined && href.includes("#"))
      if (!/^[a-z]+:/.test(href)) links.push({ href, tags: here });
    if (!VOID.has(tag) && !attrs.endsWith("/")) stack.push({ tag, ranges });
  }
  return { ids, links };
}

describe("links within a book", () => {
  test.skipIf(!existsSync(SITE))(
    "every fragment link has a target that shows wherever it shows",
    () => {
      const bad: string[] = [];
      for (const book of readdirSync(SITE)) {
        const dir = join(SITE, book);
        if (!existsSync(join(dir, "about.html"))) continue;
        const script = readdirSync(dir).find(
          (f) => f.startsWith("build") && f.endsWith(".js"),
        );
        const points =
          script === undefined
            ? []
            : [
                ...readFileSync(join(dir, script), "utf8").matchAll(
                  /"from":"([0-9.]+)"/g,
                ),
              ].map((m) => m[1] ?? "");
        const pages = new Map<string, Page>();
        for (const f of readdirSync(dir))
          if (f.endsWith(".html") && !["print.html", "toc.html"].includes(f))
            pages.set(f, read(readFileSync(join(dir, f), "utf8")));
        for (const [file, page] of pages)
          for (const { href, tags } of page.links) {
            const [target = "", fragment = ""] = href.split("#");
            const into = pages.get(target === "" ? file : target);
            if (into === undefined || fragment === "") continue;
            const copies = into.ids.get(decodeURIComponent(fragment)) ?? [];
            for (const point of points) {
              if (!shows(tags, point)) continue;
              const first = copies[0];
              if (first === undefined || !shows(first, point))
                bad.push(`${book}/${file} ${href} at ${point}`);
            }
          }
      }
      console.log(`fragment links hidden at a picked build: ${bad.length}`);
      expect(bad.slice(0, 20)).toEqual([]);
    },
    300_000,
  );
});

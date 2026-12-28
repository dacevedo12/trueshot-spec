// A check names a value once, and builds keep it in different places: at the
// top of a body, in a record within it, or as one axis of a point. Each value
// goes where the running build's layout has its name.

import { blank, isRecord } from "../../../scripts/codec.ts";
import type { Value, Values } from "../../../scripts/codec.ts";
import { overlay } from "../../../scripts/message.ts";
import type { Field, Layouts } from "../../../scripts/schema.ts";

type Path = readonly string[];

// The way down to a field through records, or undefined where there is none.
function find(fields: readonly Field[], name: string): Path | undefined {
  if (fields.some((f) => f.name === name)) return [name];
  for (const f of fields) {
    if (f.type !== "record") continue;
    const below = find(f.fields, name);
    if (below !== undefined) return [f.name, ...below];
  }
  // One axis of a point: atX is x within at.
  const axis = /^(.+)([XYZ])$/.exec(name);
  const [, base = "", letter = ""] = axis ?? [];
  const point = fields.find((f) => f.name === base && f.type === "record");
  return point !== undefined &&
    point.type === "record" &&
    point.fields.some((f) => f.name === letter.toLowerCase())
    ? [base, letter.toLowerCase()]
    : undefined;
}

const nest = (path: Path, value: Value): Values => {
  const [first = "", ...rest] = path;
  return { [first]: rest.length === 0 ? value : nest(rest, value) };
};

// What the layout has no name for stays as it is, and is not written.
function place(layouts: Layouts, name: string, values: Values): Values {
  const { fields } = layouts.message(name);
  let out: Values = {};
  const put = (key: string, value: Value): void => {
    const path = find(fields, key);
    if (path !== undefined && path.length > 1) {
      out = overlay(out, nest(path, value));
    } else if (path === undefined && isRecord(value)) {
      // A run of flags in one build is so many fields in another.
      for (const [inner, v] of Object.entries(value))
        if (find(fields, inner) !== undefined) put(inner, v);
      out = { ...out, [key]: value };
    } else {
      out = overlay(out, { [key]: value });
    }
  };
  for (const [key, value] of Object.entries(values)) put(key, value);
  return overlay(blank(fields, layouts.structs), out);
}

// Whether a build's layout of a message has a value of this name anywhere.
const carries = (layouts: Layouts, message: string, name: string): boolean =>
  find(layouts.messages.get(message)?.fields ?? [], name) !== undefined;

export { carries, place };

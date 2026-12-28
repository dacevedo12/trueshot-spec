// Reads and writes a body laid out with selectors, as spec/encoding.md defines
// it: selector bytes that say which fields are left out, then the data of the
// others, each by a recipe of schema/recipes.json.

import {
  CodecError,
  concat,
  decodeFields,
  encodeFields,
  hex,
  isRecord,
  isScalar,
  unhex,
} from "./codec.ts";
import type { Context, Value, Values } from "./codec.ts";
import type { Field, Recipe, Recipes, Scalar, Step } from "./schema.ts";

const bail = (message: string): never => {
  throw new CodecError(message);
};

function undo(steps: readonly Step[], byte: number): number {
  let b = byte;
  for (const [op, n = 0] of steps) {
    if (op === "add") b += n;
    else if (op === "sub") b -= n;
    else if (op === "xor") b ^= n;
    else if (op === "not") b ^= 0xff;
    else {
      const left = op === "rol" ? n : 8 - n;
      b = (b << left) | (b >> (8 - left));
    }
    b &= 0xff;
  }
  return b;
}
const OPPOSITE = {
  add: "sub",
  sub: "add",
  rol: "ror",
  ror: "rol",
  xor: "xor",
  not: "not",
} as const;
const apply = (steps: readonly Step[], byte: number): number =>
  undo(
    steps
      .map(([op, ...n]) => [OPPOSITE[op], ...n] as unknown as Step)
      .reverse(),
    byte,
  );

// Where each item of a run stands, in the order the items travel.
function places(length: number, order: "forward" | "backward" | "ends") {
  const all = Array.from({ length }, (_, i) => i);
  if (order === "forward") return all;
  if (order === "backward") return all.reverse();
  return all.map((i) => (i % 2 === 0 ? i / 2 : length - (i + 1) / 2));
}

const BYTES: Readonly<Record<Scalar, number>> = {
  u8: 1,
  i8: 1,
  u16: 2,
  i16: 2,
  u32: 4,
  i32: 4,
  u64: 8,
  i64: 8,
  f32: 4,
  f64: 8,
};
// A number as its plain bytes, lowest first, and back.
const plain = (type: Scalar, value: Value): Uint8Array =>
  encodeFields([{ name: "value", type }], { value }, LITTLE);
const LITTLE: Context = { structs: new Map(), endian: "little" };
const number = (type: Scalar, bytes: Uint8Array): Value =>
  decodeFields([{ name: "value", type }], bytes, 0, LITTLE).values["value"] ??
  null;

interface Reader {
  readonly bytes: Uint8Array;
  at: number;
}
const next = (r: Reader): number =>
  r.at < r.bytes.length
    ? (r.bytes[r.at++] as number)
    : bail("ran past the end of the message");

class Coder {
  readonly #recipes: Recipes;
  readonly #context: Context;
  // The selector value of each field, in the order read. A writer given them
  // takes the same recipes; one given none takes the first of each field.
  readonly picks: number[] = [];
  readonly #given: readonly number[] | undefined;
  #next = 0;

  constructor(recipes: Recipes, context: Context, picks?: readonly number[]) {
    this.#recipes = recipes;
    this.#context = context;
    this.#given = picks;
  }

  #recipe(name: string): Recipe {
    return this.#recipes.recipes[name] ?? bail(`no recipe "${name}"`);
  }
  #steps(name: string): readonly Step[] {
    return this.#recipes.steps[name] ?? bail(`no steps "${name}"`);
  }

  #readNumber(r: Reader, name: string, type: Scalar): Value {
    const recipe = this.#recipe(name);
    if (recipe.shape !== "fixed" && recipe.shape !== "varint")
      return bail(`recipe "${name}" holds no number`);
    const steps = this.#steps(recipe.steps);
    const width = BYTES[type];
    if (recipe.shape === "fixed") {
      const raw = Uint8Array.from({ length: recipe.size }, () =>
        undo(steps, next(r)),
      );
      return number(type, recipe.endian === "big" ? raw.reverse() : raw);
    }
    let value = 0n;
    for (let shift = 0n; ; shift += 7n) {
      const b = undo(steps, next(r));
      value |= BigInt(b & 0x7f) << shift;
      if (b < 0x80) break;
    }
    const raw = Uint8Array.from({ length: width }, (_, i) =>
      Number((value >> BigInt(8 * i)) & 0xffn),
    );
    return number(type, raw);
  }

  #writeNumber(name: string, type: Scalar, value: Value): Uint8Array {
    const recipe = this.#recipe(name);
    if (recipe.shape !== "fixed" && recipe.shape !== "varint")
      return bail(`recipe "${name}" holds no number`);
    const steps = this.#steps(recipe.steps);
    const raw = plain(type, value);
    if (recipe.shape === "fixed") {
      if (raw.length !== recipe.size)
        bail(`recipe "${name}" holds ${recipe.size} bytes, not a ${type}`);
      return (recipe.endian === "big" ? raw.reverse() : raw).map((b) =>
        apply(steps, b),
      );
    }
    let left = raw.reduceRight((n, b) => (n << 8n) | BigInt(b), 0n);
    const out: number[] = [];
    do {
      const low = Number(left & 0x7fn);
      left >>= 7n;
      out.push(apply(steps, left > 0n ? low | 0x80 : low));
    } while (left > 0n);
    return Uint8Array.from(out);
  }

  #length(r: Reader, recipe: Recipe): number {
    if (recipe.shape === "row") return recipe.length;
    if (!("count" in recipe))
      return bail("a recipe of one number has no count");
    const n = Number(this.#readNumber(r, recipe.count, "u32"));
    return n > r.bytes.length - r.at
      ? bail(`a count of ${n} is more than the bytes left`)
      : n;
  }
  #readItems<T>(r: Reader, recipe: Recipe, one: () => T): T[] {
    const length = this.#length(r, recipe);
    const out = new Array<T>(length);
    if (!("order" in recipe))
      return bail("a recipe of one number has no items");
    for (const i of places(length, recipe.order)) out[i] = one();
    return out;
  }
  #writeItems<T>(
    recipe: Recipe,
    items: readonly T[],
    one: (item: T) => Uint8Array,
  ): Uint8Array {
    if (!("order" in recipe))
      return bail("a recipe of one number has no items");
    if (recipe.shape === "row" && recipe.length !== items.length)
      bail(`a row of ${recipe.length} was given ${items.length} items`);
    return concat([
      ...("count" in recipe
        ? [this.#writeNumber(recipe.count, "u32", items.length)]
        : []),
      ...places(items.length, recipe.order).map((i) => one(items[i] as T)),
    ]);
  }

  #read(r: Reader, field: Field, name: string, scope: Values): Value {
    if (isScalar(field.type)) return this.#readNumber(r, name, field.type);
    const recipe = this.#recipe(name);
    const item = "item" in recipe ? recipe.item : undefined;
    if (recipe.shape === "text" || recipe.shape === "bytes") {
      const raw = Uint8Array.from(
        this.#readItems(r, recipe, () =>
          Number(this.#readNumber(r, item ?? "", "u8")),
        ),
      );
      if (field.type === "string") return Buffer.from(raw).toString("utf8");
      if (field.type === "bytes") return hex(raw);
      // The run holds a layout of its own, plain once the recipe is undone.
      const inner = decodeFields([field], raw, 0, this.#context, scope);
      if (inner.offset !== raw.length)
        bail(
          `"${field.name}" leaves ${raw.length - inner.offset} bytes unread`,
        );
      return inner.values[field.name] ?? null;
    }
    if (field.type === "array") {
      const one = field.items;
      return this.#readItems(r, recipe, () =>
        one.type === "record"
          ? this.body(r, one.selectors ?? 0, one.fields)
          : isScalar(one.type)
            ? this.#readNumber(r, item ?? "", one.type)
            : bail(`"${field.name}" holds items no recipe reads`),
      );
    }
    return bail(`"${field.name}" cannot follow the recipe "${name}"`);
  }

  #write(field: Field, name: string, value: Value, scope: Values): Uint8Array {
    if (isScalar(field.type))
      return this.#writeNumber(name, field.type, value);
    const recipe = this.#recipe(name);
    const item = "item" in recipe ? recipe.item : undefined;
    if (recipe.shape === "text" || recipe.shape === "bytes") {
      const raw =
        field.type === "string"
          ? Uint8Array.from(Buffer.from(String(value), "utf8"))
          : field.type === "bytes"
            ? unhex(String(value))
            : encodeFields(
                [field],
                { ...scope, [field.name]: value },
                this.#context,
              );
      return this.#writeItems(recipe, [...raw], (b) =>
        this.#writeNumber(item ?? "", "u8", b),
      );
    }
    if (field.type === "array" && Array.isArray(value)) {
      const one = field.items;
      return this.#writeItems(recipe, value as readonly Value[], (v) =>
        one.type === "record" && isRecord(v)
          ? this.write(one.selectors ?? 0, one.fields, v)
          : isScalar(one.type)
            ? this.#writeNumber(item ?? "", one.type, v)
            : bail(`"${field.name}" holds items no recipe writes`),
      );
    }
    return bail(`"${field.name}" cannot follow the recipe "${name}"`);
  }

  // A point's coordinates travel as one row, each named.
  #row(field: Field): readonly (Field & { type: Scalar })[] | undefined {
    return field.type === "record" &&
      field.selectors === undefined &&
      field.fields.every((f) => isScalar(f.type))
      ? (field.fields as readonly (Field & { type: Scalar })[])
      : undefined;
  }

  // One body: the fields that state no selector, which come first and travel
  // plainly, then the selector bytes, then the data of the rest.
  body(r: Reader, selectors: number, fields: readonly Field[]): Values {
    const lead = fields.filter((f) => f.selector === undefined);
    const head = decodeFields(lead, r.bytes, r.at, this.#context);
    r.at = head.offset;
    let word = 0n;
    for (let i = 0; i < selectors; i += 1)
      word |= BigInt(next(r)) << BigInt(8 * i);
    const values: Record<string, Value> = { ...head.values };
    for (const field of fields) {
      const s = field.selector;
      if (s === undefined) continue;
      const pick = Number(
        (word >> BigInt(s.bit)) & ((1n << BigInt(s.width)) - 1n),
      );
      this.picks.push(pick);
      const means = s.values[String(pick)];
      if (means === undefined || "unusable" in means)
        bail(
          `"${field.name}" has selector value ${pick}, which no sender writes`,
        );
      else if ("is" in means) values[field.name] = means.is;
      else if ("part" in means)
        values[field.name] =
          field.type === "record"
            ? this.body(r, field.selectors ?? 0, field.fields)
            : bail(`"${field.name}" is no record`);
      else {
        const row = this.#row(field);
        const recipe = this.#recipe(means.recipe);
        if (row !== undefined && recipe.shape === "row") {
          const read = this.#readItems(r, recipe, () =>
            this.#readNumber(r, recipe.item ?? "", row[0]?.type ?? "f32"),
          );
          values[field.name] = Object.fromEntries(
            row.map((f, i) => [f.name, read[i] ?? null]),
          );
        } else values[field.name] = this.#read(r, field, means.recipe, values);
      }
    }
    return values;
  }

  write(selectors: number, fields: readonly Field[], values: Values) {
    const lead = fields.filter((f) => f.selector === undefined);
    let word = 0n;
    const data: Uint8Array[] = [];
    for (const field of fields) {
      const s = field.selector;
      if (s === undefined) continue;
      const value = values[field.name];
      if (value === undefined) return bail(`"${field.name}" carries no value`);
      const pick = this.#pick(field, value);
      word |= BigInt(pick) << BigInt(s.bit);
      const means = s.values[String(pick)];
      if (means === undefined || "unusable" in means)
        bail(`"${field.name}" cannot take selector value ${pick}`);
      else if ("part" in means)
        data.push(
          field.type === "record" && isRecord(value)
            ? this.write(field.selectors ?? 0, field.fields, value)
            : bail(`"${field.name}" is written as an object`),
        );
      else if ("recipe" in means) {
        const row = this.#row(field);
        const recipe = this.#recipe(means.recipe);
        data.push(
          row !== undefined && recipe.shape === "row" && isRecord(value)
            ? this.#writeItems(recipe, row, (f) =>
                this.#writeNumber(
                  recipe.item ?? "",
                  f.type,
                  value[f.name] ?? 0,
                ),
              )
            : this.#write(field, means.recipe, value, values),
        );
      }
    }
    const bytes = Uint8Array.from({ length: selectors }, (_, i) =>
      Number((word >> BigInt(8 * i)) & 0xffn),
    );
    return concat([encodeFields(lead, values, this.#context), bytes, ...data]);
  }

  #pick(field: Field, value: Value): number {
    const all = Object.entries(field.selector?.values ?? {});
    if (this.#given !== undefined) {
      const given = this.#given[this.#next++];
      return given ?? bail(`no selector value is given for "${field.name}"`);
    }
    const out = all.find(([, m]) => "is" in m && same(m.is, value));
    const written = all.find(([, m]) => "recipe" in m || "part" in m);
    return Number(
      (out ?? written)?.[0] ??
        bail(`"${field.name}" cannot hold ${JSON.stringify(value)}`),
    );
  }
}

// Key order is not part of a value.
function same(a: Value, b: Value): boolean {
  if (Array.isArray(a) && Array.isArray(b))
    return (
      a.length === b.length &&
      a.every((x, i) => same(x as Value, (b as readonly Value[])[i] as Value))
    );
  if (isRecord(a) && isRecord(b)) {
    const keys = Object.keys(a);
    return (
      keys.length === Object.keys(b).length &&
      keys.every((k) => k in b && same(a[k] as Value, b[k] as Value))
    );
  }
  return Object.is(a, b);
}

function decodeSelected(
  selectors: number,
  fields: readonly Field[],
  bytes: Uint8Array,
  start: number,
  recipes: Recipes,
  context: Context,
): { values: Values; offset: number; picks: readonly number[] } {
  const r: Reader = { bytes, at: start };
  const coder = new Coder(recipes, context);
  const values = coder.body(r, selectors, fields);
  return { values, offset: r.at, picks: coder.picks };
}
const encodeSelected = (
  selectors: number,
  fields: readonly Field[],
  values: Values,
  recipes: Recipes,
  context: Context,
  picks?: readonly number[],
): Uint8Array =>
  new Coder(recipes, context, picks).write(selectors, fields, values);

export { apply, decodeSelected, encodeSelected, undo };

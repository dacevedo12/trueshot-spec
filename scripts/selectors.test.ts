// The codec of bodies with selectors, on recipes small enough to work by hand.
import { describe, expect, test } from "bun:test";
import { CodecError, hex, unhex } from "./codec.ts";
import type { Values } from "./codec.ts";
import type { Field, Recipes, Selector } from "./schema.ts";
import { apply, decodeSelected, encodeSelected, undo } from "./selectors.ts";

const recipes: Recipes = {
  steps: {
    none: [],
    turned: [
      ["add", 1],
      ["xor", 255],
      ["rol", 4],
    ],
    every: [
      ["add", 7],
      ["sub", 200],
      ["xor", 90],
      ["rol", 3],
      ["ror", 1],
      ["not"],
    ],
  },
  recipes: {
    byte: { shape: "fixed", size: 1, steps: "none" },
    turned: { shape: "fixed", size: 1, steps: "turned" },
    big: { shape: "fixed", size: 4, endian: "big", steps: "none" },
    little: { shape: "fixed", size: 4, endian: "little", steps: "none" },
    number: { shape: "varint", steps: "none" },
    crooked: { shape: "varint", steps: "turned" },
    text: { shape: "text", count: "number", order: "ends", item: "byte" },
    back: { shape: "bytes", count: "number", order: "backward", item: "byte" },
    parts: { shape: "list", count: "number", order: "backward" },
    row: { shape: "row", length: 2, order: "forward", item: "little" },
  },
};
const context = {
  structs: new Map<string, readonly Field[]>(),
  endian: "little",
} as const;
// A selector's recipe says how long a run is, so the field states no size.
const run = {
  name: "a",
  type: "bytes",
  selector: { bit: 0, width: 1, values: { "0": { recipe: "back" } } },
} as unknown as Field;
const one = (recipe: string, bit = 0): Selector => ({
  bit,
  width: 1,
  values: { "0": { recipe }, "1": { is: 0 } },
});
function both(fields: readonly Field[], values: Values, bytes: string): void {
  const written = encodeSelected(1, fields, values, recipes, context);
  expect(hex(written)).toBe(bytes);
  const read = decodeSelected(1, fields, unhex(bytes), 0, recipes, context);
  expect(read.values).toEqual(values);
  expect(read.offset).toBe(written.length);
}

describe("steps", () => {
  test("a reading end applies them in order", () => {
    // 0x10 + 1 = 0x11, xor 0xff = 0xee, turned by four = 0xee.
    expect(undo(recipes.steps["turned"] ?? [], 0x10)).toBe(0xee);
    // 0x02 + 1 = 0x03, xor 0xff = 0xfc, turned by four = 0xcf.
    expect(undo(recipes.steps["turned"] ?? [], 0x02)).toBe(0xcf);
  });
  test("a writing end undoes them for every byte", () => {
    for (const steps of Object.values(recipes.steps))
      for (let b = 0; b < 256; b += 1)
        expect(undo(steps, apply(steps, b))).toBe(b);
  });
});

describe("a body", () => {
  test("a value a selector gives is left out, and any other follows", () => {
    const f: Field[] = [{ name: "a", type: "u8", selector: one("byte") }];
    both(f, { a: 0 }, "01");
    both(f, { a: 9 }, "0009");
  });
  test("a number of variable length goes seven bits a byte, lowest first", () => {
    const f: Field[] = [{ name: "a", type: "u32", selector: one("number") }];
    both(f, { a: 300 }, "00ac02");
  });
  test("a negative number takes every bit of its type's width", () => {
    const f: Field[] = [{ name: "a", type: "i32", selector: one("number") }];
    both(f, { a: -1 }, "00ffffffff0f");
  });
  test("the bit that says another byte follows is read once the steps are undone", () => {
    const f: Field[] = [{ name: "a", type: "u32", selector: one("crooked") }];
    // 0x02 undone is 0xcf, so another byte follows; 0xef undone is 0xf0 turned
    // back, 0x01 (0xef + 1 = 0xf0, xor 0xff = 0x0f, turned by four = 0xf0).
    const bytes = encodeSelected(1, f, { a: 0x4f }, recipes, context);
    expect(bytes.length).toBe(2);
    expect(undo(recipes.steps["turned"] ?? [], bytes[1] ?? 0)).toBe(0x4f);
  });
  test("the order of bytes is the recipe's", () => {
    const f = (r: string): Field[] => [
      { name: "a", type: "u32", selector: one(r) },
    ];
    both(f("big"), { a: 0x01020304 }, "0001020304");
    both(f("little"), { a: 0x01020304 }, "0004030201");
  });
  test("items go from both ends inward, or last to first", () => {
    both(
      [
        {
          name: "a",
          type: "string",
          encoding: "utf8",
          selector: one("text"),
        } as unknown as Field,
      ],
      { a: "abcde" },
      "00056165626463",
    );
    both([run], { a: "010203" }, "0003030201");
  });
  test("a part has selector bytes of its own", () => {
    const part = { name: "p", type: "u8", selector: one("byte") } as const;
    both(
      [
        {
          name: "a",
          type: "array",
          selector: one("parts"),
          items: { name: "one", type: "record", selectors: 1, fields: [part] },
        },
      ],
      { a: [{ p: 0 }, { p: 7 }] },
      "0002000701",
    );
  });
  test("a point is a row", () => {
    both(
      [
        {
          name: "at",
          type: "record",
          selector: one("row"),
          fields: [
            { name: "x", type: "f32" },
            { name: "z", type: "f32" },
          ],
        },
      ],
      { at: { x: 1, z: 2 } },
      "000000803f00000040",
    );
  });
  test("bits sit where the selector says, and a flag has no data", () => {
    const flag: Field = {
      name: "on",
      type: "flag",
      selector: {
        bit: 3,
        width: 1,
        values: { "0": { is: 1 }, "1": { is: 0 } },
      },
    };
    both(
      [flag, { name: "a", type: "u8", selector: one("byte", 5) }],
      { on: 0, a: 4 },
      "0804",
    );
  });
  test("a selector value no sender writes, a short body and a long count are refused", () => {
    const f: Field[] = [
      {
        name: "a",
        type: "u8",
        selector: {
          bit: 0,
          width: 1,
          values: { "0": { unusable: true }, "1": { recipe: "byte" } },
        },
      },
    ];
    const read = (fields: readonly Field[], bytes: string) => () =>
      decodeSelected(1, fields, unhex(bytes), 0, recipes, context);
    expect(read(f, "00")).toThrow(CodecError);
    expect(read(f, "01")).toThrow(CodecError);
    expect(read([run], "000901")).toThrow(CodecError);
  });
});

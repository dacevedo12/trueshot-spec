// spec/replication.md: the values a server states about a champion, written
// in the forms that chapter gives, show as they were stated.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Values } from "../../../scripts/codec.ts";
import { atLeast, layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";
import { show } from "../src/units.ts";

const s = setup();
const layouts = s === undefined ? undefined : layoutsOf(s);

// Where the champion's table puts each value: its group and its bit.
type Where = readonly [group: number, bit: number];
interface Table {
  readonly gold: Where;
  readonly damage: Where;
  // The flat modifier on that damage; the percent one follows it.
  readonly bonus: Where;
  readonly speed: Where;
  readonly armour: Where;
  readonly health: Where;
  readonly level: Where;
}
const table = (build: string): Table | undefined => {
  if (atLeast(build, "4.4.0.1858"))
    return {
      gold: [0, 0],
      damage: [1, 5],
      bonus: [1, 14],
      speed: [3, 10],
      armour: [1, 9],
      health: [3, 0],
      level: [3, 13],
    };
  if (atLeast(build, "3.11.0.306")) return undefined;
  if (atLeast(build, "3.10.0.237"))
    return {
      gold: [0, 0],
      damage: [1, 4],
      bonus: [1, 13],
      speed: [3, 10],
      armour: [1, 8],
      health: [3, 0],
      level: [3, 13],
    };
  if (build === "1.0.0.140")
    return {
      gold: [0, 0],
      damage: [1, 4],
      bonus: [1, 13],
      speed: [3, 7],
      armour: [1, 8],
      health: [3, 0],
      level: [3, 9],
    };
  return undefined;
};
const places = s === undefined ? undefined : table(s.layouts);

interface Value {
  readonly at: Where;
  readonly is: number;
  readonly counts?: true;
}

const float = (value: number): Buffer => {
  const bytes = Buffer.alloc(4);
  bytes.writeFloatLE(value);
  return bytes;
};
// The compact forms, which a run with a length is written in.
const compact = ({ is, counts }: Value): Buffer => {
  if (counts === true) {
    const bytes: number[] = [];
    let left = is >>> 0;
    while (left > 127) {
      bytes.push((left & 127) | 128);
      left >>>= 7;
    }
    return Buffer.from([...bytes, left]);
  }
  if (is === 0) return Buffer.from([255]);
  const bytes = float(is);
  return (bytes[0] ?? 0) >= 254
    ? Buffer.concat([Buffer.from([254]), bytes])
    : bytes;
};
const plain = ({ is, counts }: Value): Buffer => {
  if (counts !== true) return float(is);
  const bytes = Buffer.alloc(4);
  bytes.writeUInt32LE(is);
  return bytes;
};

const batch = (
  unit: number,
  syncId: number,
  values: readonly Value[],
): Values => {
  // From 3.04 a run says how long it is.
  const runs = atLeast(s?.layouts ?? "0", "3.04.0.78");
  const present: Record<string, number> = { unused: 0 };
  const groups: Record<string, Values> = {};
  for (let g = 0; g < 6; g++) {
    const held = values
      .filter((v) => v.at[0] === g)
      .sort((a, b) => a.at[1] - b.at[1]);
    present[`group${g}`] = held.length > 0 ? 1 : 0;
    if (held.length === 0) continue;
    const which = held.reduce((set, v) => set + 2 ** v.at[1], 0);
    if (runs) {
      const run = Buffer.concat(held.map(compact));
      groups[`group${g}`] = {
        which,
        length: run.length,
        values: run.toString("hex"),
      };
    } else
      groups[`group${g}`] = {
        which,
        values: held.map((v) => plain(v).toString("hex")),
      };
  }
  return { syncId, unitCount: 1, units: [{ present, unit, ...groups }] };
};

// A float whose lowest byte is the one given, a hair above a whole number.
const above = (whole: number, lowest: number): number => {
  const bytes = float(whole);
  bytes[0] = lowest;
  return bytes.readFloatLE();
};

describe.skipIf(places === undefined || layouts === undefined)(
  "values",
  () => {
    let match: Match;

    beforeAll(async () => {
      if (s === undefined) return;
      match = new Match(s, {
        name: "values",
        play: (session) => {
          show(session, match.seat.netId, 1, { x: 1500, z: 1500 });
        },
      });
      await match.start();
      await match.reach("playing", 300_000);
      await Bun.sleep(4_000);
    }, 330_000);

    afterAll(async () => {
      await match.stop();
    });

    test("a champion's stated values show as stated", async () => {
      const session = match.session;
      if (session === undefined || places === undefined)
        throw new Error("no session");
      const [group, first] = places.health;
      session.send(
        "Replication",
        batch(match.seat.netId, 20, [
          { at: places.gold, is: 1234 },
          // Each opens with a byte that alone would read as another form.
          { at: places.damage, is: above(77, 255) },
          { at: places.armour, is: above(43, 254) },
          { at: places.bonus, is: 10 },
          { at: [places.bonus[0], places.bonus[1] + 1], is: 0.5 },
          { at: places.speed, is: 412 },
          { at: [group, first], is: 321 },
          { at: [group, first + 1], is: 0 },
          { at: [group, first + 2], is: 987 },
          { at: [group, first + 3], is: 654 },
          { at: places.level, is: 7, counts: true },
        ]),
      );
      await session.next("TransientAck", {
        test: (m) => m.fields["syncId"] === 20,
        timeout: 10_000,
      });
      await Bun.sleep(2_000);
      expect(match.alive).toBe(true);
      await match.look(
        "values",
        "health 321 / 987, resource 0 / 654, armour 43, speed 412, level 7, 1234 gold, and for damage half as much again as ten more than the champion's own data gives it at level 7",
      );
    }, 40_000);
  },
);

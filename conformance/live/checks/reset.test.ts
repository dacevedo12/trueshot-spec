// spec/spells.md and spec/joining.md: what ends the cooldown running in a slot,
// and what becomes of a turret no message named before SpawnEnd. Each picture
// holds the one thing changed beside its like left alone.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Values } from "../../../scripts/codec.ts";
import { atLeast, layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";
import { show } from "../src/units.ts";

const s = setup();
const layouts = s === undefined ? undefined : layoutsOf(s);
const runs =
  s !== undefined &&
  atLeast(s.layouts, "1.0.0.140") &&
  layouts?.messages.has("ItemAdded") === true &&
  layouts.messages.has("SpellCooldown") &&
  layouts.messages.has("CreateTurret");

const HERE = { x: 1000, z: 1000 };
const POTION = 2003;
// The first ability slot an item's spell takes (spec/values.md).
const ITEM_SPELLS =
  s !== undefined && atLeast(s.layouts, "4.20.0.315") ? 6 : 4;
const NAMED = 0x4000_0010;

describe.skipIf(!runs)("reset", () => {
  let match: Match;

  const send = (name: string, fields: Values = {}): void => {
    if (match.session === undefined) throw new Error("no session");
    match.session.send(name, fields);
  };
  const give = (slot: number): void => {
    send("ItemAdded", {
      netId: match.seat.netId,
      item: POTION,
      slot,
      inSlot: 1,
      charges: 0,
    });
  };
  const cool = (item: number): void => {
    const slot = ITEM_SPELLS + item;
    send("SpellCooldown", {
      netId: match.seat.netId,
      which: { slot },
      slot,
      timeLeft: 60,
      outOf: 60,
    });
  };
  const lookAt = async (x: number, z: number): Promise<void> => {
    send("MoveCamera", {
      netId: match.seat.netId,
      how: { fromWhereItIs: 1 },
      toX: x,
      toY: 100,
      toZ: z,
      travelTime: 0.5,
    });
    await Bun.sleep(4_000);
  };

  beforeAll(async () => {
    if (s === undefined) return;
    match = new Match(s, {
      name: "reset",
      spawn: (session) => {
        session.send("CreateTurret", {
          turret: NAMED,
          node: 0x40,
          name: "Turret_T1_C_05_A",
        });
      },
      play: (session) => {
        show(session, match.seat.netId, 1, HERE);
      },
    });
    await match.start();
    await match.reach("playing", 300_000);
    await Bun.sleep(6_000);
  }, 330_000);

  afterAll(async () => {
    await match.stop();
  });

  test("an item added again ends the cooldown in its slot", async () => {
    give(0);
    give(1);
    cool(0);
    cool(1);
    await Bun.sleep(2_000);
    await match.look(
      "both-cooling",
      "the first two item slots each hold a potion, and both are cooling down",
    );
    give(0);
    await Bun.sleep(2_000);
    await match.look(
      "first-ready",
      "the potion in the first slot is ready, and the one in the second still cools down",
    );
    expect(match.alive).toBe(true);
  }, 30_000);

  test("only a turret named before SpawnEnd stands", async () => {
    await lookAt(5_850, 6_400);
    await match.look(
      "named",
      "the player's own first turret of the middle lane stands where models draw, and the map in the corner shows it in its side's colour",
    );
    await lookAt(8_950, 8_500);
    await match.look(
      "unnamed",
      "the other side's first turret of the middle lane is rubble or gone, and the map in the corner shows every turret but the named one grey or not at all",
    );
    expect(match.alive).toBe(true);
  }, 30_000);
});

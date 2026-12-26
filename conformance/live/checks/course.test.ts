// spec/combat.md and spec/match.md: a champion is hurt, dies, waits and comes
// back, an enemy falls, and a match ends as a nexus does.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Values } from "../../../scripts/codec.ts";
import { layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";
import { show } from "../src/units.ts";

const s = setup();
const layouts = s === undefined ? undefined : layoutsOf(s);
const runs =
  layouts?.messages.has("ChampionDied") === true &&
  layouts.messages.has("ClientFinished") &&
  layouts.messages.get("EnterSight")?.fields.some((f) => f.name === "view") ===
    true;

const ENEMY = 0x4000_0002;
const HERE = { x: 1000, z: 1000 };
const THERE = { x: 1300, z: 1000 };
// The nexus of side 200, by its name (spec/objects.md).
const NEXUS = 0xfff0_2c0f;
const DOWN = 30;

describe.skipIf(!runs)("course", () => {
  let match: Match;

  const send = (name: string, fields: Values = {}): void => {
    if (match.session === undefined) throw new Error("no session");
    match.session.send(name, fields);
  };
  const hurt = (target: number, source: number, amount: number): void => {
    // One layout packs what another gives a field of its own: 4 is a plain blow.
    const packed = layouts?.messages
      .get("Damage")
      ?.fields.some((f) => f.name === "how");
    send("Damage", {
      netId: target,
      target,
      source,
      amount,
      ...(packed === true ? { how: { result: 4 } } : { result: 4 }),
    });
  };
  const kill = (unit: number, killer: number): void => {
    const death = {
      how: { zombie: 0 },
      kind: 0,
      killer,
      damageType: 0,
      damageSource: 0,
      stayDown: DOWN,
    };
    send("DeathTimer", { netId: unit, stayDown: DOWN });
    send("ChampionDied", { netId: unit, ...death, death });
  };
  const lock = (category: number): void => {
    send("InputLock", { category, locked: 1, state: { locked: 1 } });
  };

  beforeAll(async () => {
    if (s === undefined) return;
    match = new Match(s, {
      name: "course",
      play: (session) => {
        const own = match.seat.netId;
        show(session, own, 1, HERE);
        session.send("CreateChampion", {
          champion: ENEMY,
          clientId: 4_294_967_295,
          who: { side: 0, bot: 1 },
          side: 0,
          bot: 1,
          name: "Enemy",
          asset: match.seat.champion,
          skin: 0,
        });
        show(session, ENEMY, 1, THERE);
        session.send("MoveCamera", {
          netId: own,
          how: { fromWhereItIs: 1 },
          toX: 1150,
          toY: 180,
          toZ: 1000,
          travelTime: 0.5,
        });
      },
    });
    await match.start();
    await match.reach("playing", 300_000);
    await Bun.sleep(6_000);
  }, 330_000);

  afterAll(async () => {
    await match.stop();
  });

  test("a blow shows its figure and leaves the health as stated", async () => {
    hurt(ENEMY, match.seat.netId, 123);
    await Bun.sleep(300);
    await match.look(
      "blow",
      "two champions stand side by side, the enemy under a bot's name and not the one sent, with 123 over it and its bar still at four fifths",
    );
    expect(match.alive).toBe(true);
  }, 20_000);

  test("a champion killed goes down for as long as stated", async () => {
    hurt(match.seat.netId, ENEMY, 400);
    kill(match.seat.netId, ENEMY);
    await Bun.sleep(5_000);
    await match.look(
      "down",
      "the world is grey, the champion lies dead, and its countdown stands near 25",
    );
    expect(match.alive).toBe(true);
  }, 20_000);

  test("a champion sent back stands with full health", async () => {
    send("Respawned", {
      netId: match.seat.netId,
      x: HERE.x,
      y: 180,
      z: HERE.z,
      resource: 200,
    });
    await Bun.sleep(3_000);
    await match.look(
      "back-up",
      "the world has its colours, the champion stands with 500 / 500 health and resource 200, and no countdown shows",
    );
    expect(match.alive).toBe(true);
  }, 20_000);

  test("an enemy killed falls", async () => {
    kill(ENEMY, match.seat.netId);
    await Bun.sleep(2_500);
    await match.look("enemy-down", "the enemy lies dead and shows no bar");
    expect(match.alive).toBe(true);
  }, 20_000);

  test("a client answers the end of a match", async () => {
    send("BuildingDied", { netId: NEXUS, attacker: match.seat.netId });
    for (const category of [1, 2, 4, 8, 16, 64]) lock(category);
    send("HudDisabled");
    send("CloseShop");
    send("MoveCamera", {
      netId: match.seat.netId,
      how: { fromWhereItIs: 1 },
      toX: 12_800,
      toY: 180,
      toZ: 12_900,
      travelTime: 2,
    });
    send("GreyscaleWhenDead", {
      netId: match.seat.netId,
      state: { enabled: 0 },
    });
    await Bun.sleep(5_000);
    send("NexusSkin", { side: 200, skin: 1 });
    send("FadeMinions", { side: 200, amount: 0, time: 2 });
    await match.look(
      "nexus",
      "the enemy nexus lies in ruins, with no controls on screen",
    );
    await Bun.sleep(3_000);
    lock(32);
    send("GameEnded", { result: { side100Won: 1 } });
    if (match.session === undefined) throw new Error("no session");
    await match.session.next("ClientFinished", { timeout: 30_000 });
    await Bun.sleep(4_000);
    await match.look("ended", "the client shows a victory");
  }, 60_000);
});

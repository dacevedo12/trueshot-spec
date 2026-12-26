// spec/match.md, "Leaving and coming back": a client whose connection a server
// ends during play connects again by itself, goes on where it was, and takes
// the run that brings it back. It runs where that run is `SoftReconnect`'s.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Values } from "../../../scripts/codec.ts";
import { layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";
import type { Session } from "../src/session.ts";

const s = setup();
const layouts = s === undefined ? undefined : layoutsOf(s);
const nested = layouts?.messages
  .get("EnterSight")
  ?.fields.some((f) => f.name === "view");
const runs =
  layouts?.messages.has("SoftReconnect") === true && nested === true;

const AT = { x: 1500, z: 1500 };
const LOST = 0x4000_0077;
const sleep = (ms: number): Promise<void> => Bun.sleep(ms);

// The view's own values, all zero: no shields, no other look, nothing looked at
// and no stacked effects. A layout that lacks one of them ignores it.
const PLAIN: Values = {
  hasShields: 0,
  appearanceCount: 0,
  appearance: [],
  lookingAt: 0,
  lookKind: 0,
  lookX: 0,
  lookY: 0,
  lookZ: 0,
  effectStackCount: 0,
  effectStacks: [],
  targetsClient: 0,
};

// A champion standing in view, whole.
const standing = (unit: number, syncId: number): Values => ({
  netId: unit,
  unit,
  view: {
    ...PLAIN,
    movementState: {
      movementKind: 3,
      syncId,
      atX: AT.x,
      atZ: AT.z,
      facingX: 1,
      facingZ: 0,
    },
  },
});

describe.skipIf(!runs)("return", () => {
  let match: Match;
  let returned: Session | undefined;

  const show = (session: Session, syncId: number): void => {
    const unit = match.seat.netId;
    session.send("EnterSight", standing(unit, syncId));
    session.send("EnterLocalSight", {
      netId: unit,
      unit,
      vitals: { maxHealth: 500, health: 400 },
    });
  };

  beforeAll(async () => {
    if (s === undefined) return;
    match = new Match(s, {
      name: "return",
      play: (session) => {
        show(session, 1);
        // The rank of a spell, on the channel the specification gives it.
        session.send("SpellUpgraded", {
          netId: match.seat.netId,
          unit: match.seat.netId,
          slot: 0,
          level: 1,
          pointsLeft: 0,
        });
        // A unit the match has lost by the time the client is back.
        session.send("SpawnMarker", {
          netId: LOST,
          unit: LOST,
          name: "Lost",
          asset: "TestCubeRender",
          x: AT.x + 300,
          z: AT.z,
        });
      },
      back: (session) => {
        returned = session;
      },
    });
    await match.start();
    await match.reach("playing", 300_000);
    await sleep(10_000);
  }, 330_000);

  afterAll(async () => {
    await match.stop();
  });

  test("a client in play shows its champion and the rank of its spell", async () => {
    expect(match.alive).toBe(true);
    await match.look(
      "before",
      "the champion stands on the field with four fifths of its health, and its first spell is learned",
    );
  }, 20_000);

  test("a dropped client registers again and says it is in the match", async () => {
    match.drop();
    const until = Date.now() + 60_000;
    while (returned === undefined && Date.now() < until) await sleep(100);
    if (returned === undefined) throw new Error("the client did not return");
    await returned.next("ReconnectedInMatch", { seen: true, timeout: 20_000 });
    await sleep(2_000);
    const names = returned.received.map((m) => m.name);
    expect(names).not.toContain("QueryStatus");
    expect(names).not.toContain("ClientVersion");
  }, 90_000);

  test("the run that brings it back leaves it in play", async () => {
    const session = returned;
    if (session === undefined) throw new Error("the client did not return");
    const { netId: unit, clientId, champion: asset, name, skin } = match.seat;
    session.send("SoftReconnect", { stage: 1 });
    session.send("CreateChampion", {
      champion: unit,
      clientId,
      who: { side: 1 },
      side: 1,
      name,
      asset,
      skin,
    });
    session.send("SpellUpgraded", {
      netId: unit,
      unit,
      slot: 0,
      level: 1,
      pointsLeft: 0,
    });
    show(session, 2);
    session.send("ClockSync", { elapsed: 60 });
    session.send("MatchStarted", { startedAt: 0 });
    session.send("SoftReconnect", { stage: 0 });
    session.send("Reconnected", { client: clientId });
    await session.next("ClockReply", { seen: true, timeout: 20_000 });
    await sleep(15_000);
    expect(match.alive).toBe(true);
    await match.look(
      "back",
      "the client is in play with one champion on the field, its first spell learned, a clock past one minute, and no message that it is reconnecting",
    );
  }, 60_000);
});

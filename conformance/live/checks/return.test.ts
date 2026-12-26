// spec/match.md, "Leaving and coming back": a client whose connection a server
// ends during play connects again by itself, goes on where it was, and takes
// the run that brings it back, which `SoftReconnect` or `ResyncEnded` ends.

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
const soft = layouts?.messages.has("SoftReconnect") === true;
// Builds before SoftReconnect resynchronise between two messages instead.
const resync = !soft && layouts?.messages.has("ResyncEnded") === true;
const runs = nested === true && (soft || resync);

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
  targetable: 1,
  targetableToTeam: 4_294_967_295,
};

// Which half of the pair: 1 marks and 0 removes where the stage is a value of
// its own, and 0 marks and 1 removes where it is two bits (spec/objects.md).
const stage = (half: "mark" | "remove"): Values =>
  layouts?.messages
    .get("SoftReconnect")
    ?.fields.find((f) => f.name === "stage")?.type === "bits"
    ? { stage: { stage: half === "mark" ? 0 : 1 } }
    : { stage: half === "mark" ? 1 : 0 };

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

  // A client answers a batch only where it holds every unit the batch names
  // (spec/ordering.md), and a batch can carry no values.
  const NAMES = 5_000;
  const EMPTY: Values = {
    group0: 0,
    group1: 0,
    group2: 0,
    group3: 0,
    group4: 0,
    group5: 0,
    unused: 0,
  };
  let probes = 0;
  const holds = async (session: Session, unit: number): Promise<boolean> => {
    probes += 1;
    const syncId = NAMES + probes;
    session.send("Replication", {
      syncId,
      unitCount: 1,
      units: [{ present: EMPTY, unit }],
    });
    return session
      .next("TransientAck", {
        test: (m) => m.fields["syncId"] === syncId,
        timeout: 4_000,
      })
      .then(
        () => true,
        () => false,
      );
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
        // A champion the match has lost by the time the client is back.
        session.send("CreateChampion", {
          champion: LOST,
          clientId: 4_294_967_295,
          who: { side: 1 },
          side: 1,
          name: "Lost",
          asset: match.seat.champion,
          skin: 0,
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

  test("a client in play holds both champions", async () => {
    expect(match.alive).toBe(true);
    const session = match.session;
    if (session === undefined) throw new Error("no session");
    expect(await holds(session, match.seat.netId)).toBe(true);
    expect(await holds(session, LOST)).toBe(true);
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
    // It keeps what it held.
    expect(await holds(returned, match.seat.netId)).toBe(true);
    expect(await holds(returned, LOST)).toBe(true);
  }, 90_000);

  test("the run that brings it back leaves it what the run made, and in play", async () => {
    const session = returned;
    if (session === undefined) throw new Error("the client did not return");
    const { netId: unit, clientId, champion: asset, name, skin } = match.seat;
    if (resync) {
      // It removes nothing by itself, and waits for nothing.
      session.send("Reconnected", { client: clientId });
      session.send("ClockSync", { elapsed: 60 });
      session.send("ResyncEnded", {});
      await sleep(10_000);
      expect(match.alive).toBe(true);
      expect(await holds(session, unit)).toBe(true);
      expect(await holds(session, LOST)).toBe(true);
      return;
    }
    session.send("SoftReconnect", stage("mark"));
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
    session.send("SoftReconnect", stage("remove"));
    session.send("Reconnected", { client: clientId });
    await session.next("ClockReply", { seen: true, timeout: 20_000 });
    await sleep(10_000);
    expect(match.alive).toBe(true);
    // What the run made again is held, and what it left out is gone.
    expect(await holds(session, unit)).toBe(true);
    expect(await holds(session, LOST)).toBe(false);
    await match.look(
      "back",
      "the client is in play with one champion on the field, its first spell learned, a clock past one minute, and no message that it is reconnecting",
    );
  }, 60_000);
});

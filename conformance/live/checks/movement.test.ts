// spec/vision.md and spec/movement.md: a champion a server brings into view
// is drawn, a path a server sends it walks, a path with a token first puts it
// where the path begins, and the client answers each group with what it
// carried.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Values } from "../../../scripts/codec.ts";
import { layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";
import { type Place, show } from "../src/units.ts";

const s = setup();
const layouts = s === undefined ? undefined : layoutsOf(s);

// The paths below are the compact ones: points in steps of two from an origin.
const compact = (build: string): boolean => {
  const parts = build.split(".").map(Number);
  const first = [1, 0, 0, 96];
  for (let i = 0; i < first.length; i++) {
    const d = (parts[i] ?? 0) - (first[i] ?? 0);
    if (d !== 0) return d > 0;
  }
  return true;
};
const runs =
  s !== undefined &&
  compact(s.layouts) &&
  layouts?.messages.has("EnterSight") === true &&
  layouts.messages.has("WaypointGroup") &&
  layouts.messages.has("WaypointAck");

// Path coordinates are measured in steps of two world units from the map's
// origin (spec/space.md); map 1's is 6991, 7223.
const ORIGIN = { x: 6991, z: 7223 };
const toPath = ({ x, z }: Place): Place => ({
  x: Math.trunc((x - ORIGIN.x) / 2),
  z: Math.trunc((z - ORIGIN.z) / 2),
});

const HOME = { x: 1500, z: 1500 };
// By the top lane's outer corner: west of the origin and north of it, so each
// coordinate has a sign of its own.
const CORNER = { x: 2000, z: 12_500 };

describe.skipIf(!runs)("movement", () => {
  let match: Match;

  // One group that moves the champion by one path of two points.
  const group = (
    syncId: number,
    from: Place,
    to: Place,
    token: number | undefined,
  ): Values => {
    const first = toPath(from);
    const last = toPath(to);
    return {
      syncId,
      movementCount: 1,
      movements: [
        {
          header: {
            hasTeleportToken: token === undefined ? 0 : 1,
            unused: 0,
            pointCount: 2,
            unusedHigh: 0,
          },
          path: {
            unit: match.seat.netId,
            ...(token === undefined ? {} : { teleportToken: token }),
            flags: [{ xIsStep: 0, zIsStep: 0 }],
            firstX: first.x,
            firstZ: first.z,
            steps: [{ xWhole: last.x, zWhole: last.z }],
          },
        },
      ],
    };
  };

  const answered = async (fields: Values): Promise<Values> => {
    const session = match.session;
    if (session === undefined) throw new Error("no session");
    session.send("WaypointGroup", fields);
    const ack = await session.next("WaypointAck", {
      test: (m) => m.fields["syncId"] === fields["syncId"],
      timeout: 20_000,
    });
    return ack.fields;
  };

  beforeAll(async () => {
    if (s === undefined) return;
    match = new Match(s, {
      name: "movement",
      play: (session) => {
        show(session, match.seat.netId, 1, HOME);
      },
    });
    await match.start();
    await match.reach("playing", 300_000);
    await Bun.sleep(8_000);
  }, 330_000);

  afterAll(async () => {
    await match.stop();
  });

  test("a client answers a group that carries no token with none", async () => {
    await match.look("home", "the champion stands by its own fountain");
    const ack = await answered(
      group(10, HOME, { x: 2500, z: 1500 }, undefined),
    );
    expect(ack["relocationCount"]).toBe(0);
  }, 40_000);

  test("a champion walks the path a server sends", async () => {
    await Bun.sleep(6_000);
    expect(match.alive).toBe(true);
    await match.look(
      "walked",
      "the champion stands east of where it stood, further from the fountain",
    );
  }, 20_000);

  test("a client answers a token with the unit and the token", async () => {
    const ack = await answered(
      group(11, CORNER, { x: CORNER.x + 200, z: CORNER.z }, 1),
    );
    expect(ack["relocations"]).toEqual([{ unit: match.seat.netId, token: 1 }]);
    await Bun.sleep(3_000);
    expect(match.alive).toBe(true);
    await match.look(
      "relocated",
      "the small map shows the champion by the top lane's corner, in the map's upper left",
    );
  }, 40_000);

  test("a champion taken out of view is no longer drawn", async () => {
    match.session?.send("LeaveSight", { netId: match.seat.netId });
    await Bun.sleep(3_000);
    expect(match.alive).toBe(true);
    await match.look("hidden", "the small map shows no champion");
  }, 20_000);
});

// spec/time.md: until MatchStarted arrives a client counts the match from its
// own start, whatever ClockSync says, and MatchStarted gives the moment.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { layoutsOf, setup } from "../src/client.ts";
import { Match } from "../src/match.ts";

const s = setup();
const runs = s !== undefined && layoutsOf(s).messages.has("MatchStarted");

describe.skipIf(!runs)("time", () => {
  let match: Match;

  beforeAll(async () => {
    if (s === undefined) return;
    match = new Match(s, { name: "time", elapsed: 600 });
    await match.start();
    await match.reach("playing", 300_000);
    await Bun.sleep(5_000);
  }, 330_000);

  afterAll(async () => {
    await match.stop();
  });

  test("a client told only the clock counts from its own start", async () => {
    expect(match.alive).toBe(true);
    await match.look("unstated", "the match clock stands under a minute");
  }, 20_000);

  test("a client told when the match began counts from then", async () => {
    match.session?.send("MatchStarted", { startedAt: 0 });
    await Bun.sleep(2_000);
    expect(match.alive).toBe(true);
    await match.look("stated", "the match clock stands just past ten minutes");
  }, 20_000);
});

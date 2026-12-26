// What a server says to bring a champion into view, standing where it says.

import type { Values } from "../../../scripts/codec.ts";
import type { Session } from "./session.ts";

export interface Place {
  readonly x: number;
  readonly z: number;
}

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

// spec/vision.md: EnterSight brings the unit into view and EnterLocalSight
// shows its health bar.
export function show(
  session: Session,
  unit: number,
  syncId: number,
  at: Place,
): void {
  session.send("EnterSight", {
    netId: unit,
    unit,
    view: {
      ...PLAIN,
      movementState: {
        movementKind: 3,
        syncId,
        atX: at.x,
        atZ: at.z,
        facingX: 1,
        facingZ: 0,
      },
    },
  });
  session.send("EnterLocalSight", {
    netId: unit,
    unit,
    vitals: { maxHealth: 500, health: 400 },
  });
}

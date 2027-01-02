# Movement

A unit is moved by a path: a run of points on the ground plane, the first of
which is where the unit is and the last where it is going.

## Coordinates

A path gives each point as x and then z, and carries no height (see
[Space](space.md)).

<!-- holds from 0.8.13.26 up to 1.0.0.75 -->

> **In 0.8.13.26–1.0.0.74**
>
> A path carries each point as two world floats (see [Space](space.md)),
> stated against no origin and no other point.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger range
> (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 3)
> world   = origin + 3 * encoded
> ```
>
> A path resolves a position to three world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 3, and an origin of 0.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer points, while positions elsewhere are world floats covering a far larger range (see [Space](space.md)).

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger range
> (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer points, while positions elsewhere are world floats covering a far larger range (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> Until a client has loaded the map's ground grid, the step is 1 in place of 2
> and the origin 0, both for the paths it reads and for those it sends.

<!-- holds from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.14.0.700 up to 4.4.0.1858, from 4.5.0.260 up to 4.17.0.233 -->

> **In 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.14–4.3, 4.5–4.16**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.14–4.3, 4.5–4.16**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141, from 3.6.0.388 up to 3.14.0.700, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.140, 3.6–3.13, 4.17–4.21**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 3.03.0.198 up to 3.04.0.78,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.132, 3.03, 4.4**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2 and an origin of 0.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> ## Other shapes
>
> `MovementAtSpeed` carries the same points as `Movement` with the terms of the travel stated before them, and `WaypointGroupAtSpeed` is what carries it.

<!-- holds from 0.9.22.14 up to 1.0.0.83 -->

> **In 0.9.22.14–1.0.0.82**
>
> Other messages carry their points as world floats.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> Other messages but `MoveOrder` carry their points as world floats.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> `MoveOrder` carries its destination in world floats and then a path in the
> compact form `Movement` takes. Other messages carry their points as world
> floats.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> `MoveOrder` carries its destination in world floats and then a path in the
> compact form `Movement` takes, and a particle carries its points on the
> ground in the units a path uses (see `Particle`). Other messages carry their
> points as world floats.

<!-- holds from 0.9.25.24 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 0.9.25.24–1.0.0.96, 1.0.0.126, 1.0.0.140, 3.10, 4.17**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The `gravity` of a [`SpeedParams`](../schema/types/SpeedParams.json) is in
> units of 150 world units a second squared, as that of `PathWithSpeed` is.

<!-- holds from 1.0.0.83 up to 5.1.0.0 -->

> **In 1.0.0.83–4.21**
>
> ## Resolving a path

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> A path is read into points by taking the first as it stands and then, for each
> point after it, taking each coordinate either as it stands or as a difference
> the path carries, added to the same coordinate of the point before. The
> coordinate added to is the one the point before resolved to, not what the wire
> carried for that point.

<!-- holds from 1.0.0.83 up to 5.1.0.0 -->

> **In 1.0.0.83–4.21**
>
> `conformance/vectors/algorithm` records paths and the points they resolve to.

<!-- holds from 0.9.25.24 up to 3.11.0.306, from 3.13.0.399 up to 5.1.0.0 -->

> **In 0.9.25.24–3.10, 3.13–4.21**
>
> ## What a group can carry

<!-- holds from 0.9.25.24 up to 3.11.0.306, from 3.13.0.399 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–3.10, 3.13–4.4, 4.17, 4.20–4.21**
>
> A server MUST NOT send a movement with no points; a client refuses it.

<!-- holds from 0.9.25.24 up to 3.11.0.306, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–3.10, 4.20–4.21**
>
> A client reads nothing after a refused movement in its group, and still
> answers the group.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client takes nothing from the movements after a refused one in the same
> message.

<!-- holds from 0.9.25.24 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.74, 1.0.0.86–1.0.0.140, 1.0.0.150, 3.10, 4.4–4.21**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client also sends `MoveOrder` of kinds 13 and 14, for clicks made while its
> champion is under a special kind of control.

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> ## The origin
>
> The origin a map's compact paths count from.
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.96, 1.0.0.126–4.21**
>
> A server MUST take the origin from the map it is hosting. [Space](space.md) gives the origin of each map, keyed by the map number a server sends in `VersionSync`. A server hosting a map the table leaves out takes its origin from that map's navigation data.

<!-- holds from 1.0.0.97 up to 1.0.0.126 -->

> **In 1.0.0.97–1.0.0.125**
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 0.8.13.26 up to 1.0.0.61, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 5.1.0.0 -->

> **In 0.8.13.26–1.0.0.60, 1.0.0.86, 1.0.0.96–4.21**
>
> ## Relocating rather than walking
>
> Whether a path puts a unit at its start rather than walking it there.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> A path carries no flag and no token, so nothing relocates a unit: every path
> is walked.

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.150, from 3.7.0.328 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.131, 1.0.0.133–1.0.0.149, 3.7–4.16, 4.18–4.19**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 4.5.0.260 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 3.7–3.9, 3.11–3.12, 4.5–4.16, 4.18–4.19**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 4.5.0.260 -->

> **In 1.0.0.126, 1.0.0.140, 3.10, 3.13–4.4**
>
> A receiving end remembers one token for each unit. A token unlike the remembered one puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.96 up to 1.0.0.111, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.96–1.0.0.110, 1.0.0.132, 1.0.0.150–4.21**
>
> A movement can carry a token beside the unit, and the one a receiving end
> remembers for a unit begins at zero.

<!-- holds from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140, 3.10, 3.13, 4.4**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.150 up to 3.7.0.328,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.96, 1.0.0.110, 1.0.0.132, 1.0.0.150–3.6, 4.17, 4.20–4.21**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).
>
> A receiving end remembers one token for each unit. A token unlike the remembered one puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A client answers each group with one `WaypointAck`, listing every unit in it
> that carried a token, with an empty list where none did. A server MAY ignore
> it.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237 -->

> **In 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units and leaves its count of units unwritten, and travels on the transient
> channel.
>
> A client answers every `WaypointGroup` and `WaypointGroupAtSpeed` with a
> `WaypointAck` carrying the group's `syncId`, once it has read the group. It
> lists each unit whose movement carried a token, in the order the group gives
> them, whether or not the client holds the unit, and none from a movement with
> no points on.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units and carries a count of 0.
>
> A group's `WaypointAck` lists each unit whose movement carried a token, in
> the order the group gives them, whether or not the client holds the unit,
> and none whose movement follows a refused one.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units.
>
> A group's `WaypointAck` lists each unit whose movement carried a token, in
> the order the group gives them, whether or not the client holds the unit,
> and none whose movement follows a refused one.

## Units in each other's way

A client does not walk a unit blindly along the path it is sent. It turns, slows
or holds the unit, by itself and without telling the server, where another unit
stands, walks or strikes ahead of it, of either side. Only the walking unit gives
way, and a client never looks for another path for it.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A walking unit gives way to one ahead of it where their centers are nearer than the greater of:
>
> - 0.8 times both [radii of ground](data.md#champions-and-other-units) together, and 20;
> - 1.8 times its own radius, and the other's.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> A walking unit gives way to one ahead of it where their centers are nearer than the greater of:
>
> - both [radii of ground](data.md#champions-and-other-units) together, and 17;
> - twice its own radius, and the other's.
>
> Of a walking champion's own radius only 0.2 counts in the first and 0.3 in the second.

Two units do not get in each other's way where either of them:

- has the bit that says it passes through other units (see
  [Replication](replication.md));
- is on a path with a speed of its own, such as a dash;
- is dead or out of the client's view.

A server and a client agree on where a unit is only where the client has nothing
to give way to. A server SHOULD therefore:

- lead a path around the units that stand in its way, outside those distances;
- send a new path, starting where the unit is by then, as soon as another unit
  makes it change course or stop. A client puts the unit at the start of a new
  path at once, and lets the unit it draws catch up;
- set the bit on a unit that is to walk through others.

## Ground a unit cannot stand on

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> A client takes the place a server gives, open or not, and then moves a champion
> off ground nobody can walk on. A living champion in sight that has stopped
> there, or off the map, goes to the nearest open ground within a step or two: one
> given a path of a single point does, and one whose longer path ends there. A
> server SHOULD work out the same place and hold the champion there, or the two
> disagree on where it stands.
>
> The nearest open ground to a place is found on
> [the ground grid](data.md#the-ground-grid):
>
> 1. A place off the map is first brought inside its edge.
> 2. The cells around it are tried in a square spiral that grows outward, for one
>    a unit can walk on and no unit stands in.
> 3. The way from the place toward that cell is tried in up to 24 steps, and the
>    first open ground on it is the answer.
> 4. Where none of those is open, the middle of the cell is.
>
> A champion's own order from such a place starts where the client has it, by then
> on open ground. An order to a closed place still names that place, and its path
> ends at an open cell near it. One to a place off the map names the place where
> the line from the champion meets the edge.

## What a client asks for and what a server answers

An order from a client is a request: what a unit does is whatever the server
sends back.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> An order carries no path: only its destination, in world floats.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60**
>
> A server works out the route itself and sends it in the path that answers the order.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server moves the champion by answering the `MoveOrder` with a `WaypointGroup`, and the client returns that group's `syncId` in a `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.74 up to 1.0.0.87, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.74–1.0.0.86, 1.0.0.110, 1.0.0.140–4.21**
>
> An order to stop (`MoveOrder` kind 10) or to hold (kind 1) asks for no walk.
> Its target is where the client draws the champion, and its path is the one the
> client last held, whole, which a server does not follow. Unless its player has
> movement prediction on, the champion walks on until an answer arrives.
>
> A server SHOULD answer it with a `WaypointGroup` that gives the champion a path
> of one point, the place where the server has it. A client drops the old path
> and slides the champion toward that point. `UnitStopped` also stops it, but puts it
> there at once, turns it the way the message says, and brings no `WaypointAck`.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.133 -->

> **In 1.0.0.96, 1.0.0.126–1.0.0.132**
>
> An order to stop (`MoveOrder` kind 10) or to hold (kind 1) asks for no walk.
> Its target is where the client draws the champion, and its path is the one the
> client last held, whole, which a server does not follow. The
> champion walks on until an answer arrives.
>
> A server SHOULD answer it with a `WaypointGroup` that gives the champion a path
> of one point, the place where the server has it. A client drops the old path
> and slides the champion toward that point. `UnitStopped` also stops it, but puts it
> there at once, turns it the way the message says, and brings no `WaypointAck`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> An order to stop (`MoveOrder` kind 10) or to hold (kind 1) asks for no walk.
> Its target is where the client draws the champion. The champion walks on until
> an answer arrives.
>
> A server SHOULD answer it with a `WaypointGroup` that gives the champion a path
> of one point, the place where the server has it. A client drops the old path
> and slides the champion toward that point. `UnitStopped` also stops it, but puts it
> there at once, turns it the way the message says, and brings no `WaypointAck`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> An order to hold (`MoveOrder` kind 1) asks for no walk. Its target is where the
> client draws the champion. The champion walks on until an answer arrives.
>
> A server SHOULD answer it with a `Path` of one point, the place where the server
> has the champion. A client drops the old path and slides the champion to that
> point. `UnitStopped` also stops it, but puts it there at once and turns it the way
> the message says.
>
> Neither ends the wind-up of a swing or a cast. A `Path` that follows a
> `UnitStopped` ends what is left of one after its wind-up, and an emote.

<!-- holds from 3.6.0.388 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 3.6–3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> Neither answer ends the wind-up of a swing or a cast. A path of two or more points ends what is left of one after its wind-up, unless the spell's own data forbids it or the path relocates the unit. A path of one point ends nothing, and neither does `UnitStopped`.

<!-- holds from 1.0.0.74 up to 1.0.0.75, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78 -->

> **In 1.0.0.74, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03**
>
> Neither answer ends the wind-up of a swing or a cast. A path ends what is left of one after its wind-up, unless the spell's own data forbids it. `UnitStopped` does not.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A path that relocates the unit ends nothing.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.86 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.86**
>
> Neither answer ends the wind-up of a swing or a cast. A path ends what is left of
> one after its wind-up, unless the spell's own data forbids it, and an emote.
> `UnitStopped` does not.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.110, 1.0.0.126**
>
> What forbids it is `CantCancelWhileChanneling` in the [data](data.md#spells) of the spell.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.96, 1.0.0.132**
>
> What forbids it is `CantCancelWhileChanneling` in the [data](data.md#spells) of the spell, and only while the spell is channelled.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> What forbids it is `CanMoveWhileChanneling` or `CantCancelWhileChanneling` in the [data](data.md#spells) of the spell.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.150, 3.03, 3.6–3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> What forbids it is `CanMoveWhileChanneling` in the [data](data.md#spells) of the spell, for any spell, or `CantCancelWhileChanneling`, only while the spell is channelled.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client does not move its own champion on a right click by itself: the
> champion moves only along a path a server sends.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.127,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96–1.0.0.126, 3.10**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60**
>
> A client sends the `WaypointAck` before reading any movement in the group,
> and lists no units in it.

<!-- holds from 1.0.0.74 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.127,
     from 1.0.0.132 up to 3.7.0.328, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.74–1.0.0.86, 1.0.0.96–1.0.0.126, 1.0.0.132–3.6, 3.13, 4.4, 4.17, 4.20–4.21**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 1.0.0.96 up to 1.0.0.127, from 1.0.0.132 up to 3.7.0.328,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.96–1.0.0.126, 1.0.0.132–3.6, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 1.0.0.74 up to 5.1.0.0 -->

> **In 1.0.0.74–4.21**
>
> Not every order carries a new path. One of kind 2 or 7 does, and one of kind 3
> does where its target is more than 1000 world units away along the ground and
> the champion can attack. Any other order, and any order for a champion that
> cannot move, repeats the last path the server gave the champion: all of it, from
> its first point, even once the champion has walked it to the end. Where the
> server last placed or stopped the champion instead, the order carries that one
> place. A server MUST NOT take a repeated path as a wish to move.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> Orders of kinds 13 and 14 follow the rule for kind 3, measured to the place the
> order names.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Where its player has movement prediction on, a client starts its champion
> toward the point it asked for, and puts it back where the server last had it if no path arrives.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A path carried by `WaypointGroupAtSpeed` cannot be overridden by the player's
> orders.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> Where its player has movement prediction on, a client starts its champion
> toward the point it asked for. Where no path arrives, the champion stops about 125 units ahead of where the server last placed it, or at the point where that is nearer, and stays there.

<!-- holds from 1.0.0.108 up to 5.1.0.0 -->

> **In 1.0.0.108–4.21**
>
> ## Marking the ground
>
> `NavigationFlags` marks the ground within circles.

<!-- holds from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.110, 1.0.0.126, 3.10**
>
> A server MAY send `NavigationFlags`. Once the map's ground grid is loaded, a
> client replaces the circles it holds with those it carries, and answers with
> `NavigationFlagsAck`; before then it takes nothing and does not answer.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server MAY send `NavigationFlags`. Once the map's ground grid is loaded, a
> client replaces the circles it holds with those it carries, skipping any whose
> radius is 1000 world units or more, and answers with `NavigationFlagsAck`; before then
> it takes nothing and does not answer.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server MUST NOT send `NavigationFlags`: once the map's ground grid is
> loaded, a client fails on the first one it takes. Before then it drops each,
> marking nothing and answering nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST NOT send `NavigationFlags`: a client whose map's ground data is
> loaded fails on the first one a match brings. Before that data is loaded, it
> takes nothing and does not answer.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A server MUST NOT send `NavigationFlags`: a client whose map's ground data is
> loaded fails on the first one a match brings.

<!-- messages -->

# Vision

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> What a client can see, and how a server tells it. A client draws what a server says it sees and nothing else.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> What a client can see, and how a server tells it. A client draws what a server says it sees and nothing else: the fog of war a client draws is only a picture, and what lies inside it is whatever the server has brought into view.

## Bringing a unit into view

A server brings a unit into what a client's side can see with `EnterSight`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `EnterSight` only marks the unit it names as in view.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> `EnterSight` states where the unit stands or which path it walks, and nothing
> of its looks, shields, health or resource.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> `EnterSight` states the unit's items.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> Its items change only the slots they name, champions included. None at all changes nothing; an entry whose own count is zero empties its slot.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A slot it names loses the cooldown running on it, so a server states that cooldown again.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `EnterSight` states the unit's shields and where it stands or which path it
> walks, and nothing of its health or resource. A client reads every part of the
> body whatever its length, so a server MUST NOT end one early. For a turret, an
> inhibitor, a nexus or a prop it reads no body at all.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> Those messages follow one another with nothing between them. A server MUST NOT carry one whose command the client does not know: the client reads nothing past it.

<!-- holds from 3.7.0.328 up to 5.1.0.0 -->

> **In 3.7–4.21**
>
> To a client that plays, `EnterSight` carries a minion's `SpawnFromBarracks` and another unit's `SpawnUnit` in the same way.

<!-- holds from 3.7.0.328 up to 4.16.0.238 -->

> **In 3.7–4.15**
>
> It carries a pet's `SpawnPet` too.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `EnterSight` states the unit's shields and looks and where it stands or which path it walks, and nothing of its health or
> resource. A client reads every part of the body whatever its length, so a server MUST NOT end one early. For a turret, an inhibitor, a nexus or a prop it reads nothing after the carried messages.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `EnterSight` states the unit's shields and looks and, for any unit but a turret, where it stands or which path it walks, and nothing of its health or resource. For a prop of the map or a building (a nexus, an inhibitor, a shop or a spawn point) a client reads nothing after the messages carried.

<!-- holds from 4.17.0.233 up to 4.21.0.379 -->

> **In 4.17–4.20**
>
> `EnterSight` states the unit's shields and looks and, for any unit but a turret, a follower or a marker,
> where it stands or which path it walks, and nothing of its health or
> resource. For an inhibitor, a nexus or an active prop a client reads nothing after the
> messages carried.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> `EnterSight` states the unit's shields and looks and, for a champion, a minion, a monster or a unit `SpawnUnit` makes, where it stands or which path it walks, and nothing of its health or resource. For an inhibitor or a nexus a client reads nothing after the messages carried.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 0.9.25.36 up to 5.1.0.0 -->

> **In 0.9.25.36–4.21**
>
> A client draws its own champion's health bar once `EnterSight` has named it. Over any other champion, a minion or a monster it draws one only where both `EnterSight` and `EnterLocalSight` have named the unit, and over a turret only where `EnterLocalSight` has. `LeaveLocalSight` takes the bar away, except the own champion's, until `EnterLocalSight` names the unit again. `LeaveSight` takes away the unit and its bar, except a turret's, and a new `EnterSight` alone brings both back.

<!-- holds from 1.0.0.140 up to 4.21.0.379 -->

> **In 1.0.0.140–4.20**
>
> For an inhibitor, a nexus or a spawn point a server sends an `EnterSight` that
> carries no message and no item, and ends after its count of items: 8 bytes in
> all.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> For an inhibitor, a nexus or a spawn point a server sends an `EnterSight` that
> carries no message and no item, and ends after its count of items: 9 bytes in
> all.

<!-- holds from 1.0.0.74 up to 5.1.0.0 -->

> **In 1.0.0.74–4.21**
>
> The bar shows the health `EnterLocalSight` carries, until a `Replication` batch changes it. Except over a turret, a bar needs a health of at least 0.01.

<!-- holds from 1.0.0.126 up to 1.0.0.133 -->

> **In 1.0.0.126–1.0.0.132**
>
> `HealthBar` hides neither a minion's bar nor a monster's.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `HealthBar` does hide the bar of a minion a champion owns.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> `HealthBar` does not hide a turret's bar.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> A client draws no bar over a minion, a monster or a turret that nothing is allowed to aim at, nor over a turret its player's side is not allowed to aim at.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A minion or a monster whose data shows its bar while nothing is allowed to aim at it keeps the bar.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> A client playing a replay or watching a match ignores `LeaveSight` and `LeaveLocalSight`.

`EnterLocalSight` brings a unit into what one client alone can see.

<!-- holds from 1.0.0.120 up to 4.4.0.1858, from 4.5.0.260 up to 5.1.0.0 -->

> **In 1.0.0.120–4.3, 4.5–4.21**
>
> `EnterTeamSight` brings an object into the view of a whole side.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `EnterTeamSight` and `LeaveTeamSight` change nothing for a client that plays: `EnterSight` alone shows it a unit. They decide what a client that watches sees while it shows the view of one side, for a unit it already holds.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> `EnterLocalSight` states nothing of the unit.

<!-- holds from 1.0.0.96 up to 5.1.0.0 -->

> **In 1.0.0.96–4.21**
>
> `EnterLocalSight` states the unit's maximum health and its health, and nothing
> of its resource.

## Losing sight

<!-- holds from 0.8.13.26 up to 1.0.0.120 -->

> **In 0.8.13.26–1.0.0.119**
>
> `LeaveSight` takes a unit out of view, and leaves it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.120 up to 5.1.0.0 -->

> **In 1.0.0.120–4.21**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 0.8.13.26 up to 5.1.0.0 -->

> **In 0.8.13.26–4.21**
>
> A server sends it in the tick the unit goes out of view, and nothing before it to fade the unit out.
>
> A champion stops seeing for its side in the tick it dies, and sees again from the tick it comes back. Its killer goes out of view in that same tick where nothing else of that side sees it.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.126, 1.0.0.132**
>
> A server sends `ParticleLeaveTeamSight` as a particle leaves a side's view.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> Neither changes what a player sees in a live match: to take a particle away, a server sends `KillParticle`.

<!-- holds from 0.8.13.26 up to 0.9.25.36, from 3.10.0.237 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.25.35, 3.10–4.21**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client draws no health bar over a unit not in its local sight, its own
> champion included: one no `EnterLocalSight` has brought in, or one
> `LeaveLocalSight` has taken out, until an `EnterLocalSight` brings it back.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client shows no `FloatingText` in slot 0 over a unit not in its local sight,
> its own champion included: one no `EnterLocalSight` has brought in, or one
> `LeaveLocalSight` has taken out, until an `EnterLocalSight` brings it back.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows no `FloatingText` in slot 0, no `UnitText` and no healing
> numbers over a unit not in its local sight, its own champion included: one no
> `EnterLocalSight` has brought in, or one `LeaveLocalSight` has taken out,
> until an `EnterLocalSight` brings it back.

## Regions

A region is a patch of ground with sight of its own.

<!-- holds from 0.8.13.26 up to 1.0.0.96, from 1.0.0.97 up to 1.0.0.110,
     from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 4.1.0.171 -->

> **In 0.8.13.26–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 3.04–3.5, 3.7–3.9, 3.11–3.15**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–3.03, 3.6, 3.10**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 4.1.0.171 up to 4.4.0.1858 -->

> **In 4.1–4.3**
>
> A server places one with `RegionAdded`, and takes it away with `RegionRemoved`.

<!-- holds from 4.4.0.1858 up to 4.11.0.386 -->

> **In 4.4–4.10**
>
> A server places one with `RegionAdded`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 4.11.0.386 up to 4.18.0.271 -->

> **In 4.11–4.17**
>
> A server places one with `RegionAdded`, moves it with `RegionMoved` and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 4.18.0.271 up to 5.1.0.0 -->

> **In 4.18–4.21**
>
> A server places one with `RegionAdded`, moves it with `RegionMoved` and takes it away with `RegionRemoved`.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `ConeRegionAdded` places a region cut to a cone.

<!-- holds from 0.8.13.26 up to 4.1.0.171 -->

> **In 0.8.13.26–3.15**
>
> A region granting sight has a client uncover its map there.

<!-- holds from 4.1.0.171 up to 4.20.0.315 -->

> **In 4.1–4.19**
>
> A region of the player's side has a client uncover its map there, whether or
> not `grantSight` is set. A region reveals no hidden unit.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A region that follows a unit the client holds has it uncover the map only while that unit is in sight and alive, and never for a unit of side 300.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A region of the player's side has a client uncover its map there. One that
> follows a unit the client holds does so only while that unit is in sight and alive, and
> never for a unit of side 300. A region reveals no hidden unit.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.18.0.271 -->

> **In 1.0.0.126, 1.0.0.132–3.13, 4.4–4.17**
>
> A client makes only circular regions.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `RegionAdded` always places a circle, and `ConeRegionAdded` a cone.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A region fastened to a unit with a radius of 3000 world units or less is
> blocked by walls, and any other sees over them; nothing in a region chooses
> this.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client's regions see over walls or not as the region says.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> ## Drawing the fog

<!-- holds from 0.9.22.14 up to 1.0.0.98 -->

> **In 0.9.22.14–1.0.0.97**
>
> `FogToggled` changes how a client draws its fog of war.

<!-- holds from 1.0.0.98 up to 5.1.0.0 -->

> **In 1.0.0.98–4.21**
>
> `FogSet` and `FogToggled` change how a client draws its fog of war.

## Who is told what

A client acts on a message about whichever unit it names, its own champion or
another, so what a client knows is whatever a server sends it.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A server sends `UnitDied` and `FloatingText` alike to every client that is to
> know, whether or not it can see the unit.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328 -->

> **In 1.0.0.150, 3.03, 3.6**
>
> A server sends `UnitDied` and `FloatingText` alike to every client that is to
> know, whether or not it can see the unit, and the one `SpellSlotChanged`
> serves both the unit's own client and any other it tells.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271 -->

> **In 3.10, 3.13, 4.4, 4.17**
>
> A server sends `UnitDied`, `InventorySnapshot` and `FloatingText` alike to
> every client that is to know, whether or not it can see the unit, and the one
> `SpellSlotChanged` serves both the unit's own client and any other it tells.

<!-- holds from 4.18.0.271 up to 4.21.0.379 -->

> **In 4.18–4.20**
>
> Some messages exist in more than one form, each for its own audience, laid
> out alike:
>
> | For every client    | For the clients that can see the unit | For the unit's own client  |
> | ------------------- | ------------------------------------- | -------------------------- |
> | `UnitDied`          | `UnitDiedOnMap`                       |                            |
> | `InventorySnapshot` | `InventorySnapshotOnMap`              |                            |
> | `FloatingText`      | `FloatingTextOnMap`                   |                            |
> | `SpellSlotChanged`  |                                       | `SpellSlotChangedForOwner` |
>
> A server sends a narrower audience the form meant for it, and sends the wider
> form only where every client is to know.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> Some messages exist in more than one form, each for its own audience, laid
> out alike:
>
> | For every client    | For the clients that can see the unit | For the unit's own client  |
> | ------------------- | ------------------------------------- | -------------------------- |
> | `UnitDied`          | `UnitDiedOnMap`                       |                            |
> | `InventorySnapshot` | `InventorySnapshotOnMap`              |                            |
> | `FloatingText`      | `FloatingTextOnMap`                   |                            |
> | `SpellSlotChanged`  |                                       | `SpellSlotChangedForOwner` |
>
> A server sends a narrower audience the form meant for it, and sends the wider
> form only where every client is to know.
>
> `SpellCooldownAlternate` is a second form of `SpellCooldown`, with the same effect. A server sends `SpellCooldown`.

<!-- holds from 0.8.13.26 up to 1.0.0.141 -->

> **In 0.8.13.26–1.0.0.140**
>
> Messages about a champion's own state, its inventory and its spells' levels and cooldowns are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 1.0.0.141 up to 3.8.0.226 -->

> **In 1.0.0.141–3.7**
>
> Messages about a champion's own state, its inventory, its spells' levels and cooldowns, and whether it can shop, are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 3.8.0.226 up to 5.1.0.0 -->

> **In 3.8–4.21**
>
> Messages about a champion's own state, its inventory, its spells' levels, cooldowns and charges, and whether it can shop, are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 0.8.13.26 up to 0.9.25.36 -->

> **In 0.8.13.26–0.9.25.35**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds floats over it, where the player's
> floating-text settings allow, the gold gained, or lost where the amount is
> below 0, and nothing for 0.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.126 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.126**
>
> `LevelUp` shows its effect over any champion the client can see, and does nothing for another unit.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source. Any other `GoldGained` naming a champion, a minion or a turret the client holds shows over it the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source. Any other `GoldGained` naming a champion, a minion or a turret the client holds shows over it the gold gained, or lost where the amount is below 0, and nothing for 0; naming any other unit, it has no defined effect.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> `ItemAdded` announces no purchase, a client's own or another's.

<!-- holds from 1.0.0.96 up to 1.0.0.111 -->

> **In 1.0.0.96–1.0.0.110**
>
> `ItemAdded` announces a purchase only for the client's own champion.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `InventorySlot` announces no purchase.

<!-- holds from 1.0.0.126 up to 1.0.0.135 -->

> **In 1.0.0.126–1.0.0.134**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.96, 1.0.0.126**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds shows over it the gold gained, or lost where
> the amount is below 0, and nothing for 0.

<!-- holds from 1.0.0.135 up to 5.1.0.0 -->

> **In 1.0.0.135–4.21**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds other than its own player, shows the gold over the
> source. Any other `GoldGained` naming a champion the client holds shows over
> it the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source, or over the champion
> where the source cannot show text. Any other `GoldGained` naming a unit the
> client holds shows over that unit the gold gained, or lost where the amount
> is below 0, and nothing for 0.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `GoldGained` naming a unit the client holds other than its own champion shows
> over that unit the gold gained, or lost where the amount is below 0, and
> nothing for 0.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source in the client's view, shows the gold over the source. Any other `GoldGained` naming a unit the client holds floats over it, where the player's floating-text settings allow, the gold gained, or lost where the amount is below 0, and nothing for 0. With those settings at their defaults, a client shows only gold that involves its own champion, except in a replay, where it shows all of it.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

What a client is told about a unit it holds but cannot see has these effects:

- a particle on a hidden unit is created but not drawn until the unit comes
  into view, unless the particle is bound to a target the client can see;
- floating text over a hidden unit is dropped;
- an animation plays on a hidden unit, which comes into view part way through
  it.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> A client drops `UnitText`, and `FloatingText` other than errors, over a unit
> `LeaveLocalSight` has taken out of its local sight, its own champion included,
> until an `EnterLocalSight` brings it back, and shows no healing numbers over
> its own champion while that champion is out.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client shows no `FloatingText` or `UnitText` over a unit not in its local sight, its own champion included: one no `EnterLocalSight` has brought in, or one `LeaveLocalSight` has taken out. It shows no healing numbers over its own champion while `LeaveLocalSight` has that champion out.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client shows no new `UnitText`, `FloatingText` in slot 0 or healing numbers
> over a unit not in its local sight, its own champion included: one no `EnterLocalSight` has brought in, or one `LeaveLocalSight` has taken out. Text already shown stays.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client drops `FloatingText` and `UnitText` over a unit not in its local sight, its own champion included and even one it can see: one no `EnterLocalSight` has brought in, or one `LeaveLocalSight` has taken out. Over a champion, a minion or a monster it needs `EnterSight` as well.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client drops the healing numbers it would show for its own champion while that champion is out of local sight.

A server SHOULD NOT send a
client what its side cannot see, beyond what keeps its world consistent.

<!-- messages -->

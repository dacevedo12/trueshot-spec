# Units

<!-- holds from 0.8.13.26 up to 1.0.0.110 -->

> **In 0.8.13.26–1.0.0.109**
>
> How a server puts objects on the field and takes them away: champions, minions, neutral monsters, turrets and pets. What a unit then does is in [Movement](movement.md), [Combat](combat.md) and [Spells](spells.md), and what it is worth in [Replication](replication.md).

<!-- holds from 1.0.0.110 up to 3.6.0.388 -->

> **In 1.0.0.110–3.5**
>
> How a server puts objects on the field and takes them away: champions, minions, neutral monsters, turrets, pets and props. What a unit then does is in [Movement](movement.md), [Combat](combat.md) and [Spells](spells.md), and what it is worth in [Replication](replication.md).

<!-- holds from 3.6.0.388 up to 4.21.0.0 -->

> **In 3.6–4.20**
>
> How a server puts objects on the field and takes them away: champions, minions, neutral monsters, turrets, pets, markers and props. What a unit then does is in [Movement](movement.md), [Combat](combat.md) and [Spells](spells.md), and what it is worth in [Replication](replication.md).

Every object is named by a net id, and
[Objects and identifiers](objects.md) says what removes each kind of object.

## Creating

Each kind of object has its own message:

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one).

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret`.

<!-- holds from 0.9.25.24 up to 1.0.0.110 -->

> **In 0.9.25.24–1.0.0.109**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one).

<!-- holds from 1.0.0.110 up to 1.0.0.144 -->

> **In 1.0.0.110–1.0.0.143**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one);
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 1.0.0.144 up to 1.0.0.145 -->

> **In 1.0.0.144**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one);
> - an object that follows a unit, `CreateFollower`;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 1.0.0.145 up to 3.6.0.388 -->

> **In 1.0.0.145–3.5**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one);
> - an object that follows a unit, `CreateFollower`, and a change to what it follows, `FollowerMaster`;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 3.6.0.388 up to 3.11.0.306 -->

> **In 3.6–3.10**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one);
> - an object that follows a unit, `CreateFollower`, and a change to what it follows, `FollowerMaster`;
> - an unseen marker, `SpawnMarker`, which other messages can name;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 3.11.0.306 up to 4.12.0.356 -->

> **In 3.11–4.11**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one);
> - an object that follows a unit, `CreateFollower`, and a change to what it follows, `FollowerMaster`;
> - an unseen marker, `SpawnMarker`, which other messages can name and `MarkerMoved` moves;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 4.12.0.356 up to 4.20.0.315 -->

> **In 4.12–4.19**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client, or `SpawnBot`;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one), and a turret of the server's choosing, `SpawnTurret`;
> - an object that follows a unit, `CreateFollower`, and a change to what it follows, `FollowerMaster`;
> - an unseen marker, `SpawnMarker`, which other messages can name and `MarkerMoved` moves;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> - a champion, `CreateChampion` ([Objects and identifiers](objects.md#how-they-relate) says which is the client's own); a bot's champion, the same `CreateChampion` naming no client;
> - a minion sent out from a side's barracks, `SpawnFromBarracks`, and a unit like one, such as a ward, `SpawnUnit`;
> - a monster of no side, `CreateNeutral`; a pet, `SpawnPet`;
> - a turret, `CreateTurret` ([Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says how it names one), and a turret of the server's choosing, `SpawnTurret`;
> - an object that follows a unit, `CreateFollower`, and a change to what it follows, `FollowerMaster`;
> - an unseen marker, `SpawnMarker`, which other messages can name and `MarkerMoved` moves;
> - a prop, a thing that stands on the map and is looked at, `MapProp`, and a change to one, `MapPropChanged`.

<!-- holds from 0.8.13.26 up to 1.0.0.25 -->

> **In 0.8.13.26–1.0.0.24**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`. [Leaving and coming back](match.md#leaving-and-coming-back) says which of them a client ignores while it resynchronises.

<!-- holds from 1.0.0.61 up to 1.0.0.96 -->

> **In 1.0.0.61–1.0.0.95**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`. [Leaving and coming back](match.md#leaving-and-coming-back) says which of them a client ignores while it resynchronises.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`. [Leaving and coming back](match.md#leaving-and-coming-back) says which of them a client ignores while it resynchronises.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`. [Leaving and coming back](match.md#leaving-and-coming-back) says which of them a client ignores while it resynchronises.

<!-- holds from 1.0.0.127 up to 1.0.0.140 -->

> **In 1.0.0.127–1.0.0.139**
>
> [Joining a match](joining.md#the-spawn-run) says what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.140 up to 4.21.0.0 -->

> **In 1.0.0.140–4.20**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [Joining a match](joining.md#the-spawn-run) what a client drops before it sends `CharacterSelected`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client drops a `CreateChampion` or a `CreateNeutral` that arrives before it
> has loaded the map's ground grid, which it loads while loading the match.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client drops a `CreateChampion` or a `CreateNeutral` that arrives before it
> has loaded the map's ground grid, which it loads while loading the match.
>
> A client builds a prop from the character its `MapProp` names, loading that
> character from its own files when it has not already.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client drops a `CreateChampion` or a `CreateNeutral` that arrives before it
> has loaded the map's ground grid.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client drops a `CreateChampion` or a `CreateNeutral` that arrives before it
> has loaded the map's ground grid.

<!-- holds from 4.6.0.193 up to 4.21.0.0 -->

> **In 4.6–4.20**
>
> `CharacterPreload` has a client load a character's art ahead of need.

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> ## Changing and removing

<!-- holds from 1.0.0.110 up to 3.10.0.237 -->

> **In 1.0.0.110–3.9**
>
> `TeamChanged` moves a unit to another side.

<!-- holds from 3.10.0.237 up to 4.21.0.0 -->

> **In 3.10–4.20**
>
> `TeamChanged` moves a unit to another side, and `ChampionRemoved` takes a champion out of the world.

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> A unit's death is in [Combat](combat.md).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `ChampionRemoved` naming a client's own champion removes it as any other, and
> the client is left with no champion of its own; it stays in the match.

## Bots

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server can tell a client what a bot is weighing (`BotTargets`) or doing (`BotState`).

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> A server can tell a client what a bot is thinking (`BotDebug`), weighing (`BotTargets`) or doing (`BotState`).

None of them changes what a player sees.

<!-- messages -->

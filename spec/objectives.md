# Objectives

<!-- holds from 0.8.13.26 up to 1.0.0.110 -->

> **In 0.8.13.26–1.0.0.109**
>
> The parts of a map players compete for besides each other: neutral camps and the events a match tells its clients about.

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> The parts of a map players compete for besides each other: neutral camps, a score, and the events a match tells its clients about.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> The parts of a map players compete for besides each other: neutral camps, points a side can capture and a score, and the events a match tells its clients about.

## Camps

A camp is a group of units that belong to no side.

<!-- holds from 1.0.0.86 up to 1.0.0.138 -->

> **In 1.0.0.86–1.0.0.137**
>
> A server marks a camp empty with `CampCleared`.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4**
>
> A server opens a camp with `CampOpened` as its monsters come, and marks it empty with `CampCleared`.

<!-- holds from 4.9.0.239 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.9–4.16, 4.18–4.19**
>
> A server places a camp on the map and says how it is drawn with `CampMarker`.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A server places a camp on the map and says how it is drawn with `CampMarker`, opens it with `CampOpened` as its monsters come, and marks it empty with `CampCleared`.

The monsters themselves are units (see [Units](units.md)).
[Maps](maps.md#the-camps) says where the camps of a map come from, and when they
start.

<!-- holds from 3.11.0.306 up to 4.5.0.260 -->

> **In 3.11–4.4**
>
> A server tells clients watching a match when a camp is next due with `CampTimer`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13**
>
> A client places a camp where the first of its monsters is created
> (`CreateNeutral`).

<!-- holds from 1.0.0.96 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.96–3.10, 4.4**
>
> `CampCleared` sets no time for the camp to fill again.

<!-- holds from 1.0.0.96 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.96–1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> A client keeps the state `CampCleared` gives for the camp.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows nothing of the state `CampCleared` gives.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `CampOpened` also places a camp the client does not know yet, where the
> message says. Where the flag of `CampCleared` is set to announce it, a client
> announces that the camp is empty.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> `CampCleared` also sets when the camp fills again.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.17, 4.21**
>
> `CampCleared` sets when the camp fills again only where the message names a
> timer.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `CampCleared` sets when the camp fills again.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> ## Capture points and score

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> How a map won on score keeps its score.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> How a map won on score keeps its capture points and score.

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> On a map won on score, `TeamScore` sets each side's score.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> On a map won on score, a server binds each capture point to a unit with `CapturePointChanged`, and `TeamScore` sets each side's score.

<!-- holds from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6**
>
> A client acts on `TeamScore` once its game screen is up, whatever the mode.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.4, 4.17–4.21**
>
> Everything a client shows of a capture point (who holds it, where it stands, how far it is taken) comes from the unit `CapturePointChanged` binds it to, so a server hands a point over by changing the unit's side and moves it toward capture by changing the unit's resource.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> Everything a client shows of a capture point (who holds it, where it stands, how far it is taken) comes from the unit `CapturePointChanged` binds it to.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client shows the points and the score on a panel only where `VersionSync`
> names the mode ODIN, and only once `CapturePointChanged` has named one point.
> Reaching a score ends nothing: the match ends as any match does (see [The
> match](match.md)).

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> In the mode ODIN, map 8's minions walk between neighbouring capture points. Each point A to E has two [spawn points](maps.md), and those of two neighbours face each other: `Info_MinionSpawnA1` and `Info_MinionSpawnB2`, `B1` and `C2`, `C1` and `D2`, `D1` and `E2`, `E1` and `A2`.
>
> While opposite sides hold two neighbours, each of the two sends a wave from its own spawn point to the other, for the side that holds it: the first within about a second of the change of hands, and another every 15 seconds. A point nobody holds sends none, and none goes to it.
>
> A wave is an `OdinBlueSuperminion` and then two `Odin_Blue_Minion_Caster`, 0.8 seconds apart, for side 100, and the same with `Red` for side 200. Each is a `SpawnUnit`. They have what their own files give and do not grow.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> Each has `laneMinion` set.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> ## Other map objectives
>
> Objectives a map has besides its camps and capture points.

<!-- holds from 1.0.0.110 up to 4.15.0.238 -->

> **In 1.0.0.110–4.14**
>
> A server can send `RespawnPoint` about points a champion returns to life at.

<!-- holds from 4.15.0.238 up to 5.1.0.0 -->

> **In 4.15–4.21**
>
> A server can name the unit holding the Ascension with `AscendedUnit`, and send `RespawnPoint` about points a champion returns to life at.

<!-- holds from 1.0.0.126 up to 4.17.0.233, from 4.18.0.271 up to 5.1.0.0 -->

> **In 1.0.0.126–4.16, 4.18–4.21**
>
> A client whose player, dead, picks one of those points sends `RespawnPointChosen`.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client never acts on `RespawnPoint`.

## Events

<!-- holds from 0.8.13.26 up to 0.9.25.24 -->

> **In 0.8.13.26–0.9.25.23**
>
> `ClientEvent` tells one client something happened that concerns a unit. It
> names a sort of event, one of those the message lists, and the sort settles
> which fields follow and what a client shows.

<!-- holds from 0.9.25.24 up to 1.0.0.119 -->

> **In 0.9.25.24–1.0.0.118**
>
> `WorldEvent` says something happened that the whole match is told about: the
> match's welcome and its first notices, minions coming out, an inhibitor or a
> great monster falling, a player leaving. `ClientEvent` tells one client
> something happened that concerns a unit. Each names a sort of event, one of
> those the message lists, and the message and the sort together settle which
> fields follow and what a client shows.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> `WorldEvent` says something happened that concerns no unit, or that a great
> monster fell: the match's welcome and its first notices, minions coming out.
> `ClientEvent` says something happened to a unit, or that a unit did something.
> A server sends every client the events that tell of a kill, of an inhibitor,
> or of a turret's fall where there is one for it. Each names a sort of event,
> one of those the message lists, and the message and the sort together settle
> which fields follow and what a client shows.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> Outside maps 8 and 10, a server sends `WorldEvent` `welcome` 30 seconds after `StartGame`, `startNoticeTwo` at 60, and `nexusCrystalStarted` and `minionsSpawned` at 90, as the first minions come. On a map of one lane they go at 15, 30 and 60. None names a unit.

<!-- holds from 1.0.0.124 up to 1.0.0.135 -->

> **In 1.0.0.124–1.0.0.134**
>
> As one champion kills another, a server sends `ClientEvent` in this order, and then `ChampionDied`:
>
> 1. `deathAssist` for each champion that helped, naming the helper in the header and the dead champion as `subject`;
> 2. `championDied`, naming the dead champion in the header and the killer as `subject`;
> 3. for the second to the fifth champion a killer takes in quick succession, `doubleKill`, `tripleKill`, `quadraKill` or `pentaKill`, naming the killer in the header and the dead champion as `subject`.

<!-- holds from 1.0.0.135 up to 5.1.0.0 -->

> **In 1.0.0.135–4.21**
>
> As one champion kills another, a server sends `ClientEvent` in this order, and then `ChampionDied`:
>
> 1. `deathAssist` for each champion that helped, naming the helper in the header and the dead champion as `subject`;
> 2. `championDied`, naming the dead champion in the header and the killer as `subject`;
> 3. one event for the kill, naming the killer in the header and the dead champion as `subject`: `championKill`, or for the second to the fifth champion a killer takes in quick succession `doubleKill`, `tripleKill`, `quadraKill` or `pentaKill`.
>
> Where the dead champion had killed three champions or more since its own last death, the kill's event is `killDuringSpree`, `doubleKillDuringSpree`, `tripleKillDuringSpree`, `quadraKillDuringSpree` or `pentaKillDuringSpree` instead. A server sends no `killingSpree`. A death no champion caused has no event for the kill.

<!-- holds from 3.04.0.78 up to 5.1.0.0 -->

> **In 3.04–4.21**
>
> As a turret or an inhibitor falls, a server sends `ClientEvent` `deathAssist` for each champion that helped, then `turretDied` or `inhibitorDied`, naming the building in the header and what brought it down as `subject`, and then `UnitDied` for a turret, or `BuildingDied` and then `InhibitorState` for an inhibitor. It sends no `WorldEvent` for either.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> As `InhibitorState` brings an inhibitor back, a client restores its health to the greatest it can have. Whether it is proof against harm stays as the server last stated it.

<!-- holds from 1.0.0.142 up to 5.1.0.0 -->

> **In 1.0.0.142–4.21**
>
> A server sends a dragon's or Baron Nashor's `WorldEvent` just before the message that puts the monster down.

<!-- holds from 1.0.0.148 up to 3.02.0.30 -->

> **In 1.0.0.148–3.01**
>
> For `dragonKilled`, `dragonKilledWatched`, `baronKilled`,
> `baronKilledWatched`, `spiderKilled` and `spiderKilledWatched`, a server MUST
> name as the source a unit the client holds.

### First blood

<!-- holds from 0.8.13.26 up to 5.1.0.0 -->

> **In 0.8.13.26–4.21**
>
> A client announces first blood by itself, at the first death message that names a champion of the other side as the killer. It needs no event for it, and a server SHOULD send none.
>
> A champion brought down by anything else, or by its own side, leaves first blood to be taken. A kill a client hears of before `StartGame` takes it unannounced.

<!-- holds from 0.9.25.24 up to 1.0.0.87, from 1.0.0.110 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.86, 1.0.0.110–4.21**
>
> A pet's kill is its owner's.

<!-- holds from 0.8.13.26 up to 1.0.0.74 -->

> **In 0.8.13.26–1.0.0.73**
>
> A client that joins after first blood announces the next such kill as first blood.

<!-- holds from 1.0.0.74 up to 5.1.0.0 -->

> **In 1.0.0.74–4.21**
>
> Once `ChampionStats` gives any champion a kill, a client counts first blood as taken, unannounced. A server SHOULD send it to a client that joins after first blood, before the next kill: the client announces that kill as first blood otherwise.

<!-- holds from 0.8.13.26 up to 5.1.0.0 -->

> **In 0.8.13.26–4.21**
>
> The event `firstBlood` announces it each time it is sent, and leaves it to be taken.

<!-- holds from 0.8.13.26 up to 1.0.0.127 -->

> **In 0.8.13.26–1.0.0.126**
>
> The event `championKill` counts a kill of its own, as the death message does, so a client sent both counts the kill twice.

<!-- holds from 1.0.0.138 up to 5.1.0.0 -->

> **In 1.0.0.138–4.21**
>
> The event `championKillCounted` counts a kill of its own, as the death message does, so a client sent both counts the kill twice. `championKill` counts none.

<!-- messages -->

# Objectives

<!-- holds from 0.8.13.26 up to 1.0.0.110 -->

> **In 0.8.13.26–1.0.0.109**
>
> The parts of a map players compete for besides each other: neutral camps and the events a match tells its clients about.

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> The parts of a map players compete for besides each other: neutral camps, a score, and the events a match tells its clients about.

<!-- holds from 1.0.0.124 up to 4.21.0.0 -->

> **In 1.0.0.124–4.20**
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

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.17, 4.20**
>
> A server places a camp on the map and says how it is drawn with `CampMarker`, opens it with `CampOpened` as its monsters come, and marks it empty with `CampCleared`.

<!-- holds from 0.8.13.26 up to 4.21.0.0 -->

> **In 0.8.13.26–4.20**
>
> The monsters themselves are units (see [Units](units.md)).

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

<!-- holds from 1.0.0.96 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.96–1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> `CampCleared` sets no time for the camp to fill again: a client keeps the
> state it gives for the camp.

<!-- holds from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.7.0.328 up to 3.10.0.237, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 4.4**
>
> `CampCleared` sets no time for the camp to fill again.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows nothing of the state `CampCleared` gives.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `CampOpened` also places a camp the client does not know yet, where the
> message says. A client announces a camp `CampCleared` empties where the
> message's flag says to.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.17, 4.20**
>
> `CampCleared` also sets when the camp fills again.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `CampCleared` sets it only where it names a timer.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `CampCleared` sets when the camp fills again.

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> ## Capture points and score

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> How a map won on score keeps its score.

<!-- holds from 1.0.0.124 up to 4.21.0.0 -->

> **In 1.0.0.124–4.20**
>
> How a map won on score keeps its capture points and score.

<!-- holds from 1.0.0.110 up to 1.0.0.124 -->

> **In 1.0.0.110–1.0.0.123**
>
> On a map won on score, `TeamScore` sets each side's score.

<!-- holds from 1.0.0.124 up to 4.21.0.0 -->

> **In 1.0.0.124–4.20**
>
> On a map won on score, a server binds each capture point to a unit with `CapturePointChanged`, and `TeamScore` sets each side's score.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150**
>
> A client acts on `TeamScore` once its game screen is up, whatever the mode.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> A client takes `TeamScore` once its game screen is up, whatever the mode.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.4, 4.17**
>
> Everything a client shows of a capture point (who holds it, where it stands, how far it is taken) comes from the unit `CapturePointChanged` binds it to, so a server hands a point over by changing the unit's side and moves it toward capture by changing the unit's resource.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> Everything a client shows of a capture point (who holds it, where it stands, how far it is taken) comes from the unit `CapturePointChanged` binds it to.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client shows the points and the score on a panel it builds only where the version answer names the mode ODIN, and only once one point is known. Reaching a score ends nothing: the match ends as any match does (see [The match](match.md)).

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> ## Other map objectives
>
> Objectives a map has besides its camps and capture points.

<!-- holds from 1.0.0.110 up to 4.15.0.238 -->

> **In 1.0.0.110–4.14**
>
> A server can send `RespawnPoint` about points a champion returns to life at.

<!-- holds from 4.15.0.238 up to 4.21.0.0 -->

> **In 4.15–4.20**
>
> A server can name the unit holding the Ascension with `AscendedUnit`, and send `RespawnPoint` about points a champion returns to life at.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client never acts on `RespawnPoint`.

## Events

<!-- holds from 0.8.13.26 up to 0.9.25.24 -->

> **In 0.8.13.26–0.9.25.23**
>
> `ClientEvent` tells one client something happened that concerns a unit. It names a sort, from one table of events of which each message lists those it carries, and the message and the sort together settle what follows and what a client shows.

<!-- holds from 0.9.25.24 up to 1.0.0.119 -->

> **In 0.9.25.24–1.0.0.118**
>
> `WorldEvent` says something happened that the whole match is told about: the match's welcome and its first notices, minions coming out, an inhibitor or a great monster falling, a player leaving. `ClientEvent` tells one client something happened that concerns a unit. Each names a sort, from one table of events of which each message lists those it carries, and the message and the sort together settle what follows and what a client shows.

<!-- holds from 1.0.0.119 up to 4.21.0.0 -->

> **In 1.0.0.119–4.20**
>
> `WorldEvent` says something happened that concerns no unit, or that a great monster fell: the match's welcome and its first notices, minions coming out. `ClientEvent` says something happened to a unit, or that it did, and a server sends every client those that tell of a kill or an inhibitor, and of a turret where [Combat](combat.md) says an event tells of its fall. Each names a sort, from one table of events of which each message lists those it carries, and the message and the sort together settle what follows and what a client shows.

<!-- holds from 1.0.0.119 up to 4.21.0.0 -->

> **In 1.0.0.119–4.20**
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

<!-- holds from 1.0.0.135 up to 4.21.0.0 -->

> **In 1.0.0.135–4.20**
>
> As one champion kills another, a server sends `ClientEvent` in this order, and then `ChampionDied`:
>
> 1. `deathAssist` for each champion that helped, naming the helper in the header and the dead champion as `subject`;
> 2. `championDied`, naming the dead champion in the header and the killer as `subject`;
> 3. one event for the kill, naming the killer in the header and the dead champion as `subject`: `championKill`, or for the second to the fifth champion a killer takes in quick succession `doubleKill`, `tripleKill`, `quadraKill` or `pentaKill`.
>
> Where the dead champion had killed three champions or more since its own last death, the kill's event is `killDuringSpree`, `doubleKillDuringSpree`, `tripleKillDuringSpree`, `quadraKillDuringSpree` or `pentaKillDuringSpree` instead. A server sends no `killingSpree`. A death no champion caused has no event for the kill.

<!-- holds from 3.04.0.78 up to 4.21.0.0 -->

> **In 3.04–4.20**
>
> As a turret or an inhibitor falls, a server sends `ClientEvent` `deathAssist` for each champion that helped, then `turretDied` or `inhibitorDied`, naming the building in the header and what brought it down as `subject`, and then `UnitDied` for a turret, or `BuildingDied` and then `InhibitorState` for an inhibitor. It sends no `WorldEvent` for either.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> As `InhibitorState` brings an inhibitor back, a client restores its health to the greatest it can have. Whether it is proof against harm stays as the server last stated it, so a server states that again.

<!-- holds from 1.0.0.142 up to 4.21.0.0 -->

> **In 1.0.0.142–4.20**
>
> A server sends a dragon's or Baron Nashor's `WorldEvent` just before the message that puts the monster down.

<!-- holds from 1.0.0.148 up to 3.02.0.30 -->

> **In 1.0.0.148–3.01**
>
> For events 116 to 121, a server MUST name as the source a unit the client holds.

<!-- messages -->

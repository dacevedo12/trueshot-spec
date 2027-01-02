# The match

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> How a match runs once play has begun, apart from the field: its clock and its end.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> How a match runs once play has begun, apart from the field: its clock, holds, its end, and players leaving and coming back.

## The clock

A server states how long the match has run with `ClockSync`. [Time](time.md) says how the
match clock is kept, and which clock each time on the wire is measured
against.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> `GameSpeed` sets how fast the match runs.

`StatTick` hands every unit a span of seconds.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> For `StatTick`, a client gives living units their health and mana regeneration
> over that span, up to their maxima; a dead unit gains none.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17–4.21**
>
> A client shows the speed `GameSpeed` sets over its champion.

<!-- holds from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.132, 1.0.0.140, 1.0.0.150–4.21**
>
> A client changes nothing it shows for `StatTick`.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.140, 1.0.0.150–4.21**
>
> No unit gains health or mana for `StatTick`.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Sent during a hold, `GameSpeed` takes effect as the match resumes.

<!-- holds from 0.9.25.24 up to 1.0.0.58 -->

> **In 0.9.25.24–1.0.0.57**
>
> A `GameSpeed` other than 0 takes effect at once: sent during a hold, it ends the hold, and a `Resumed` after it changes nothing. One of 0 sent during a hold leaves the match held.
>
> A `Resumed` that arrives while the speed is 0, held or not, sets the match going at the speed it had when the last hold began.

<!-- holds from 1.0.0.58 up to 1.0.0.97 -->

> **In 1.0.0.58–1.0.0.96**
>
> The speed `GameSpeed` sets takes effect at once: sent during a hold, it ends
> the hold, and a `Resumed` after it changes nothing.

<!-- holds from 1.0.0.58 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.58–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96**
>
> A server MUST NOT send `GameSpeed` before the client's own champion exists,
> because a client given one before then fails.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> ## Holding and resuming
>
> How a match is held and resumed.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> A client asks to hold the match with `Pause`, and to resume it with `Resume`. A server MUST attribute each to the connection it arrived on (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> A client names no one in `Pause` or `Resume`.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client puts 0 in the client id of `Pause` and `Resume`, the same id as the
> first seat's, so a server takes no seat from that field.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> A server holds the match with `Paused`.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96**
>
> A client reads no body from `Paused`, keeps the speed it had, and shows nothing.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> A hold stops the match clock where it is running, until play resumes.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> `Paused` carries how long the hold can last, in seconds.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140–4.17, 4.20–4.21**
>
> A client begins a hold only where the time `Paused` carries is above zero and
> the match is not already held.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Where the message's flag is set, a client announces in chat the player that
> held the match, unless the message names no one, and, where it has a player of
> its own, shows a box with the time left. A hold with the flag clear shows
> nothing.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17–4.21**
>
> A client shows a tournament's hold, crediting the seat that asked, where the
> message says it is one.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> A client shows nothing for any other hold. A tournament's hold also shows a
> box with the time left and locks input, and only such a hold locks it. A
> client announces no hold whose message names no one.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Where `Paused`'s flag is set and the hold begins, a client announces in chat
> the player whose client id it carries, unless that id is 4294967295. Where
> the flag is clear, it holds without announcing.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> A server ends the hold with `Resumed`.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96**
>
> A client reads nothing from `Resumed`. Where the match is held, it goes on at
> once at the speed it had, with no countdown and no announcement.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> `Resumed` ends the hold either at once or after a countdown, during which the match stays held.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> The match clock stands still through the hold, the countdown included, and goes on from where it stopped.

<!-- holds from 1.0.0.132 up to 5.1.0.0 -->

> **In 1.0.0.132–4.21**
>
> Input a hold locked stays locked through the countdown and after it, until a `Resumed` that ends the hold at once arrives, so a server MUST send one as the countdown ends.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> The hold lasts until `Resumed`, even once the time `Paused` carries has run out.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> The countdown lasts 5 seconds. No message carries its length.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows the countdown only where the hold it ends had its flag set, and ignores a `Resumed` with a countdown that arrives while one runs. The pause panel stays open once the countdown ends, until a `Resumed` that ends the hold at once arrives, so a server SHOULD send one then.

<!-- holds from 1.0.0.140 up to 1.0.0.150, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140–1.0.0.149, 3.10**
>
> A client shows the countdown only for a tournament's hold.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.6.0.388 up to 3.7.0.328,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.150, 3.6, 3.13**
>
> A client shows the countdown only for a tournament's hold, and ignores a `Resumed` with a countdown that arrives while one runs.

<!-- holds from 1.0.0.140 up to 1.0.0.151, from 3.6.0.388 up to 3.7.0.328,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.140–1.0.0.150, 3.6, 3.13**
>
> A `Resumed` arriving while the match is not held leaves the match clock as it is.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client shows the countdown only for a tournament's hold, and ignores a `Resumed` with a countdown that arrives while one runs. A `Resumed` with a countdown that arrives while the match is not held leaves the match clock as it is.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client announces in chat who resumed the match only where it resumes at
> once, and does so even where the match was not held.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client announces in chat who resumed the match.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> A client announces who resumed the match even where it was not held, and
> announces nothing where `Resumed` names no one.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client shows the countdown only for a tournament's hold.
>
> A `Resumed` with a countdown, arriving while the match is not held, leaves the match clock as it is.

## The end

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35**
>
> A server ends the match with `GameEnded`, saying which side won. A client that receives `GameEnded` in play shows the win or loss for its player's side.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 0.9.25.36 up to 1.0.0.25,
     from 1.0.0.61 up to 1.0.0.74, from 1.0.0.75 up to 1.0.0.86,
     from 1.0.0.87 up to 1.0.0.96, from 1.0.0.97 up to 1.0.0.110,
     from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.7.0.328 up to 3.10.0.237, from 3.11.0.306 up to 3.13.0.399,
     from 3.14.0.700 up to 4.4.0.1858, from 4.5.0.260 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> A server ends the match with `GameEnded`, saying which side won.

<!-- holds from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server ends the match with `GameEnded`, saying which side won, and sends `HudDisabled` (see [The interface](interface.md#the-minimap-and-text-on-screen)). A client that receives `GameEnded` in play shows the win or loss for its player's side.

<!-- holds from 1.0.0.119 up to 4.18.0.271 -->

> **In 1.0.0.119–4.17**
>
> As a nexus falls, a server sends, in this order:
>
> 1. `BuildingDied` for the nexus;
> 2. `InputLock` locking `cameraLocking`, `cameraMovement`, `abilities`, `summonerSpells`, `movement`, `shop` and `minimapMovement`, one message for each;
> 3. `HudDisabled` and `CloseShop`;
> 4. for each player's champion, `MoveCamera` to where the nexus stood, travelling 3 seconds, and `GreyscaleWhenDead` with nothing set;
> 5. about a second later, `FadeSounds` over 2 seconds, which it can leave out;
> 6. 3.5 seconds after the nexus fell, `NexusSkin`, and `FadeMinions` over 2 seconds for the side that lost;
> 7. `InputLock` locking `chat`, and `GameEnded`.

<!-- holds from 1.0.0.119 up to 1.0.0.142 -->

> **In 1.0.0.119–1.0.0.141**
>
> A server SHOULD send `GameEnded` 8.5 seconds after the nexus fell.

<!-- holds from 1.0.0.142 up to 4.18.0.271 -->

> **In 1.0.0.142–4.17**
>
> A server SHOULD send `GameEnded` 5.5 seconds after the nexus fell.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> As a nexus falls, a server sends, in this order:
>
> 1. `BuildingDied` for the nexus;
> 2. `InputLock` locking `cameraLocking`, `cameraMovement`, `abilities`, `summonerSpells`, `movement`, `shop` and `minimapMovement`, one message for each;
> 3. `HudDisabled` and `CloseShop`;
> 4. for each player's champion, `MoveCamera` to where the nexus stood, travelling 3 seconds, and `GreyscaleWhenDead` with nothing set;
> 5. about a second later, `FadeSounds` over 2 seconds, which it can leave out;
> 6. 3.5 seconds after the nexus fell, `FadeMinions` over 2 seconds for the side that lost;
> 7. 5.5 seconds after the nexus fell, `InputLock` locking `chat`, and `GameEnded`.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> As a nexus falls, a server sends, in this order:
>
> 1. `BuildingDied` for the nexus;
> 2. `InputLock` locking `cameraLocking`, `cameraMovement`, `abilities`, `summonerSpells`, `movement`, `shop` and `minimapMovement`, one message for each;
> 3. `HudDisabled` and `CloseShop`;
> 4. for each player's champion, `MoveCamera` to where the nexus stood, travelling 3 seconds, and `GreyscaleWhenDead` with nothing set;
> 5. 3.5 seconds after the nexus fell, `FadeMinions` over 2 seconds for the side that lost;
> 6. 5.5 seconds after the nexus fell, `InputLock` locking `chat`, and `GameEnded`.

<!-- holds from 1.0.0.110 up to 4.20.0.315 -->

> **In 1.0.0.110–4.19**
>
> A nexus that falls stays whole until `NexusSkin` gives it look 1, its ruins. Its looks are those its section of the map's `Scene/CFG/ObjectCFG.cfg` lists, and look n is its `SkinName` n + 1. A server MUST NOT send a look the list does not have. The nexus of every map has looks 0 and 1, and map 8 has no nexus.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Where `Constants.var` in the map's folder sets `hq_EoGUseNexusDeathAnimation` to 1, as map 11 does, a nexus that falls collapses by itself, and a server sends neither `NexusSkin` nor `NexusIdle` after it: either cuts the collapse short.
>
> On any other map it stays whole until a server sends `NexusSkin` with look 1, its ruins, 3.5 seconds after it fell. Its looks are those its section of the map's `Scene/CFG/ObjectCFG.cfg` lists, and look n is its `SkinName` n + 1. A server MUST NOT send a look the list does not have. The nexus of every map has looks 0 and 1, and map 8 has no nexus.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> As `BuildingDied` arrives for a nexus, a client plays its explosion by itself. A server sends no effect for it.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> On map 11 the explosion of side 200's nexus shows no light, where that of side 100 does.

<!-- holds from 1.0.0.125 up to 3.12.0.251 -->

> **In 1.0.0.125–3.11**
>
> Where a match on map 8 ends, no nexus falls: a server sends `GreyscaleWhenDead` with nothing set, `InputLock` as above, `HudDisabled`, `MoveCamera`, `InputLock` locking `chat`, and `GameEnded`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play, while
> playing a replay too.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.110, 1.0.0.132**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play, and
> none while playing a replay.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.58 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.58–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A client whose connection a server drops after `GameEnded` ends at once, and its player loses the end screen. A server SHOULD leave the connection open until the client closes it or falls silent.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client leaves by itself once its player has seen who won. A connection dropped before then puts up a box, and the client stays until its player closes it. A server SHOULD leave the connection open until the client closes it or falls silent.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client that receives `GameEnded` while still loading takes it as in play
> once its own champion exists, and sends `ClientFinished`. Before then it fails
> on it and sends nothing, so a server MUST NOT send `GameEnded` before the
> client's own champion is created.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client that receives `GameEnded` while still loading takes it as in play,
> and sends `ClientFinished`.

<!-- holds from 1.0.0.58 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.58–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.132, 1.0.0.140, 3.10**
>
> A client that receives `GameEnded` while still loading leaves at once.

<!-- holds from 1.0.0.58 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.58–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.132**
>
> Before it leaves, it shows an error where it has no champion of its own yet.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play, and
> none while watching a match or playing a replay.

<!-- holds from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.6, 3.10, 3.13**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play, and
> not while playing a replay.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.150, 3.03, 3.6, 3.13**
>
> A client that receives
> `GameEnded` while still loading sends neither `ClientFinished` nor `Exit`.
> Where it has a champion of its own it leaves at once; otherwise it first shows
> an error, and leaves once its player dismisses it.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play, and
> not while it plays a match back, from a replay, a spectator stream or over
> its game connection.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> A client sends no `ClientFinished` while playing a replay.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client that receives `GameEnded` while still loading leaves.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.4, 4.17**
>
> A client sends `ClientFinished` every time `GameEnded` arrives in play. One
> that receives `GameEnded` while still loading sends neither `ClientFinished`
> nor `Exit`, and leaves; where it has no champion of its own yet, it first
> shows an error, and leaves once its player dismisses it.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client sends `ClientFinished` for each `GameEnded` that arrives in play, and leaves without sending it for one that arrives while the match still loads.

<!-- holds from 1.0.0.123 up to 5.1.0.0 -->

> **In 1.0.0.123–4.21**
>
> `VictoryDance` sets units moving as winners or losers do. It ends nothing.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.11.0.306 -->

> **In 1.0.0.126, 1.0.0.140, 1.0.0.150, 3.03–3.10**
>
> A client moves no neutral unit for `VictoryDance`.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client moves no neutral unit and no dead unit for `VictoryDance`.

## Leaving and coming back

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client that leaves as one abandoning the match sends `Exit`. It does this as
> its player quits.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client also leaves at once on `BotKick` with the action that means leave.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client also leaves as one abandoning the match as its player closes the
> window.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> `GameEnded` always names a winner, so a server that stops a match nobody has won
> SHOULD drop every client during play with a reason other than 0 and 6, such as 1. A
> client then shows that it could not connect again, and leaves as its player
> dismisses that. A client the server has dropped sends no `Exit` that arrives.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `GameEnded` always names a winner, and no other message has a client leave by
> itself. A server that stops a match nobody has won drops every client, and each
> stays on the screen of the match until its player closes it.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client also sends `Exit` on a server's `Shutdown`, which has it leave at once.
>
> `GameEnded` always names a winner, so a server that stops a match nobody has won
> SHOULD send every client `Shutdown` and drop it once its `Exit` arrives. A
> client that is only dropped, with the reason 0, takes the match as still going
> on: it connects again, or asks its player whether to.

<!-- holds from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> A client also leaves as one abandoning the match as its player declines to reconnect or cancels a reconnection under way, and as its player dismisses the notice that it was dropped for being away.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client also leaves as one abandoning the match as its player closes the
> window, and as an attempt to connect again does not succeed.

<!-- holds from 1.0.0.140 up to 4.18.0.271 -->

> **In 1.0.0.140–4.17**
>
> The action of `BotKick` that means leave is 4.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client also leaves as one abandoning the match as its player dismisses the
> notice that it was dropped for being away.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The action of `BotKick` that means leave is 5.

<!-- holds from 0.9.22.14 up to 1.0.0.119, from 1.0.0.135 up to 5.1.0.0 -->

> **In 0.9.22.14–1.0.0.118, 1.0.0.135–4.21**
>
> A server tells the others that a player's client dropped with `PlayerDisconnected`.

<!-- holds from 1.0.0.119 up to 1.0.0.135 -->

> **In 1.0.0.119–1.0.0.134**
>
> A server tells the others that a player's client dropped with `PlayerLeft`.

<!-- holds from 1.0.0.144 up to 5.1.0.0 -->

> **In 1.0.0.144–4.21**
>
> As a player comes back, a server sends `Reconnected` to every client.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client whose connection drops, while loading or in play, shows its player
> that it was disconnected, and neither connects again nor leaves.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150–3.03, 3.6, 3.10, 3.13–4.4, 4.17–4.21**
>
> A client shows a notice in chat for `PlayerDisconnected`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `PlayerLeft` changes nothing at a client.

<!-- holds from 1.0.0.151 up to 3.03.0.198,
     from 3.13.0.399 up to 4.4.0.1858 -->

> **In 1.0.0.151–3.02, 3.13–4.3**
>
> A client shows the notice for `PlayerDisconnected` only in play, only where it
> holds the champion the message names, other than its own, and only on the side
> the message's flags choose.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client started again for a match in progress knows nothing of it, and joins as at the start: a server takes it through [Joining a match](joining.md) from registering to `StartGame`, with a spawn run that states the field as it stands, and a `ClockSync`.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.11.0.306, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.10, 4.17, 4.20–4.21**
>
> `MatchStarted` follows that `ClockSync`, or the client counts match time from its own start.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.6, 3.10, 4.4, 4.17, 4.20–4.21**
>
> A client the server drops with the reason 6, which means its player was away, shows that, and does not connect again.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> The reason a client is dropped for is the data of ENet's disconnect command. A connection that times out counts as one dropped with the reason 0.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client the server drops with the reason that means its player was away shows that, and does not connect again.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client dropped during play with the reason 6, which means its player was away, shows that, and does not connect again.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A client sends `ReconnectedInMatch` on every connection it makes, the first
> included, with a byte that is 0 where the match is in play and 1 otherwise.
>
> `Reconnected` announces that a player came back. A client shows it in chat for
> any other player, ally or enemy.

<!-- holds from 0.9.25.36 up to 1.0.0.25, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140 -->

> **In 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139**
>
> `Reconnected` announces that a player came back.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132**
>
> A client dropped during play connects again only where its player agrees: for the reason 0 it asks, and on a yes connects again, showing that it is reconnecting until it is back or its player cancels. For any other reason but the one that means its player was away, it shows that it could not connect again.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.141 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96–1.0.0.140**
>
> Where `Reconnected` names the client's own, the client resynchronises until `ResyncEnded`.

<!-- holds from 1.0.0.96 up to 1.0.0.141 -->

> **In 1.0.0.96–1.0.0.140**
>
> While it resynchronises, a client ignores `SpawnFromBarracks`, `SpawnUnit` and
> `CreateNeutral` naming a unit it already holds.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.132 up to 1.0.0.133 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.132**
>
> A client whose connection drops before play begins, once the registration
> answer has given it its own client id, leaves rather than connecting again.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> While it resynchronises, a client ignores `SpawnFromBarracks`, `SpawnUnit` and
> `CreateNeutral` naming a unit it already holds, a `CreateNeutral` or a
> `SpawnUnit` for a unit it does not hold whose `asset` is empty, a
> `SpawnFromBarracks` for a unit it does not hold whose `kind` is above 4, and a
> `UnitDied` naming a unit it does not hold.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A client sends `ReconnectedInMatch` right after the registration answer.
>
> While it resynchronises, a client ignores `SpawnFromBarracks`, `SpawnUnit` and
> `CreateNeutral` naming a unit it already holds, a `CreateNeutral` or a
> `SpawnUnit` for a unit it does not hold whose `asset` is empty, and a
> `SpawnFromBarracks` for a unit it does not hold whose `kind` is above 4.

<!-- holds from 1.0.0.96 up to 1.0.0.141 -->

> **In 1.0.0.96–1.0.0.140**
>
> While it resynchronises, a client also ignores a `CreateNeutral` or a
> `SpawnUnit` for a unit it does not hold whose `asset` is empty, and a
> `SpawnFromBarracks` for a unit it does not hold whose `kind` is above 4.

<!-- holds from 1.0.0.110 up to 1.0.0.141 -->

> **In 1.0.0.110–1.0.0.140**
>
> While it resynchronises, a client ignores a `UnitDied` for a unit it does not hold.
>
> A client dropped during play keeps every unit, missile and particle it held, and the numbers it remembers for paths and `Replication`: it asks for no status and no version, and waits for nothing. A server brings it back with `Registered`, then `Reconnected` naming the client's own id, a create message for each unit it lacks and the removal of each that is gone, the state of the rest as it stands, with those numbers carried on, and `ResyncEnded`.
>
> A server MUST NOT send such a client `SpawnStart`, which returns it to spawning, or `CreateChampion` for a champion it holds.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client whose connection drops before play begins leaves rather than
> connecting again.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328 -->

> **In 1.0.0.140, 3.03, 3.6**
>
> Where a setting of its own allows it, a client dropped during play connects
> again at once by itself, for any reason but the one that means its player was
> away, and shows its player that it is reconnecting while it does. Where that
> setting is off, it asks its player for the reason 0 whether to connect again,
> and for any reason but that and the one that means its player was away shows
> that it could not connect again.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> As the client ships, that setting is off.

<!-- holds from 1.0.0.86 up to 1.0.0.87, from 3.6.0.388 up to 3.7.0.328 -->

> **In 1.0.0.86, 3.6**
>
> A client sends `ReconnectedInMatch` as the `Registered` naming its own player
> id arrives, not as the connection is made.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.150, 3.10**
>
> Where a setting of its own allows it, a client dropped during play connects
> again at once by itself, for any reason but 6, which means its player was away, and shows its player that it is reconnecting while it does. Where that
> setting is off, it asks its player for the reason 0 whether to connect again,
> and for any reason but that and 6 shows
> that it could not connect again.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends `ReconnectedInMatch` as the `Registered` naming its own player
> id arrives, not as the connection is made, and only while the match is in
> play.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.10, 3.13, 4.4, 4.17–4.21**
>
> `Reconnected` announces that another player came back. A client shows it for
> an ally, or for anyone while it watches the match, but not where it names its
> own client.

<!-- holds from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233 -->

> **In 3.11–3.12, 3.14–4.3, 4.5–4.16**
>
> `Reconnected` announces that another player came back.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.10, 3.13, 4.4**
>
> A client whose connection drops before play begins leaves rather than
> connecting again once it knows its own client id, and connects again before
> then.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.150, 3.10, 3.13**
>
> A client sends `ReconnectedInMatch` as the `Registered` naming its own player id arrives, not as the connection is made, and only while the match is in play. A watching client sends none.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client that loses its connection before `StartGame`, once it knows its own client id, closes without sending anything and does not connect again. One that does not know it yet connects again.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Where a setting of its own allows it, a client dropped during play connects
> again at once by itself, for any reason but the one that means its player was
> away. Where that setting is off, it asks its player for the reason 0 whether
> to connect again, and for any reason but that and the one that means its
> player was away shows that it could not connect again. A client registers again
> on every connection it makes, a new one after a drop included.
>
> A client sends `ReconnectedInMatch` as the `Registered` naming its own player id arrives, not as the connection is made, and only while the match is in play. A watching client sends none.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client dropped during play connects again by itself, registers again, and sends `ReconnectedInMatch` for each `Registered` naming its own player id that arrives in play, so the server's answer to the registration comes first, and a second such answer brings another.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client dropped during play connects again by itself, registers again, and
> sends `ReconnectedInMatch` right after the registration answer.

<!-- holds from 1.0.0.143 up to 5.1.0.0 -->

> **In 1.0.0.143–4.21**
>
> [Objects and identifiers](objects.md#a-soft-reconnect) says what `SoftReconnect` does.

<!-- holds from 1.0.0.143 up to 5.1.0.0 -->

> **In 1.0.0.143–4.21**
>
> A server MUST NOT send `SpawnStart` to a client that connects again by itself
> after a drop: it returns the client to spawning, from which only another
> `StartGame` brings it back into play.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> A client dropped during play connects again to the same address and port, and shows its player that it is reconnecting until it is back. It goes on where it was: it asks for no status and no version, loads nothing, and keeps every seat, name and identifier it held. A server answers the reconnection with `SoftReconnect`.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> A client whose connection drops after `GameEnded` keeps its end screen up and does not connect again.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> After `Registered`, a client that connects again by itself sends
> `ReconnectedInMatch`, and one started afresh sends `QueryStatus`: that tells a
> server which of the two it is.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A server answers a client that connects again during play with `SoftReconnect`.

<!-- holds from 1.0.0.143 up to 1.0.0.150 -->

> **In 1.0.0.143–1.0.0.149**
>
> A client that connects again by itself goes on where it was: it asks for no status and no version, and keeps every unit it held.

<!-- holds from 1.0.0.150 up to 3.12.0.251 -->

> **In 1.0.0.150–3.11**
>
> A client that connects again by itself goes on where it was: it asks for no status and no version, and keeps every unit it held. `ReconnectedInMatch` tells it from one started afresh, which sends `QueryStatus`. A server brings it back with `Registered`, then `SoftReconnect` with the stage that marks, a create message for each unit it is to keep and their state as it stands, `SoftReconnect` with the stage that removes, and `Reconnected`.

<!-- holds from 3.12.0.251 up to 5.1.0.0 -->

> **In 3.12–4.21**
>
> A server brings back a client that connects again by itself with these, in this order:
>
> 1. `Registered` for every seat, and `MatchIdentity`;
> 2. `SoftReconnect` with the stage that marks;
> 3. for each champion, `CreateChampion`, `Loadout`, its whole inventory in `InventorySnapshot`, `ChampionStats`, `SpellUpgraded` for the rank of each spell, `SpellSlotChanged` for each slot that changed, then `EnterSight` and `EnterLocalSight` where its side sees it, and for its own champion `SpellCooldown` for each spell still cooling and `ShopEnabled`;
> 4. `CreateTurret` for each turret still standing, and `InhibitorState` for each inhibitor that is down;
> 5. the camps, in `CampOpened`, then an `EnterSight` for each minion, monster and other unit in sight, holding the message that creates it;
> 6. the effects each unit has;
> 7. `NexusIdle`, `Paused` where the match is held, and `ClockSync`;
> 8. `MapProp` for each prop, `ScoreAdded`, `MatchStarted` and `MinimapIcon`;
> 9. `SoftReconnect` with the stage that removes, and `Reconnected`.
>
> It sends nothing for a turret that fell. `Replication` can go on throughout.

<!-- holds from 4.10.0.369 up to 5.1.0.0 -->

> **In 4.10–4.21**
>
> An `EnterLocalSight` goes with each turret, minion, monster and other unit it creates again.

<!-- holds from 4.9.0.239 up to 5.1.0.0 -->

> **In 4.9–4.21**
>
> `CampMarker` for each camp goes with the `CampOpened` messages.

<!-- holds from 0.9.25.24 up to 1.0.0.127, from 1.0.0.140 up to 3.7.0.328,
     from 3.10.0.237 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.126, 1.0.0.140–3.6, 3.10–4.4, 4.17, 4.20–4.21**
>
> ## Staying connected
>
> When a connection counts as lost.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A client gives up on a connection where a reliable message it sent goes
> unacknowledged for 30 seconds, while loading and in play alike.

<!-- holds from 1.0.0.140 up to 3.7.0.328, from 3.10.0.237 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140–3.6, 3.10–4.4, 4.17, 4.20–4.21**
>
> Once loading is done, a client gives up on a connection where a reliable
> message it sent goes unacknowledged for 15 seconds.
>
> Before loading is done, a client waits 60 seconds for an acknowledgement rather
> than 15.

<!-- holds from 3.10.0.237 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 3.10–4.4, 4.17, 4.20–4.21**
>
> Where it has heard nothing for 5 seconds in play, a client shows its player
> that it is trying to reconnect, and clears the notice as soon as anything
> arrives.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> In play a client sends nothing merely to show it is still there. With no input from its player it sends its answers to what it is sent, its view reports (`Camera`), which go out again until a server answers them ([Ordering](ordering.md#what-a-server-answers)), `StatsRequest` and `CameraLock` as play starts, `GameOptions` as its own champion comes into sight, and a `ZoomReport` where its view goes further out than it allows.

<!-- messages -->

# Joining a match

What passes between a client and a server from connection until play begins,
in order.

<!-- holds from 1.0.0.119 up to 1.0.0.124 -->

> **In 1.0.0.119–1.0.0.123**
>
> A server's messages come in this order:
>
> 1. `Registered` for each player's seat, as the client registers, and then `MatchIdentity`;
> 2. `QueryStatusAnswer`, answering whether the server is ready, and then `VersionSync`, answering the client's build;
> 3. `Roster`, with each seat's `SeatName` and `SeatChampion`;
> 4. `SpawnStart`, the units and objects of the match, and `SpawnEnd`;
> 5. `StartGame`, once the client is ready;
> 6. `ClockSync`, which starts the match clock.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> A server's messages come in this order:
>
> 1. `Registered` for each player's seat, as the client registers, and then `MatchIdentity`;
> 2. `QueryStatusAnswer`, answering whether the server is ready, and then `VersionSync`, answering the client's build;
> 3. `Roster`, with each seat's `SeatName` and `SeatChampion`;
> 4. `SpawnStart`, the units and objects of the match, and `SpawnEnd`;
> 5. `StartGame`, once the client is ready;
> 6. `ClockSync`, which starts the match clock, and `MatchStarted`.

## Starting a client

A client learns where to connect from its command line. It takes three
arguments it needs nothing in, which can be empty, and then a fourth holding
four words: the server's IPv4 address, its UDP port,
the key (see [Transport](transport.md)), and the player id the client registers
as. The client
connects to that address and port, registers as that player, and enciphers its
proof under that key.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.96**
>
> A client finds each argument between a pair of double quotes, and reads
> nothing outside them.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client whose command line holds no double quote ends.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> Any whitespace separates the words of the fourth argument.

<!-- holds from 0.9.25.24 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.9.25.24–1.0.0.96, 1.0.0.110–1.0.0.132, 1.0.0.140, 1.0.0.150–3.6, 3.10**
>
> A client whose command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 0.9.25.24 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.133 -->

> **In 0.9.25.24–1.0.0.96, 1.0.0.110–1.0.0.132**
>
> A client whose command line holds no double quote takes the command line it
> saved on an earlier run instead.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Whitespace separates a client's arguments, and double quotes group words into
> one. A client given no arguments takes the command line it saved on an
> earlier run instead, and one given one to three ends, unless its one argument
> holds `.rofl`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Whitespace separates a client's arguments, and double quotes group words into
> one. A client given no arguments takes the command line it saved on an
> earlier run instead, and one given one to three ends, unless its one argument
> names a replay.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> Whitespace separates a client's arguments, and double quotes group words into one; any whitespace separates the words of the fourth argument.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client given one argument holding `.rofl` plays that replay; given fewer than four otherwise, it shows an error naming how many it was given. One whose fourth argument holds `.rofl` plays that replay, and one whose command line holds `.rep` anywhere plays a replay rather than connecting.
>
> A client plays a match back, rather than playing in it, after any of five
> start-ups: a command line holding `.rep` anywhere, which a client checks
> first, and after which the client ends when the match does; exactly one
> argument holding `.rofl`; a fourth argument holding `.rofl`; a fourth argument
> holding the word `spectator`, which follows the match live; or a fourth
> argument holding the word `replay`. Each shows the match through the spectator
> interface, and none as its player would see it.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client given one argument holding `.rofl`, or a command line holding `.rep` anywhere, plays a replay rather than connecting; given fewer than four arguments otherwise, it shows a notice and ends. One whose fourth argument holds `spectator`, `replay` or `.rofl` anywhere does not connect as a player (see [Watching a match](spectating.md)).

<!-- holds from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.13, 4.4**
>
> A client given one argument holding `.rofl` plays that replay, as does one whose
> fourth argument holds it.

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> A client looks for these words in its arguments alone, not in its own path, and
> letter case counts. One kept in a folder such as `my.replays` joins a match,
> unless an argument names that folder.

## Registering

A client's first payload is `Register`, on the registration channel.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers.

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
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client waits for the `Registered` naming its own player id as long as it takes, and offers its player no choice.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17–4.21**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A client goes by the pairs `Registered` gives it, of a client id and a player
> id, for names, sides and loading cards.

<!-- holds from 3.10.0.237 up to 4.18.0.271, from 4.21.0.379 up to 5.1.0.0 -->

> **In 3.10–4.17, 4.21**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing, save that one naming the client's own player id always gives the client that client id as its own.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.4, 4.17–4.21**
>
> A client goes by the pairs `Registered` gives it, of a client id and a player
> id, for names, sides and loading cards. It takes a `Registered` whenever it
> arrives, while loading or in play.

## Asking whether a server is ready

`QueryStatus` carries a client's question whether the server is ready, and
`QueryStatusAnswer` the answer. A client pairs no answer with a query: one
ready answer is enough, and a query it sends after that answer needs none.
Until a ready answer arrives, a client stays on a black screen and goes no
further.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150–3.6, 3.10, 3.13, 4.4, 4.17–4.21**
>
> Once registered, a client sends `QueryStatus` over and over until a
> `QueryStatusAnswer` says the server is ready.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client waits 500 milliseconds before each `QueryStatus` it sends.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client waits 10 milliseconds before each `QueryStatus` it sends.

## Stating a build

`ClientVersion` carries the build a client runs.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A server answers with `VersionSync`, and a client loads only where its `buildMatches` is set.

<!-- holds from 0.8.13.26 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 3.14.0.700,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 0.8.13.26–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150–3.13, 4.4–4.21**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `VersionSync` names neither the map nor anyone at the match.
> [Space](space.md#maps) says which map a client loads.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `VersionSync` names the map to load and everyone at the match.

<!-- holds from 3.10.0.237 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.21.0.379 -->

> **In 3.10–3.13, 4.4–4.20**
>
> With `agreement.buildMatches` clear, the client shows its player its own
> version text beside the one the message carries, and ends.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> With `buildMatches` clear, the client shows its player its own version text beside
> the one the message carries, and ends. It never compares the two itself.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A seat's card on the loading screen draws the seat's `icon`, and icon 0 for a
> negative number.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> A card draws icon 0 for a number with no art too.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client never compares its own build text with the one `VersionSync` carries:
> the message's text appears only in the notice a clear `agreement.buildMatches`
> brings. `agreement.matched` changes some of what chat and the options offer,
> and nothing about loading. A server leaves `reportsToFile` and
> `reportingReady` clear, since they have a client write metrics to a file of
> its own and report to the addresses the message carries.
>
> No bit of `features` is needed for a match to load, and a match with every
> bit
> clear has none of the features. A server leaves the bits that report metrics
> clear.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74–1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4–4.17, 4.20–4.21**
>
> ## Taking a seat
>
> How a client comes to hold a seat in the match.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.6, 3.10, 3.13, 4.17, 4.20–4.21**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster channel.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74–1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.4, 4.17–4.21**
>
> Every seat a player holds needs its place in `Roster`, its `SeatName` and its
> `SeatChampion`; a client shows a seat it lacks them for as an empty card. A
> later `SeatName` replaces the one before it. A client whose own seat `Roster`
> leaves out knows no side for its player, and announcements meant for allies
> do
> not show.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> Every seat a player holds needs its place in `Roster`, its `SeatName` and its `SeatChampion`.
>
> A later `SeatName` replaces the one before it.

## Loading

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> `LoadingProgress` carries a client's report of how far loading has got.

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
> A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.20–4.21**
>
> A client sends `LoadingProgress` repeatedly through loading.

<!-- holds from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.4, 4.17**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly through loading, and about every half second between `ClientReady` and `StartGame`. It waits for `StartGame` without limit while its connection lasts.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client waits for `StartGame` without limit while its connection lasts.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly through loading, and about every 0.4 seconds between `ClientReady` and `StartGame`.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74–1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150–3.03, 3.6, 3.10, 3.13, 4.17, 4.20–4.21**
>
> A client goes on reporting after its progress reaches 100, until play begins.

No client's loading waits on another seat's.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233, from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A client writes zero where its player id goes in `LoadingProgress`.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A client writes all ones where its player id goes in `LoadingProgress`.

<!-- holds from 1.0.0.96 up to 3.13.0.399, from 3.14.0.700 up to 5.1.0.0 -->

> **In 1.0.0.96–3.12, 3.14–4.21**
>
> The loading screen shows a card for each player: it takes its place on the
> screen from the place of the player's seat in the `Roster`, and its name from
> that player's `SeatName`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client finds the card's client through the player that `SeatName` names and that player's `Registered`, so two seats of one name show one client's figures, and the latest `SeatLoadProgress` for that client gives the card its progress. The first `SeatLoadProgress` once that player's `SeatChampion` has arrived sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then the `level` and the summoner spells of the `VersionSync` seat whose player id the `SeatLoadProgress` names. Where no seat has that player id, the card is set up without them. A card shows the ping where its seat's `level` is below 120. A card with no `SeatName`, no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> The registration answers (`Registered`) pair each player with a client id, and the latest `SeatLoadProgress` for that client gives the card its progress. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then the `level` and the summoner spells of the `VersionSync` seat whose player id the `SeatLoadProgress` names. Where no seat has that player id, the card is set up without them. A card shows the ping where its seat's `level` is below 120. A card with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client finds the card's client through the player that `SeatName` names and that player's `Registered`, so two seats of one name show one client's figures, and the latest `SeatLoadProgress` for that client gives the card its progress. The first `SeatLoadProgress` once that player's `SeatChampion` has arrived sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then the `level` and the summoner spells of the `VersionSync` seat whose player id the `SeatLoadProgress` names. Where no seat has that player id, the card is set up without them. A card shows the ping where its seat's `level` is below 120. A card with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.141–1.0.0.149, 1.0.0.151–3.02**
>
> The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card with no `SeatChampion` yet shows a black portrait, and one with no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> The registration answers (`Registered`) pair each player with a client id, and the latest `SeatLoadProgress` for that client gives the card its progress and its ping, which a card shows where its seat's `level` is below 120. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, and its level and summoner spells from the `VersionSync` seat whose player id that `SeatLoadProgress` names, none where no seat has it. A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.03.0.198 up to 3.04.0.78, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.140, 3.03, 3.10, 4.4–4.21**
>
> The registration answers (`Registered`) pair each player with a client id, and the latest `SeatLoadProgress` for that client gives the card its progress and, on the client's own card only, its ping. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.140, 4.4, 4.17, 4.20–4.21**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client writes its own client id where its player id goes in
> `LoadingProgress`, in the low four bytes with zeros above.

<!-- holds from 3.10.0.237 up to 3.13.0.399,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 3.10–3.12, 4.4–4.21**
>
> The loading screen picks the card a `SeatLoadProgress` updates by the client id it carries, not by its player id.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> The loading screen shows a card for each player: it takes its place on the
> screen from the place of the player's seat in the `Roster`, and its name from
> that player's `SeatName`.
>
> The registration answers (`Registered`) pair each player with a client id, and the latest `SeatLoadProgress` for that client gives the card its progress and its ping. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin. A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.126 up to 1.0.0.151 -->

> **In 1.0.0.126–1.0.0.150**
>
> No card shows a seat's `icon`: a client draws it on the scoreboard in play, and nothing for a negative number.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A seat is a bot's
> where its `flags` is not zero, whatever its bits, and the card of a bot takes
> its name from the client's own name for that bot, not from the seat's
> `botName`. No bit of `flags` chooses older portrait art.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client draws its own card only as a server returns its own reports.
>
> From the `VersionSync` seat a card takes:
>
> - the two summoner spells, as the name hashes of the spells, each drawn as
>   its
>   icon, or as a plain square for zero or a hash that names no spell;
> - the profile icon, the art of icon 0 for a negative number or one with no
>   art;
> - the standing, drawn as a frame over the card where the client's own images
>   have one of that name (UNRANKED and BRONZE draw nothing);
> - from the flags, bit 1, which shows the skin's older portrait art where it
>   has one.
>
> A seat's level is not drawn. A seat with flags bit 0 set is a bot's, and the
> client draws its card from the seat alone, needing no other message: the
> client's own name for a bot of that champion (not the seat's bot name), the
> champion's portrait in the bot's skin with the skin's name, summoner spells
> the client's own data picks for the champion, mode and difficulty, and 100%.
> A seat on neither side 100 nor 200 has no card.
>
> Between the two rows, where both have a card, a client shows the two sides'
> team names, each as its tag in square brackets, a space and its name, and
> nothing for a side whose name is empty: names `Team 1` and `Team 2` under tags
> `T1` and `T2` show as `[T1] Team 1` and `[T2] Team 2` either side of the
> versus emblem. A tip set in `VersionSync` to show on the loading screen takes
> their place for its duration, and then they appear. A variant named in
> `VersionSync` can give the screen a background picture named for it; with no
> variant, the screen has none.
>
> A card shows one badge: the ally badge for the card's own side, otherwise
> the enemy badge, each drawn where it is one of the badges the client's own
> data names.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> From the `VersionSync` seat a card takes the two summoner spells, each drawn
> as its icon, the profile icon, and the standing, drawn as a frame over the
> card.
>
> A card shows a seat's ally badge where it is not zero and the client is on
> the card's side or on neither side, and the seat's enemy badge otherwise, an
> ally badge of zero included. A badge is drawn only where it is one of the
> badges the client knows.

## The spawn run

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.140–3.6, 3.10, 3.13, 4.17, 4.20–4.21**
>
> A client sends `CharacterSelected` once, when the character its player plays
> is settled.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends `CharacterSelected` as it finishes loading, just before it
> shows that it waits for the other players.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60**
>
> A client drops nothing for arriving before `CharacterSelected`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client still creates the units of a spawn run whose `SpawnStart` arrives
> before `CharacterSelected`. A `StartGame` arriving after `VersionSync` but
> before `CharacterSelected` starts the match's music and announcements and
> locks the camera, but does not end loading; one arriving after
> `CharacterSelected` ends loading and starts the match, doing all of that
> again.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client keeps a `StartGame` that arrives once it has sent
> `CharacterSelected`, and its loading then ends. It loses one that arrives
> before it begins building the match's world, and one that a `SpawnStart`
> follows. A server MUST send `StartGame` after `CharacterSelected` arrives,
> because a client stays loading until it keeps one.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.96, 1.0.0.126**
>
> Before `CharacterSelected`, a client drops only what [Units](units.md) says it
> drops.

<!-- holds from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.10, 3.13**
>
> Until it sends `CharacterSelected`, a client drops every message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress`, `GameEnded` and `ModuleData`, apart from what arrives on the registration and roster channels,
> and keeps nothing it drops for later. A server MUST NOT send any of the spawn
> run before `CharacterSelected` arrives.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends `CharacterSelected` once, as it finishes loading.
>
> Until it sends `CharacterSelected`, a client drops every game message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress`,
> `GameEnded` and `ModuleData`, and keeps nothing it drops for later. A server
> MUST NOT send any of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> Until it sends `CharacterSelected`, a client drops every game message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress` and
> `GameEnded`, and keeps nothing it drops for later. A server MUST NOT send any
> of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> Just before `CharacterSelected`, a client sends a `LoadingProgress` at 100
> with its loaded bit set.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140–1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

A run carries:

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret`;
> - for each inhibitor and nexus, an `EnterSight`;
> - a `RegionAdded` for each region standing by then, which is none as a match starts;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 0.9.22.14 up to 0.9.25.36 -->

> **In 0.9.22.14–0.9.25.35**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map with inhibitors;
> - a `RegionAdded` for each region standing by then, which is none as a match starts;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 0.9.25.36 up to 1.0.0.110 -->

> **In 0.9.25.36–1.0.0.109**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map with inhibitors;
> - a `RegionAdded` for each region standing by then, which is none as a match starts;
> - an `EnterLocalSight` for any of those units.

<!-- holds from 1.0.0.110 up to 4.4.0.1858 -->

> **In 1.0.0.110–4.3**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map with inhibitors;
> - a `RegionAdded` for each region standing by then, which is none as a match starts, and a `MapProp` for each prop;
> - an `EnterLocalSight` for any of those units.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map with inhibitors (see [Replication](replication.md));
> - a `RegionAdded` for each region standing by then, which is none as a match starts, and a `MapProp` for each prop;
> - an `EnterLocalSight` for any of those units.

<!-- holds from 0.9.25.36 up to 5.1.0.0 -->

> **In 0.9.25.36–4.21**
>
> A server SHOULD send `EnterLocalSight` for each unit, the player's own champion aside, whose health bar that player is to see.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.150 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.150, 3.10, 3.13, 4.4–4.21**
>
> A server SHOULD send it for the player's own champion too, or no `FloatingText` or `UnitText` shows over that champion.

<!-- holds from 0.8.13.26 up to 1.0.0.140 -->

> **In 0.8.13.26–1.0.0.139**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 3.03.0.198 up to 3.04.0.78,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140, 3.03, 3.13, 4.4–4.17, 4.20–4.21**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

<!-- holds from 1.0.0.141 up to 3.03.0.198, from 3.04.0.78 up to 3.13.0.399,
     from 3.14.0.700 up to 4.4.0.1858, from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.141–3.02, 3.04–3.12, 3.14–4.3, 4.18–4.19**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`.

Within the run, the message that creates a unit comes before any other that names it (see [Ordering](ordering.md)).

In a run a server MUST send at least the `CreateChampion` carrying the client's
own client id, and `SpawnEnd`.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> A server sends the `EnterSight` that places each champion the client's side sees before `StartGame` or right after it, and those champions' first `Replication` batches right after it (see [Vision](vision.md) and [Replication](replication.md)).

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> In the run, a server sends a `SpellCooldown` for each spell of each champion;
> of the clients that play, only the champion's own is sent it. `ItemAdded` goes
> out for each item a champion starts with, in the run or right after it.

<!-- holds from 4.9.0.239 up to 5.1.0.0 -->

> **In 4.9–4.21**
>
> The run also carries a `CampMarker` for each camp, before `SpawnEnd`.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A client shows a bot from its seat in `VersionSync` alone, and needs no `Registered` for it.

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
> Given a run of only the `CreateChampion` carrying its own client id and
> `SpawnEnd`, a client still enters play, showing its champion's health and
> resource; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 0.9.25.36 up to 1.0.0.25,
     from 1.0.0.61 up to 1.0.0.74, from 1.0.0.75 up to 1.0.0.86,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233, from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> Given a run of only the `CreateChampion` carrying its own client id and
> `SpawnEnd`, a client still enters play, showing its champion's health and
> resource.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.147 up to 1.0.0.148, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.8.0.226 up to 3.9.0.491, from 3.10.0.237 up to 4.11.0.386, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.147, 1.0.0.150, 3.03, 3.8, 3.10–4.10, 4.17, 4.20–4.21**
>
> When `SpawnEnd` arrives, a client destroys every turret of the map that no
> `CreateTurret` named. Before `SpawnEnd`, a server MUST send `CreateTurret` for
> each turret still standing; to a client that starts afresh in a match under
> way, it sends nothing for a turret that has fallen.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `SpellUpgraded` gives a client that starts afresh in a match under way the rank of each spell.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> ## Starting play

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 4.17–4.21**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110**
>
> A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> A server MUST answer with `StartGame`.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.126, 3.10, 4.4**
>
> A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)). [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 4.17, 4.20–4.21**
>
> A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Between `ClientReady` and `StartGame` a client keeps its loading screen up with
> its own progress full.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Between `ClientReady` and `StartGame` a client acts on every message as it does in play, save that it drops `Chat` and shows nothing for `PlayerDisconnected`, taking what has arrived, in order, every half a second. A `StartGame` arriving once play has begun changes nothing.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> Between `ClientReady` and `StartGame` a client acts on every message as it does in play, in the order they arrive, save that it shows nothing for `PlayerDisconnected`. A `StartGame` arriving once play has begun changes nothing.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> Between `ClientReady` and `StartGame` a client acts on every message as it does in play, in the order they arrive, save that it drops `Chat` and shows nothing for `PlayerDisconnected`. A `StartGame` arriving once play has begun changes nothing.

<!-- messages -->

# Joining a match

What passes between a client and a server from connection until play begins,
in order.

## Starting a client

A client learns where to connect from its command line. It takes three
arguments it needs nothing in, which can be empty, and then a fourth holding
four words: the server's IPv4 address, its UDP port,
the key (see [Transport](transport.md)), and the player id the client registers
as. The client
connects to that address and port, registers as that player, and enciphers its
proof under that key.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client finds each argument between a pair of double quotes, and reads
> nothing outside them.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A client finds each argument between a pair of double quotes, and reads
> nothing outside them.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client whose command line holds no double quote ends.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Any whitespace separates the words of the fourth argument. A client whose
> command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> Any whitespace separates the words of the fourth argument.

<!-- holds from 1.0.0.110 up to 1.0.0.133 -->

> **In 1.0.0.110–1.0.0.132**
>
> Any whitespace separates the words of the fourth argument. A client whose
> command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> Any whitespace separates the words of the fourth argument.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Any whitespace separates the words of the fourth argument. A client whose
> command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Any whitespace separates the words of the fourth argument.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> Any whitespace separates the words of the fourth argument. A client whose
> command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> Any whitespace separates the words of the fourth argument.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Any whitespace separates the words of the fourth argument. A client whose
> command line holds `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A client whose command line holds no double quote takes the command line it
> saved on an earlier run instead.

<!-- holds from 1.0.0.110 up to 1.0.0.133 -->

> **In 1.0.0.110–1.0.0.132**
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

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Whitespace separates a client's arguments, and double quotes group words into
> one; any whitespace separates the words of the fourth argument. A client
> given one argument holding `.rofl` plays that replay; given fewer than four
> otherwise, it shows an error naming how many it was given. One whose fourth
> argument holds `.rofl` plays that replay, and one whose command line holds
> `.rep` anywhere plays a replay rather than connecting.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Playing a replay, in this book, is any of five start-ups: a command line holding `.rep` anywhere, which a client checks first and which also ends it when the match ends; exactly one argument holding `.rofl`; a fourth argument holding `.rofl`; a fourth argument holding the word `spectator`, which follows the match live; or a fourth argument holding the word `replay`. Each shows the match through the spectator interface, and none as its player would see it.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> Whitespace separates a client's arguments, and double quotes group words into
> one; any whitespace separates the words of the fourth argument.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Whitespace separates a client's arguments, and double quotes group words into
> one; any whitespace separates the words of the fourth argument. A client
> given one argument holding `.rofl`, or a command line holding `.rep`
> anywhere, plays a replay rather than connecting; given fewer than four
> arguments otherwise, it shows a notice and ends. One whose fourth argument
> holds `spectator`, `replay` or `.rofl` anywhere does not connect as a player
> (see [Watching a match](spectating.md)).

## Registering

A client's first payload is `Register`, on the registration channel.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> [Objects and identifiers](objects.md#how-they-relate) says how a server answers it and what a client takes from the answers. [Leaving and coming back](match.md#leaving-and-coming-back) says when a client sends `ReconnectedInMatch`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client waits for the `Registered` naming its own player id as long as it takes, and offers its player no choice.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client waits 30 seconds for the `Registered` naming its own player id. Then it offers its player to wait another 30 seconds or to give up, and leaves on giving up.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Whether a client waits 30 seconds for the `Registered` naming its own player id, then offers its player to wait another 30 seconds or to give up, and leaves on giving up, is not recorded.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client uses which client id stands for which player for names, sides and loading cards. It takes a `Registered` whenever it arrives, while loading or in play.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A client uses which client id stands for which player for names, sides and loading cards.

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> The first `Registered` for a client id stands, and a later one for the same client id changes nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client uses which client id stands for which player for names, sides and loading cards. It takes a `Registered` whenever it arrives, while loading or in play.

## Asking whether a server is ready

`QueryStatus` carries a client's question whether the server is ready, and
`QueryStatusAnswer` the answer. A client pairs no answer with a query: one
ready answer is enough, and a query it sends after that answer needs none.
Until a ready answer arrives, a client stays on a black screen and goes no
further.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.86 up to 1.0.0.111 -->

> **In 1.0.0.86–1.0.0.110**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A client then sends `QueryStatus` over and over until a `QueryStatusAnswer`
> says the server is ready.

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

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server answers with `VersionSync`, and a client loads only where its `agreement` says the builds agree.

<!-- holds from 0.8.13.26 up to 1.0.0.127 -->

> **In 0.8.13.26–1.0.0.126**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 1.0.0.150 up to 3.14.0.700 -->

> **In 1.0.0.150–3.13**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> Once an answer says the server is ready, a client sends `ClientVersion`
> once.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `VersionSync` names neither the map nor anyone at the match.
> [Space](space.md#maps) says which map a client loads.

<!-- holds from 0.9.25.24 up to 4.21.0.0 -->

> **In 0.9.25.24–4.20**
>
> `VersionSync` names the map to load and everyone at the match.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> With `agreement.buildMatches` clear, the client shows its player its own
> version text beside the one the message carries, and ends.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> With `agreement.buildMatches` clear, the client shows its player its own
> version text beside the one the message carries, and ends.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client never compares the two otherwise: the message's
> build text appears only in that notice. `agreement.matched` changes some of
> what chat and the options offer, and nothing about loading. A server leaves
> `reportsToFile` and `reportingReady` clear, since they have a client write
> metrics to a file of its own and report to the addresses the message carries.
>
> No bit of `features` is needed for a match to load, and a match with every
> bit
> clear has none of the features. A server leaves the bits that report metrics
> clear.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> ## Taking a seat

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> ## Taking a seat

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> ## Taking a seat

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> ## Taking a seat

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> ## Taking a seat

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> ## Taking a seat

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> ## Taking a seat

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> ## Taking a seat

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> ## Taking a seat

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> ## Taking a seat

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> ## Taking a seat

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> ## Taking a seat

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## Taking a seat

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## Taking a seat

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> ## Taking a seat

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> How a client comes to hold a seat in the match.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> How a client comes to hold a seat in the match.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> How a client comes to hold a seat in the match.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> How a client comes to hold a seat in the match.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> How a client comes to hold a seat in the match.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> How a client comes to hold a seat in the match.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> How a client comes to hold a seat in the match.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> How a client comes to hold a seat in the match.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> How a client comes to hold a seat in the match.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster channel.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> Whether a client sends `JoinSide` on the roster channel straight after
> `VersionSync` is not recorded.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Straight after `VersionSync`, a client sends `JoinSide` on the roster
> channel.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server answers `JoinSide` with one `Roster`, then a `SeatName` and a `SeatChampion` for each seat a player holds.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Every seat a player holds needs its place in `Roster`, its `SeatName` and its
> `SeatChampion`; a client shows a seat it lacks them for as an empty card. A
> later `SeatName` replaces the one before it. A client whose own seat `Roster`
> leaves out knows no side for its player, and announcements meant for allies
> do
> not show.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Every seat a player holds needs its place in `Roster`, its `SeatName` and its
> `SeatChampion`; a client shows a seat it lacks them for as an empty card. A
> later `SeatName` replaces the one before it. A client whose own seat `Roster`
> leaves out knows no side for its player, and announcements meant for allies
> do
> not show.

## Loading

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `LoadingProgress` carries a client's report of how far loading has got.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `LoadingProgress` carries a client's report of how far loading has got. A server answers each report with `SeatLoadProgress`, carrying the report's figures under the seat that reported.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.86 up to 1.0.0.111 -->

> **In 1.0.0.86–1.0.0.110**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client reports how far loading has got with `LoadingProgress`, repeatedly
> through loading.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Whether a client goes on reporting after its progress reaches 100, until play
> begins, is not recorded.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client goes on reporting after its progress reaches 100, until play begins.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client goes on reporting after its progress reaches 100, until play begins.

A client waits on no other seat.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `SpawnStart`, `SpawnEnd` and `StartGame` are what move a client on, and of the three only `StartGame` ends its loading. A server that means its players to begin together holds back its answer, `StartGame`, from each of them until every client has sent `ClientReady`.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A client writes zero where its player id goes in `LoadingProgress`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. A client finds the
> card's client through the player that `SeatName` names and that player's
> `Registered`, so two seats of one name show one client's figures, and the
> latest `SeatLoadProgress` for that client gives the card its progress. The
> first `SeatLoadProgress` once that player's `SeatChampion` has arrived sets
> the card up: its portrait and the champion's name, from that
> `SeatChampion`'s champion and skin, then the `level` and the summoner spells
> of the `VersionSync` seat whose player id the `SeatLoadProgress` names. Where
> no seat has that player id, the card is set up without them. A card shows the
> ping where its seat's `level` is below 120. A card with no `SeatName`, no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> A card shows the ping where its seat's `level` is below 120.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress. The first
> `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its
> portrait and the champion's name, from that `SeatChampion`'s champion and
> skin, then the `level` and the summoner spells of the `VersionSync` seat whose
> player id the `SeatLoadProgress` names. Where no seat has that player id, the
> card is set up without them. A card shows the ping where its seat's `level` is
> below 120. A card with no registration or no `SeatLoadProgress` yet says it is
> not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. A client finds the
> card's client through the player that `SeatName` names and that player's
> `Registered`, so two seats of one name show one client's figures, and the
> latest `SeatLoadProgress` for that client gives the card its progress. The
> first `SeatLoadProgress` once that player's `SeatChampion` has arrived sets
> the card up: its portrait and the champion's name, from that `SeatChampion`'s
> champion and skin, then the `level` and the summoner spells of the
> `VersionSync` seat whose player id the `SeatLoadProgress` names. Where no seat
> has that player id, the card is set up without them. A card shows the ping
> where its seat's `level` is below 120. A card with no registration or no
> `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does
> not change a card already set up.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card with no `SeatChampion` yet shows a black portrait, and one with no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A later `SeatChampion` does not change a card already set up.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 3.5.0.68 up to 3.6.0.388 -->

> **In 3.5**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.04.0.78 up to 3.5.0.68 -->

> **In 3.04**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client writes its own client id where its player id goes in
> `LoadingProgress`, in the low four bytes with zeros above.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and its ping,
> which a card shows where its seat's `level` is below 120. The first
> `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its
> portrait and the champion's name, from that `SeatChampion`'s champion and
> skin, and its level and summoner spells from the `VersionSync` seat whose
> player id that `SeatLoadProgress` names, none where no seat has it. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 3.9.0.491 up to 3.10.0.237 -->

> **In 3.9**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.8.0.226 up to 3.9.0.491 -->

> **In 3.8**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.7.0.328 up to 3.8.0.226 -->

> **In 3.7**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 3.12.0.251 up to 3.13.0.399 -->

> **In 3.12**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.11.0.306 up to 3.12.0.251 -->

> **In 3.11**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> A client writes all ones where its player id goes in `LoadingProgress`.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A client writes all ones where its player id goes in `LoadingProgress`.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> A client writes all ones where its player id goes in `LoadingProgress`.

<!-- holds from 3.10.0.237 up to 3.13.0.399 -->

> **In 3.10–3.12**
>
> The loading screen picks the card a `SeatLoadProgress` updates by the client id it carries, not by its player id.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and its ping.
> The first `SeatLoadProgress` after the player's `SeatChampion` sets the card
> up: its portrait and the champion's name, from that `SeatChampion`'s champion
> and skin. A card with no `SeatChampion` yet shows a black portrait, and one
> with no registration or no `SeatLoadProgress` yet says it is not connected. A
> later `SeatChampion` does not change a card already set up.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A player's card takes its place on the screen from that seat's place in the `Roster`, and its name from that player's `SeatName`. The registration answers (`Registered`) pair each player with a client id, and the latest `SeatLoadProgress` for that client gives the card its progress and, on the client's own card only, its ping. The first `SeatLoadProgress` after the player's `SeatChampion` sets the card up: its portrait and the champion's name, from that `SeatChampion`'s champion and skin, then everything else from the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card with no `SeatChampion` yet shows a black portrait, and one with no registration or no `SeatLoadProgress` yet says it is not connected. A later `SeatChampion` does not change a card already set up.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A player's card takes its place on the screen from that seat's place in the
> `Roster`, and its name from that player's `SeatName`. The registration
> answers
> (`Registered`) pair each player with a client id, and the latest
> `SeatLoadProgress` for that client gives the card its progress and, on the
> client's own card only, its ping. The first `SeatLoadProgress` after the
> player's `SeatChampion` sets the card up: its portrait and the champion's
> name, from that `SeatChampion`'s champion and skin, then everything else from
> the `VersionSync` seat whose player id the `SeatLoadProgress` names. A card
> with no `SeatChampion` yet shows a black portrait, and one with no
> registration or no `SeatLoadProgress` yet says it is not connected. A later
> `SeatChampion` does not change a card already set up.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server MUST put the seat's player id in `SeatLoadProgress`: the loading
> screen shows a seat's card from the `VersionSync` seat with that id.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> The loading screen picks the card a `SeatLoadProgress` updates by the client
> id it carries, not by its player id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A card draws a seat's `icon` only where it is 0 or more. A seat is a bot's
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
> nothing for a side whose name is empty: names `Team 1` and `Team 2` under
> tags
> `T1` and `T2` show as `[T1] Team 1` and `[T2] Team 2` either side of the
> versus
> emblem. A tip set in `VersionSync` to show on the loading screen takes their
> place for its duration, and then they appear. The match's variants can give
> the screen a background picture of their naming; with none, it has none.
>
> A card shows one badge: the ally badge for the card's own side, otherwise
> the enemy badge, each drawn where it is one of the badges the client's own
> data names.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends `CharacterSelected` as it finishes loading, just before it
> shows that it waits for the other players.

<!-- holds from 1.0.0.140 up to 3.7.0.328 -->

> **In 1.0.0.140–3.6**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Once a character is settled, a client sends `CharacterSelected`, once.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client drops nothing for arriving before `CharacterSelected`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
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

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Before `CharacterSelected`, a client drops only what [Units](units.md) says it
> drops.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Before `CharacterSelected`, a client drops only what [Units](units.md) says it
> drops.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Until it sends `CharacterSelected`, a client drops every message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress` and
> `GameEnded`, apart from what arrives on the registration and roster channels,
> and keeps nothing it drops for later. A server MUST NOT send any of the spawn
> run before `CharacterSelected` arrives.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Until it sends `CharacterSelected`, a client drops every message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress`,
> `GameEnded` and `ModuleData`, apart from what arrives on the registration and
> roster channels, and keeps nothing it drops for later. A server MUST NOT send
> any of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends `CharacterSelected` once, as it finishes loading.
>
> Until it sends `CharacterSelected`, a client drops every game message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress`,
> `GameEnded` and `ModuleData`, and keeps nothing it drops for later. A server
> MUST NOT send any of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Until it sends `CharacterSelected`, a client drops every game message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress` and
> `GameEnded`, and keeps nothing it drops for later. A server MUST NOT send any
> of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Until it sends `CharacterSelected`, a client drops every game message but
> `VersionSync`, `QueryStatusAnswer`, `MatchIdentity`, `SeatLoadProgress` and
> `GameEnded`, and keeps nothing it drops for later. A server MUST NOT send any
> of the spawn run before `CharacterSelected` arrives.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Just before `CharacterSelected`, a client sends a `LoadingProgress` at 100
> with its loaded bit set.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 1.0.0.140 up to 1.0.0.151 -->

> **In 1.0.0.140–1.0.0.150**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server answers `CharacterSelected` with `SpawnStart`, states everything on the field as play opens, and closes the run with `SpawnEnd`.

A run carries:

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret`;
> - for each inhibitor and nexus, an `EnterSight`;
> - a `RegionAdded` for each region;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 0.9.22.14 up to 1.0.0.110 -->

> **In 0.9.22.14–1.0.0.109**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map whose buildings replicate;
> - a `RegionAdded` for each region;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 1.0.0.110 up to 4.4.0.1858 -->

> **In 1.0.0.110–4.3**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map whose buildings replicate;
> - a `RegionAdded` for each region, and a `MapProp` for each prop;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> - for each seat, `CreateChampion` followed by `Loadout`;
> - for each turret, a `CreateTurret` and a `Replication` batch of its values;
> - for each inhibitor and nexus, an `EnterSight`, and a `Replication` batch on a map whose buildings replicate (see [Replication](replication.md));
> - a `RegionAdded` for each region, and a `MapProp` for each prop;
> - at a server's choice, an `EnterLocalSight` for any of those units.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> [The shop](shop.md) says what `Loadout` does for the shop.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

<!-- holds from 1.0.0.141 up to 3.03.0.198 -->

> **In 1.0.0.141–3.02**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

<!-- holds from 3.04.0.78 up to 3.13.0.399 -->

> **In 3.04–3.12**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> [Vision](vision.md) says which of these can arrive inside an `EnterSight`, and [The shop](shop.md) what `Loadout` does for the shop.

A client takes them in any order within the run.

A run MUST carry at least the `CreateChampion` carrying the client's own client id, and `SpawnEnd`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Given only those, a client still enters play, showing its champion's portrait, health, resource and spells; [Vision](vision.md) says when it draws the champion on the field.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> When `SpawnEnd` arrives, a client destroys every turret of the map that no
> `CreateTurret` named.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 1.0.0.86 up to 1.0.0.127 -->

> **In 1.0.0.86–1.0.0.126**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client answers `Replication` batches with `TransientAck` as [Replication](replication.md#which-batches-a-client-takes) says.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> ## Starting play

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> ## Starting play

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> ## Starting play

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> ## Starting play

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> ## Starting play

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> ## Starting play

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> ## Starting play

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> ## Starting play

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> ## Starting play

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> ## Starting play

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> ## Starting play

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> ## Starting play

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## Starting play

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## Starting play

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> ## Starting play

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client sends `ClientReady` after `SpawnEnd`. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)). [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)). [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0. [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)). [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)). [Leaving and coming back](match.md#leaving-and-coming-back) says what a client whose connection drops before play begins does.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client sends `ClientReady` after `SpawnEnd` and after its answers to the run's batches, while it is still reporting its loading. A server MUST answer with `StartGame`, and later sends `MatchStarted`, with other messages free to come between them; `MatchStarted` carries 0 (see [Time](time.md)).

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Between `ClientReady` and `StartGame` a client keeps its loading screen up with
> its own progress full.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sends `ClientReady` as soon as `SpawnEnd` arrives, which is after its answers to the run's batches, since it answers each batch as soon as it arrives.
>
> Between `ClientReady` and `StartGame` a client acts on every message as it does in play, taking what has arrived, in order, every half a second. A `StartGame` arriving once play has begun changes nothing.

<!-- messages -->

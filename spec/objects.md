# Objects and identifiers

How the things a match is about are named on the wire, and when an object
enters and leaves a client's world.

## The identifiers

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> | Identifier | Width             | Formed                                                                                | No one            |
> | ---------- | ----------------- | ------------------------------------------------------------------------------------- | ----------------- |
> | Player id  | 64 bits, signed   | the player's account; a client is given its own when started                          | -1, every bit set |
> | Client id  | 32 bits, unsigned | chosen by the server for each player at registration, counting from 0                 | 4294967295        |
> | Net id     | 32 bits, unsigned | chosen by the server for what it creates; worked out from a name for what a map holds | 0                 |
> | Node       | 8 bits, unsigned  | the owning client's client id plus 1, or 0 for an object no client owns               | 0                 |
> | Region id  | 32 bits, unsigned | chosen by the server for each region, and carried by `RegionAdded`                    | see below         |
> | Name hash  | 32 bits, unsigned | worked out from the name of a spell, an effect, a particle or a bone                  | 0                 |

<!-- holds from 0.9.22.14 up to 0.9.25.36, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 5.1.0.0 -->

> **In 0.9.22.14–0.9.25.35, 1.0.0.96, 1.0.0.126, 1.0.0.140, 3.10, 4.4–4.21**
>
> | Identifier | Width                  | Formed                                                                                | No one            |
> | ---------- | ---------------------- | ------------------------------------------------------------------------------------- | ----------------- |
> | Player id  | 64 bits, signed        | the player's account; a client is given its own when started                          | -1, every bit set |
> | Client id  | 32 bits, unsigned      | chosen by the server for each player at registration, counting from 0                 | 4294967295        |
> | Seat       | a place in a side list | the order of a side's player ids in `Roster`                                          | an empty place    |
> | Net id     | 32 bits, unsigned      | chosen by the server for what it creates; worked out from a name for what a map holds | 0                 |
> | Node       | 8 bits, unsigned       | the owning client's client id plus 1, or 0 for an object no client owns               | 0                 |
> | Region id  | 32 bits, unsigned      | chosen by the server for each region, and carried by `RegionAdded`                    | see below         |
> | Name hash  | 32 bits, unsigned      | worked out from the name of a spell, an effect, a particle or a bone                  | 0                 |

<!-- holds from 0.9.25.36 up to 1.0.0.25, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858 -->

> **In 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3**
>
> | Identifier | Width                  | Formed                                                                                | No one            |
> | ---------- | ---------------------- | ------------------------------------------------------------------------------------- | ----------------- |
> | Player id  | 64 bits, signed        | the player's account; a client is given its own when started                          | -1, every bit set |
> | Client id  | 32 bits, unsigned      | chosen by the server for each player at registration, counting from 0                 | 4294967295        |
> | Seat       | a place in a side list | the order of a side's player ids in `Roster`                                          | an empty place    |
> | Net id     | 32 bits, unsigned      | chosen by the server for what it creates; worked out from a name for what a map holds | 0                 |
> | Node       | 8 bits, unsigned       | the owning client's client id plus 1, or 0 for an object no client owns               | 0                 |
> | Region id  | 32 bits, unsigned      | chosen by the server for each region, and carried by `RegionAdded`                    | not recorded      |
> | Name hash  | 32 bits, unsigned      | worked out from the name of a spell, an effect, a particle or a bone                  | 0                 |

<!-- holds from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.110, 1.0.0.132, 1.0.0.150, 3.03, 3.6, 3.13**
>
> | Identifier | Width                  | Formed                                                                                | No one                       |
> | ---------- | ---------------------- | ------------------------------------------------------------------------------------- | ---------------------------- |
> | Player id  | 64 bits, signed        | the player's account; a client is given its own when started                          | -1, every bit set            |
> | Client id  | 32 bits, unsigned      | chosen by the server for each player at registration, counting from 0                 | 4294967295                   |
> | Seat       | a place in a side list | the order of a side's player ids in `Roster`                                          | an empty place               |
> | Net id     | 32 bits, unsigned      | chosen by the server for what it creates; worked out from a name for what a map holds | 0                            |
> | Node       | 8 bits, unsigned       | the owning client's client id plus 1, or 0 for an object no client owns               | 0                            |
> | Region id  | 32 bits, unsigned      | chosen by the server for each region, and carried by `RegionAdded`                    | zero has the client pick one |
> | Name hash  | 32 bits, unsigned      | worked out from the name of a spell, an effect, a particle or a bone                  | 0                            |

A field's own definition gives its exact type. Where a field carries one of
these, it carries it whole, at the width above.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.8.13.26–0.9.22.13, 1.0.0.96, 1.0.0.140**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client gives the region an id of its own.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server MUST NOT give a region the id of one the client still holds: the earlier region then goes on showing the map with no id left to take it away by, and what follows has no defined effect.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> A region id of 0 names no region.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own, its own node in the top byte and a count
> below it.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.126, 3.10**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own, its own node in the top byte and a count
> below it, which no message from a server can name.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> Every region id names a region, 0 included.

## How they relate

A player is known by a player id.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client records the pair a `Registered` carries for a client id it holds no
> pair for yet, and takes as its own only the one carrying its own player id. It
> takes a client id only from 0 to 252, and leaves on any other but 4294967295,
> for which it waits on as if given none; a server MUST give each player a client
> id in that range.
>
> A server MUST send that `Registered`, and then a `VersionSync` whose
> `agreement` is 1, before any create message, because a client given a create
> message before that `VersionSync` stops.

<!-- holds from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.140**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client records the pair every `Registered` carries, and takes as its own only the one carrying its own player id. It takes a client id only from 0 to 252, and leaves on any other but 4294967295, for which it waits on as if given none; a server MUST give each player a client id in that range.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client acts on that `Registered` alone and ignores every other, so it pairs
> no other player's player id with a client id.

<!-- holds from 1.0.0.75 up to 1.0.0.86, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78 -->

> **In 1.0.0.75–1.0.0.85, 1.0.0.150, 3.03**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> Registration pairs each player id with a client id, and a client records the pair each `Registered` carries.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.96, 1.0.0.126, 1.0.0.140, 3.6, 3.10, 4.4, 4.17, 4.20–4.21**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Registration pairs each player id with a client id. Every later message that
> names a player by client id is read through that pairing. A server MUST send
> the `Registered` carrying the client's own player id before any
> `CreateTurret`, because a client given one before it has its own client id
> stops.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A server MUST send a `VersionSync` whose `agreement` is not 0 before any
> `CreateChampion` or `CreateNeutral`, because a client given one of them
> before that `VersionSync` stops.

<!-- holds from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.74, 1.0.0.86**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.
>
> A server MUST send that `Registered`, and then a `VersionSync` whose
> `agreement` is 1, before any create message, because a client given a create
> message before that `VersionSync` stops.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.
>
> A server MUST send that `Registered`, and then a `VersionSync` whose
> `agreement` is 1, before any `CreateChampion`, `CreateTurret`,
> `CreateNeutral`, `SpawnUnit`, `MapProp` or `SpawnPet`, because a client given
> one of them before that `VersionSync` stops.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id. `PlayerLeft` says the player holding
> its client id has left: a client in play shows so in chat and drops the pair.
>
> A server MUST send a `VersionSync` whose `agreement` is 1 before any
> `SpawnUnit`, `SpawnBot` or `MapProp`, because a client given one of them
> before that `VersionSync` stops, unless it is playing a replay. A
> `CreateChampion` or `CreateNeutral` arriving before it is dropped, and a
> `CreateTurret` creates nothing.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.132, 3.10, 3.13, 4.17**
>
> A server MUST send that `Registered` before any create message, because a client given a create message before it has its own client id stops.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client shows a chat line from a seat it has had no `Registered` for, but
> without the sender's name.

<!-- holds from 4.5.0.260 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.5–4.16, 4.18–4.19**
>
> Registration pairs each player id with a client id.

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
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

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
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.58, from 1.0.0.74 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.57, 1.0.0.74–1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client finds a seat's client id through its player id.

A champion carries the client id of the player it belongs to. The
`CreateChampion` carrying a client's own client id makes that champion the
client's own.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A bot's champion carries 4294967295.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.96, 1.0.0.126, 1.0.0.140, 3.10, 4.17**
>
> A client tells a bot's champion by `CreateChampion`'s `bot`, not by its client
> id.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client tells a bot's champion by `CreateChampion`'s `bot` bit, not by its
> client id.

## Net ids

A net id names one object in a client's world: a unit, a missile, a particle,
a marker, a prop. The header of every game message carries one, and fields
naming a unit, an owner or a target carry one too.

<!-- holds from 0.8.13.26 up to 1.0.0.143 -->

> **In 0.8.13.26–1.0.0.142**
>
> - A server MUST NOT give an object net id 0, which names nothing.
> - A server SHOULD NOT give an object a net id whose top byte is 0xFF, which the identifiers of what a map holds use, nor one whose top byte is any client's client id plus 1, which a client uses for objects of its own making.
> - A server MUST NOT give a new object a net id it has given another object in the same match.

<!-- holds from 1.0.0.143 up to 5.1.0.0 -->

> **In 1.0.0.143–4.21**
>
> - A server MUST NOT give an object net id 0, which names nothing.
> - A server SHOULD NOT give an object a net id whose top byte is 0xFF, which the identifiers of what a map holds use, nor one whose top byte is any client's client id plus 1, which a client uses for objects of its own making.
> - A server MUST NOT give a new object a net id it has given another object in the same match, except in a soft reconnect (see below).

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client given a create message for a net id it already holds stops.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client that still holds the earlier object gives the net id to the new one,
> so messages naming it reach the new object.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Outside a resynchronisation, a create for a net id a client already holds
> still makes the new object, and messages naming that id reach it.
> [Leaving and coming back](match.md#leaving-and-coming-back) says what a client
> drops while it resynchronises.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A `SpawnUnit` or `SpawnPet` for a net id a client already holds removes no
> object first: the new object takes the id, so later messages naming it reach
> the new object alone, and removing either leaves the id naming neither.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A `SpawnUnit` or `SpawnPet` for a net id a client already holds removes no
> object first: the new object takes the id, so messages naming it reach the new
> object, and both answer to those naming it in their header. Removing either
> leaves the id naming neither.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [Leaving and coming back](match.md#leaving-and-coming-back) says what a client
> drops while it resynchronises.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Outside a resynchronisation, a create message for a net id a client holds removes nothing: both objects stand, and messages naming the id in a field reach the new one.

<!-- holds from 1.0.0.147 up to 1.0.0.148, from 1.0.0.154 up to 3.01.0.1 -->

> **In 1.0.0.147, 1.0.0.154**
>
> A create message for a net id a client holds, on an object `SoftReconnect` has not marked, removes nothing: both objects stand, and some messages, `Replication` among them, reach the new one. Outside a soft reconnect, a `CreateTurret` naming a turret that still stands makes no second one, and only gives that turret the id. A server MUST NOT create a unit under a net id the client holds outside a soft reconnect.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78 -->

> **In 1.0.0.150, 3.03**
>
> A create message for a net id a client holds, on an object `SoftReconnect` has not marked, removes nothing: both objects stand, `EnterSight` and `EnterLocalSight` reach the old one, and some messages reach the new one. Outside a soft reconnect, a `CreateTurret` naming a turret that still stands makes no second one, and only gives that turret the id. A server MUST NOT create a unit under a net id the client holds outside a soft reconnect.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> A create message for a net id a client holds, on an object `SoftReconnect` has not marked, removes nothing: both objects stand, `EnterSight` and `EnterLocalSight` reach the old one, and some messages reach the new one. A server MUST NOT create a unit under a net id the client holds outside a soft reconnect.

<!-- holds from 4.9.0.239 up to 4.10.0.369, from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.9, 4.18–4.19**
>
> Outside a soft reconnect, a `CreateTurret` naming a turret that still stands makes no second one, and only gives that turret the id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `SpawnFromBarracks`, `SpawnPet`, `CreateChampion`, `CreateNeutral`,
> `SpawnUnit`, `CreateTurret`, `SpawnBot`, `MapProp` and `SpawnMarker` first
> remove an object holding the net id that `SoftReconnect` has marked, and the new object takes it. One it has not marked stays: both objects stand, and some messages reach the new one. Outside a soft reconnect, a `CreateTurret` naming a turret that still stands makes no second one, and only gives that turret the id.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `SpawnFromBarracks`, `CreateChampion`, `CreateNeutral`, `CreateTurret` and `SpawnPet` first remove an object holding the net id that `SoftReconnect` has marked, and the new object takes it. `SpawnFromBarracks` does so only where the client knows the spawn point it names, `SpawnPet` even where it makes no pet for want of its owner.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `SpawnPet`, `CreateChampion`, `CreateNeutral`, `SpawnUnit`, `CreateTurret`,
> `SpawnBot`, `MapProp`, `SpawnMarker` and `SpawnTurret` first remove an object holding the net id that `SoftReconnect` has marked, and the new object takes it. `SpawnFromBarracks` does so
> only where it names a spawn point and a kind of minion the client knows, and
> `CreateFollower` only where its header names a unit the client holds; otherwise neither removes or creates anything. A create message naming a spawn point, a kind of minion or a turret the client does not know leaves no object under its net id once the second half of `SoftReconnect` is done.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `SpawnFromBarracks`, `SpawnPet`, `CreateChampion`, `CreateNeutral`,
> `SpawnUnit`, `CreateTurret`, `MapProp`, `SpawnMarker` and `SpawnTurret` first remove an object holding the net id that `SoftReconnect` has marked, and the new object takes it.

A create message carries a node beside the object's net id.

<!-- holds from 1.0.0.58 up to 1.0.0.61, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.58–1.0.0.60, 1.0.0.96, 1.0.0.126, 1.0.0.140, 3.10**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.03, 3.6**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own, and never while it plays back a stream.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> Nothing a player sees depends on it.

## Net ids of what a map holds

Some objects are on the field before any message puts them there, and no message ever does: the buildings a side defends, the shops beside them, and the spawn points a side's minions come from. A receiving end knows them from the map it loaded, and every message naming one names it by an identifier worked out from that object's name in the map.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233, from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.125, 1.0.0.127–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> [The client's data](data.md) says where the names are.

The identifier is the CRC-32 of the name, with the top byte set:

```text
identifier = crc32(name) | 0xFF000000
```

The name is taken byte for byte with its case kept, so `OrderShop01` and
`orderShop01` are two names and give two identifiers. The CRC-32 is the common
one: the polynomial 0x04C11DB7 read reflected, starting from 0xFFFFFFFF and
finishing with every bit inverted, so the nine bytes `123456789` give
0xCBF43926.

Among the identifiers with that top byte are these:

| Name                              | Identifier   |
| --------------------------------- | ------------ |
| `Barracks_T1_C1`                  | `0xFF4A20F1` |
| `Barracks_T1_L1`                  | `0xFFD23C3E` |
| `Barracks_T1_R1`                  | `0xFF9303E1` |
| `Barracks_T2_C1`                  | `0xFFFF8F1F` |
| `Barracks_T2_L1`                  | `0xFF6793D0` |
| `Barracks_T2_R1`                  | `0xFF26AC0F` |
| `__P_Order_Spawn_Barracks__C01`   | `0xFFB77171` |
| `__P_Order_Spawn_Barracks__L01`   | `0xFFEB364C` |
| `__P_Order_Spawn_Barracks__R01`   | `0xFF53B836` |
| `__P_Chaos_Spawn_Barracks__C01`   | `0xFFBA00E8` |
| `__P_Chaos_Spawn_Barracks__L01`   | `0xFFE647D5` |
| `__P_Chaos_Spawn_Barracks__R01`   | `0xFF5EC9AF` |
| `____P_Chaos_Spawn_Barracks__C01` | `0xFF707D61` |
| `ChaosShop01`                     | `0xFF3A98D9` |
| `chaosShop01`                     | `0xFFA6170E` |
| `HQ_T1`                           | `0xFFF97DB5` |
| `HQ_T2`                           | `0xFFF02C0F` |
| `OrderShop01`                     | `0xFF8C490C` |
| `orderShop01`                     | `0xFF10C6DB` |

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Map 1 holds the six `Barracks` names, `HQ_T1`, `HQ_T2`, the six spawn points named `__P_Order_Spawn_Barracks__` and `__P_Chaos_Spawn_Barracks__` with `C01`, `L01` or `R01`. Its turret buildings carry the identifiers their names give too: `Turret_T1_C_00` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_00` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, and `Turret_T2_R_01` to `Turret_T2_R_03`.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.86 up to 3.11.0.306 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.86–3.10**
>
> Every object a map places carries the identifier its name gives, turrets,
> navigation points and props among them.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Every object a map places carries the identifier its name gives, turrets and
> navigation points among them.

The `Barracks_T…` names belong to inhibitors, whatever the name says. [What each
map holds](#what-each-map-holds) lists the names of every map.

`SpawnFromBarracks` is for putting a minion on the field from a spawn point,
not from an inhibitor such as `Barracks_T1_C1`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74–1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 4.20–4.21**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

A server MUST name each object a map holds by the identifier its name gives, but for a turret it has given an id of its own.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `CreateTurret` creates a turret of its own at the place its body gives,
> rather than naming one the map holds. `PlaceTurret`, whose header names a
> turret building the map holds, creates a new turret at that building's place:
> the building keeps its own identifier, and each `PlaceTurret` makes another
> turret.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. A `CreateTurret` naming a turret that already has a net id gives that
> turret a second.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> A server gives the turret an id of its own choosing, as it does a champion, and names the turret by it from then on. An inhibitor or a nexus is named by the identifier its name gives.

<!-- holds from 0.9.25.24 up to 3.14.0.700 -->

> **In 0.9.25.24–3.13**
>
> Both ids name the turret.

<!-- holds from 0.9.25.24 up to 1.0.0.96, from 1.0.0.126 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.95, 1.0.0.126**
>
> `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name or has not loaded it yet, so a server MUST NOT send one before the client has loaded its map.

<!-- holds from 1.0.0.140 up to 4.18.0.271 -->

> **In 1.0.0.140–4.17**
>
> `CreateTurret` names a turret by its own name, which is its building's with `_A` after it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Given a `CreateTurret` naming none of the map's turrets, a client rebuilds the turret of the last of the map's turret buildings under the net id. On a map with no turrets it fails, and a server MUST NOT send one there.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Given a `CreateTurret` naming none of the map's turrets, a client rebuilds the
> turret of the last of the map's turret buildings under the net id. On a map with no turrets, or before it has loaded them, it fails, so a server MUST NOT send one there, nor before the client has loaded its map.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A `CreateTurret` naming no turret makes none, but still removes an object holding its net id that `SoftReconnect` has marked.

<!-- holds from 3.10.0.237 up to 3.13.0.399 -->

> **In 3.10–3.12**
>
> `CreateTurret` matches a turret's name exactly, case included.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `CreateTurret` matches a turret's name exactly, case included. One naming no turret removes an object holding its net id that `SoftReconnect` has marked, and nothing takes the id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `CreateTurret` matches a turret's name exactly, case included. One naming no turret removes an object holding its net id that `SoftReconnect` has marked, and nothing takes the id.
>
> Of a turret's two ids, the first still names it in every message, and the
> second in every message but `LevelUp`, `Path`, `PathWithSpeed`,
> `EnterTeamSight` and `LeaveTeamSight`, which do nothing under it.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `CreateTurret` names a turret by its own name, which is its building's with `_A` after it,
> matched exactly, case included. One naming no turret removes an object holding its net id that `SoftReconnect` has marked, and nothing takes the id.

## What each map holds

These are the names in each map's own lists. `T1` in a name is Order's side and
`T2` Chaos's; a shrine turret's name gives its side. The names of the grass
patches, which all begin with `LevelProp_brush`, are left out.

<!-- holds from 0.9.25.24 up to 1.0.0.133 -->

> **In 0.9.25.24–1.0.0.132**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |
> | Water                 | `Lake01`, `Wave`                                                                                                                                                                                                                                                                       |

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |
> | Water                 | `Lake01`                                                                                                                                                                                                                                                                               |

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |
> | Props                 | `LevelProp_Teemo`, `LevelProp_Tryndamere`, `LevelProp_Yonkey`, `LevelProp_Yonkey1`                                                                                                                                                                                                     |
> | Water                 | `Lake01`                                                                                                                                                                                                                                                                               |

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Map 2 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> Map 2 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.110 up to 1.0.0.141 -->

> **In 1.0.0.110–1.0.0.140**
>
> Map 2 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |
> | Water                 | `Lake01`, `Wave`                                                                                                                                                                                                                                                                       |

<!-- holds from 0.9.25.24 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.140**
>
> Map 3 holds:
>
> | What                  | Names                                                    |
> | --------------------- | -------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                       |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                         |
> | Shops                 | `ChaosShop01`, `OrderShop01`                             |
> | Shopkeepers           | `__ANIMS_shopekeeper`                                    |
> | Turrets               | `Turret_T1_C_07`, `Turret_T1_C_08`, `Turret_T2_L_01`     |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                               |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`                        |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016` |

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Map 3 holds:
>
> | What                  | Names                                                    |
> | --------------------- | -------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                       |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                         |
> | Shops                 | `ChaosShop01`, `OrderShop01`                             |
> | Turrets               | `Turret_T1_C_07`, `Turret_T1_C_08`, `Turret_T2_L_01`     |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                               |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`                        |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016` |

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> Map 3 holds:
>
> | What                  | Names                                                                                                                                                      |
> | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                                                                                                                         |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                           |
> | Shops                 | `ChaosShop01`, `OrderShop01`                                                                                                                               |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_07` to `Turret_T1_C_09`, `Turret_T1_C_010`, `Turret_T2_L_01` to `Turret_T2_L_04`      |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                 |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`, `____P_Order_Spawn_Barracks__C01`                                                                                       |
> | Points                | `Info_ChaosRandomThingy01`, `Info_ChaosRandomThingy02`, `Info_HealthPack01` to `Info_HealthPack04`, `Info_OrderRandomThingy01`, `Info_OrderRandomThingy02` |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`                                                                                                   |
> | Props                 | `LevelProp_ShopMale`, `LevelProp_ShopMale1`, `LevelProp_Teemo`, `LevelProp_Tryndamere`                                                                     |

<!-- holds from 1.0.0.25 up to 3.7.0.328 -->

> **In 1.0.0.25–3.6**
>
> Map 4 holds:
>
> | What                  | Names                                                                                                                                                                                                                                      |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Inhibitors            | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                     |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                           |
> | Shops                 | `OrderShop01`, `chaosShop01`                                                                                                                                                                                                               |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper1`                                                                                                                                                                                              |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01`, `Turret_T1_C_06`, `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_R_02`, `Turret_T2_C_01`, `Turret_T2_L_01`, `Turret_T2_L_02`, `Turret_T2_R_01`, `Turret_T2_R_02` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                 |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                         |
> | Navigation points     | `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L024`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                         |
>
> In 1.0.0.25, map 4 also holds the turrets `Turret_T1_C_02` and `Turret_T2_C_02`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> Map 6 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Map 8 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_ChaosTurretShrine1`, `Turret_OrderTurretShrine`, `Turret_OrderTurretShrine1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Points                | `Info_BombPoint`, `Info_ChaosPortalExit`, `Info_HealthRelicA`, `Info_HealthRelicB`, `Info_HealthRelicC`, `Info_LargeRelic1`, `Info_LargeRelic2`, `Info_LesserRelic1` to `Info_LesserRelic8`, `Info_MinionGraveyardA`, `Info_MinionGraveyardB`, `Info_MinionGraveyardC`, `Info_MinionGraveyardD`, `Info_MinionGraveyardE`, `Info_MinionSpawnA1`, `Info_MinionSpawnA2`, `Info_MinionSpawnB1`, `Info_MinionSpawnB2`, `Info_MinionSpawnC1`, `Info_MinionSpawnC2`, `Info_MinionSpawnD1`, `Info_MinionSpawnD2`, `Info_MinionSpawnE1`, `Info_MinionSpawnE2`, `Info_NeutralA`, `Info_NeutralA_sub1`, `Info_NeutralA_sub2`, `Info_NeutralB`, `Info_NeutralB_sub1`, `Info_NeutralB_sub2`, `Info_NeutralC`, `Info_NeutralC_sub1`, `Info_NeutralC_sub2`, `Info_OrderPortalExit`, `Info_PointA`, `Info_PointB`, `Info_PointC`, `Info_PointD`, `Info_PointE`, `Info_SigilA`, `Info_SigilB`, `Info_Spawn_Barrier1`, `Info_Spawn_Barrier2`, `Info_Spawn_Chaos_Crystal`, `Info_Spawn_Order_Crystal`, `Info_SpeedShrine1` to `Info_SpeedShrine3`, `Info_SpeedShrine5` |
> | Navigation points     | `__NAV_0_000` to `__NAV_0_011`, `__NAV_1_000` to `__NAV_1_008`, `__NAV_2_000` to `__NAV_2_009`, `__NAV_3_000` to `__NAV_3_010`, `__NAV_4_000` to `__NAV_4_008`, `__NAV_5_000` to `__NAV_5_008`, `__NAV_6_000` to `__NAV_6_012`, `__NAV_7_000` to `__NAV_7_012`, `__NAV_8_000` to `__NAV_8_013`, `__NAV_9_000` to `__NAV_9_011`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
> | Props                 | `LevelProp_OdinClaw`, `LevelProp_OdinCrane`, `LevelProp_OdinCrane1`, `LevelProp_OdinRockSaw01`, `LevelProp_OdinRockSaw02`, `LevelProp_Odin_Drill`, `LevelProp_Odin_Lifts_Buckets`, `LevelProp_Odin_Lifts_Crystal`, `LevelProp_Odin_SOG_Chaos_Crystal`, `LevelProp_Odin_SOG_Order_Crystal`, `LevelProp_Odin_SoG_Chaos`, `LevelProp_Odin_SoG_Order`, `LevelProp_Odin_Windmill_Gears`, `LevelProp_Odin_Windmill_Propellers`, `LevelProp_SwainBeam1` to `LevelProp_SwainBeam3`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Water                 | `Lake01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> Map 10 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                           |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                                                                                                          |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                    |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01`, `Turret_T1_C_06`, `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_R_02`, `Turret_T2_C_01`, `Turret_T2_L_01`, `Turret_T2_L_02`, `Turret_T2_R_01`, `Turret_T2_R_02`                                                                                      |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                      |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                                                                                                              |
> | Navigation points     | `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L024`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                                                                                                              |
> | Props                 | `LevelProp_TT_Brazier1` to `LevelProp_TT_Brazier8`, `LevelProp_TT_Chains_Bot_Lane`, `LevelProp_TT_Chains_Order_Base`, `LevelProp_TT_Chains_Order_Periph`, `LevelProp_TT_Chains_Xaos_Base`, `LevelProp_TT_Nexus_Gears`, `LevelProp_TT_Nexus_Gears1`, `LevelProp_TT_Speedshrine_Gears`, `LevelProp_Teemo`, `LevelProp_Tryndamere` |

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Map 11 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03`                                                                                                                                                                                                                                                                                                                                                                                                              |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Props                 | `LevelProp_SRU_AntlerMouse`, `LevelProp_SRU_AntlerMouse1` to `LevelProp_SRU_AntlerMouse11`, `LevelProp_SRU_storeKeeperNorth`, `LevelProp_sru_bird`, `LevelProp_sru_bird1`, `LevelProp_sru_bird2`, `LevelProp_sru_bird4`, `LevelProp_sru_bird5`, `LevelProp_sru_dragon_prop`, `LevelProp_sru_dragon_prop1`, `LevelProp_sru_gromp_prop`, `LevelProp_sru_gromp_prop3`, `LevelProp_sru_gromp_prop5` to `LevelProp_sru_gromp_prop13`, `LevelProp_sru_lizard`, `LevelProp_sru_lizard1` to `LevelProp_sru_lizard4`, `LevelProp_sru_lizard6` to `LevelProp_sru_lizard12`, `LevelProp_sru_snail`, `LevelProp_sru_snail1`, `LevelProp_sru_snail3` to `LevelProp_sru_snail9`, `LevelProp_sru_storekeepersouth` |

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> Map 12 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Shops                 | `ChaosShop01`, `OrderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_07` to `Turret_T1_C_09`, `Turret_T1_C_010`, `Turret_T2_L_01` to `Turret_T2_L_04`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`, `____P_Order_Spawn_Barracks__C01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Points                | `Info_ChaosRandomThingy01`, `Info_HealthPack01` to `Info_HealthPack04`, `Info_OrderRandomThingy01`, `Info_OrderRandomThingy02`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
> | Props                 | `LevelProp_HA_AP_BannerMidBridge`, `LevelProp_HA_AP_BridgeLaneStatue1` to `LevelProp_HA_AP_BridgeLaneStatue8`, `LevelProp_HA_AP_Chains1` to `LevelProp_HA_AP_Chains6`, `LevelProp_HA_AP_Chains_Long`, `LevelProp_HA_AP_Chains_Long1` to `LevelProp_HA_AP_Chains_Long3`, `LevelProp_HA_AP_Cutaway`, `LevelProp_HA_AP_Hermit`, `LevelProp_HA_AP_Hermit_Robot1`, `LevelProp_HA_AP_HeroTower`, `LevelProp_HA_AP_PeriphBridge`, `LevelProp_HA_AP_Poro`, `LevelProp_HA_AP_Poro1` to `LevelProp_HA_AP_Poro6`, `LevelProp_HA_AP_ShpNorth`, `LevelProp_HA_AP_ShpSouth`, `LevelProp_HA_AP_Viking` |

## What a client holds

A client holds an object from the message that creates it until a message
removes it or its life ends. An acting unit is a champion, a minion, a monster,
a pet, a turret or a map prop: any unit but an inhibitor, a nexus or a spawn
point.

<!-- holds from 0.8.13.26 up to 1.0.0.140 -->

> **In 0.8.13.26–1.0.0.139**
>
> Creating messages are listed in [Units](units.md).

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> Creating messages are listed in [Units](units.md), and [Vision](vision.md) says which can arrive inside `EnterSight`.

What a map holds, a client holds from the moment it loads the map.

Leaving a client's sight removes nothing; [Vision](vision.md#losing-sight) says what each message that takes a unit out of view does.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Where a client holds an owner's earlier pet alive, a new `SpawnPet` for that
> owner has the earlier pet die as a unit does with no killer, and the client
> still holds it. It does nothing to an earlier pet dead or not held.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A new `SpawnPet` for an owner removes that owner's pet before it.
>
> A client still holds an inhibitor that `BuildingDied` names.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 3.04.0.78,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–3.03, 3.10**
>
> A client removes a region once its lifetime reaches 0, so a region given a
> lifetime of 0 does not last.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client removes a region once its lifetime reaches 0.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> No message removes a champion.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> How each kind leaves a client's world:
>
> | Kind                 | Removed                                                                                                             | Its death                                                               |
> | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
> | Champion             | by `ChampionRemoved`, at once                                                                                       | kills it; it is held, and comes back                                    |
> | Minion, monster, pet | by the client, once it has been dead for its death time, 4 seconds unless its character says otherwise              | starts that wait                                                        |
> | Inhibitor, nexus     | never                                                                                                               | `BuildingDied` plays its death; it is held, and an inhibitor comes back |
> | Missile              | by `DestroyMissile`, by its flight ending, or once its caster is removed                                            |                                                                         |
> | Particle             | by `KillParticle`, naming it in its body, or once its effect ends                                                   |                                                                         |
> | Follower             | once the unit it follows is removed                                                                                 |                                                                         |
> | Marker               | by the client as it dies, or by a soft reconnect                                                                    |                                                                         |
> | Region               | by `RegionRemoved`, once its lifetime runs out (a lifetime of 0 never does), or once the unit it follows is removed |                                                                         |

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> How each kind leaves a client's world:

<!-- holds from 4.5.0.260 up to 4.12.0.356,
     from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.5–4.11, 4.16**
>
> | Kind                 | Removed                                                                                                             | Its death                                                               |
> | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
> | Champion             | by `ChampionRemoved`, at once                                                                                       | kills it; it is held, and comes back                                    |
> | Minion, monster, pet | by the client, once it has been dead for its death time, 4 seconds unless its character says otherwise              | starts that wait                                                        |
> | Inhibitor, nexus     | never                                                                                                               | `BuildingDied` plays its death; it is held, and an inhibitor comes back |
> | Missile              | by `DestroyMissile`, by its flight ending, or once its caster is removed                                            |                                                                         |
> | Particle             | by `KillParticle`, naming it in its body, or once its effect ends                                                   |                                                                         |
> | Follower             | once the unit it follows is removed                                                                                 |                                                                         |
> | Marker               | by a soft reconnect                                                                                                 |                                                                         |
> | Region               | by `RegionRemoved`, once its lifetime runs out (a lifetime of 0 never does), or once the unit it follows is removed |                                                                         |

<!-- holds from 4.12.0.356 up to 4.16.0.238 -->

> **In 4.12–4.15**
>
> | Kind                 | Removed                                                                                                             | Its death                                                               |
> | -------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
> | Champion             | by `ChampionRemoved`, at once                                                                                       | kills it; it is held, and comes back                                    |
> | Minion, monster, pet | by the client, once it has been dead for its death time, 4 seconds unless its character says otherwise              | starts that wait                                                        |
> | Inhibitor, nexus     | never                                                                                                               | `BuildingDied` plays its death; it is held, and an inhibitor comes back |
> | Turret               | by the client, 1.2 seconds after its death, or after the time its `SpawnTurret` gives                               | kills it                                                                |
> | Missile              | by `DestroyMissile`, by its flight ending, or once its caster is removed                                            |                                                                         |
> | Particle             | by `KillParticle`, naming it in its body, or once its effect ends                                                   |                                                                         |
> | Follower             | once the unit it follows is removed                                                                                 |                                                                         |
> | Marker               | by a soft reconnect                                                                                                 |                                                                         |
> | Region               | by `RegionRemoved`, once its lifetime runs out (a lifetime of 0 never does), or once the unit it follows is removed |                                                                         |

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> How each kind leaves a client's world:
>
> | Kind                 | Removed                                                                                                                                                            | Its death                                                               |
> | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
> | Champion             | by `ChampionRemoved`, at once                                                                                                                                      | kills it; it is held, and comes back                                    |
> | Minion, monster, pet | by the client, once it has been dead for its death time, 4 seconds unless its character says otherwise                                                             | starts that wait                                                        |
> | Turret               | by the client, 1.2 seconds after its death, or after the time its `SpawnTurret` gives; a lane turret is held where `VersionSync`'s features keep destroyed turrets | kills it                                                                |
> | Inhibitor, nexus     | never                                                                                                                                                              | `BuildingDied` plays its death; it is held, and an inhibitor comes back |
> | Missile              | by `DestroyMissile`, by its flight ending, or once its caster is removed                                                                                           |                                                                         |
> | Particle             | by `KillParticle`, naming it in its body, or once its effect ends                                                                                                  |                                                                         |
> | Follower             | once the unit it follows is removed                                                                                                                                |                                                                         |
> | Marker               | only by a soft reconnect                                                                                                                                           |                                                                         |
> | Region               | by `RegionRemoved`, once its lifetime runs out (a lifetime of 0 never does), or once the unit it follows is removed                                                |                                                                         |

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> How each kind of unit leaves a client's world once it dies:
>
> | Kind                       | Removed                                                                                                 |
> | -------------------------- | ------------------------------------------------------------------------------------------------------- |
> | Champion                   | not by its death; it is held until `ChampionRemoved`                                                    |
> | Minion, monster, pet, ward | by the client, once it has been dead for its death time, 4 seconds unless its character says otherwise  |
> | Turret                     | by the client, 1.2 seconds after its death unless its character gives another time or keeps it standing |
> | Inhibitor, nexus           | never; `BuildingDied` plays its death                                                                   |
>
> A unit killed by `ForceDeath` does not start that wait, and is held.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.96, 4.17**
>
> A new `SpawnPet` for an owner kills that owner's earlier pet where it still
> lives.

<!-- holds from 1.0.0.143 up to 5.1.0.0 -->

> **In 1.0.0.143–4.21**
>
> ### A soft reconnect
>
> How a client's world is rebuilt without loading it again.
>
> `SoftReconnect` rebuilds the world of a client that kept it through a drop, in
> two halves. The first marks every unit, inhibitors aside, and most other
> objects a server made. The second removes every object still marked. In
> between, a server sends again each object the client is to keep. The message's
> `stage` says which half it is.

<!-- holds from 1.0.0.143 up to 4.17.0.233 -->

> **In 1.0.0.143–4.16**
>
> The stage of `SoftReconnect` that marks is 0.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The stage of `SoftReconnect` that marks is 0. It also empties the client's list of monster camps, so a server MUST send each `CampMarker` again before the `CreateNeutral` of its monsters, or they belong to no camp.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.14.0.700, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.150, 3.03–3.13, 4.17**
>
> A client reads only the two lowest bits of the stage: a stage with both clear
> marks, and any other removes.

<!-- holds from 3.03.0.198 up to 5.1.0.0 -->

> **In 3.03–4.21**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A client marks champions, turrets, minions, monsters, pets and props. A nexus, an inhibitor or a shop it neither marks nor removes.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client marks missiles, and the particles a server made, as well. It leaves the regions a server added as they are.
>
> A particle created again takes the place of the one held. A region added again is held twice, so a server MUST NOT add again one the client still holds. A server sends a missile again only after the stage that removes: until then the one the client holds stays marked, whatever is sent about it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it, `ParticlesCreated` included: a marked object holding a
> new particle's net id is removed before the particle is created.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The stage of `SoftReconnect` that marks is 1. It also empties the client's list of monster camps, so a server MUST send each `CampMarker` again before the `CreateNeutral` of its monsters, or they belong to no camp.
>
> A client compares the whole stage with 1: any other value, 0 among them,
> removes.

## Messages about objects a client does not hold

A message whose header names a net id the client does not hold, or whose body
names one it needs, does nothing, and the client answers nothing for it.
Creating messages are the exception, and so are the messages below and any
whose own definition says what it does for one.

<!-- holds from 0.9.22.14 up to 1.0.0.144 -->

> **In 0.9.22.14–1.0.0.143**
>
> - A `Replication` batch: [Ordering](ordering.md#across-channels) says what becomes of one naming a unit the client does not hold.

<!-- holds from 1.0.0.144 up to 3.01.0.1 -->

> **In 1.0.0.144–1.0.0.154**
>
> - `CreateFollower` does nothing where the unit it follows is not held.
> - A `Replication` batch: [Ordering](ordering.md#across-channels) says what becomes of one naming a unit the client does not hold.

<!-- holds from 3.01.0.1 up to 5.1.0.0 -->

> **In 3.01–4.21**
>
> - `CreateFollower` does nothing where the unit it follows is not held.
> - A `Replication` batch: [Ordering](ordering.md#across-channels) says what becomes of one naming a unit the client does not hold.
> - `SoundPlayed` naming an owner the client does not hold plays the sound with no place.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client fails on a `RegionAttached` whose unit names no unit it holds, and a
> server MUST NOT send one.
>
> A message whose header names a net id the client does not hold still acts
> where it is one of these: `QueryStatusAnswer`, `SpawnStart`, `CreateChampion`,
> `CreateNeutral`, `CreateTurret`, `SpawnEnd`, `StartGame`, `GameEnded`,
> `ParticlesCreated`, `KillParticle`, `PingPlaced`, `GoldGained`,
> `ExperienceGained`, `MissileState`, `StatTick`, `Announcement`, `VersionSync`,
> `ClockSync`, `ClockConvergence`, `RegionRemoved`, `RegionAttached`,
> `RegionAdded`, `SpawnUnit`, `ChainTargets`, `CameraAck` and `MatchIdentity`.

<!-- holds from 1.0.0.87 up to 1.0.0.96, from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.87–1.0.0.95, 1.0.0.127–1.0.0.131**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied.

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.126, 1.0.0.132–1.0.0.140**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied, and a client does not read past its points: it reads the next path from inside the one it skipped, so every later path of that message comes out wrong. The `WaypointAck` is sent as usual and lists that path.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A server MUST NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.126 up to 4.18.0.271 -->

> **In 1.0.0.126–4.17**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 0.8.13.26 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.133 -->

> **In 0.8.13.26–1.0.0.96, 1.0.0.126–1.0.0.132**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.25.36 up to 1.0.0.25, from 1.0.0.61 up to 1.0.0.74 -->

> **In 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73**
>
> A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60**
>
> A path for a unit not held is read through and dropped, and is not applied
> once an object takes that net id. [Movement](movement.md) says when the
> `WaypointAck` is sent.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A path for a unit not held is read through and dropped, and is not applied
> once an object takes that net id. A client still answers its group with a
> `WaypointAck`, sent before it reads any movement.
>
> A message whose header names a net id the client does not hold still acts
> where it is one of these: `QueryStatusAnswer`, `SpawnStart`, `CreateChampion`,
> `CreateNeutral`, `CreateTurret`, `SpawnEnd`, `StartGame`, `GameEnded`,
> `ParticlesCreated`, `KillParticle`, `PingPlaced`, `GoldGained`,
> `ExperienceGained`, `MissileState`, `StatTick`, `Announcement`, `VersionSync`,
> `ClockSync`, `ClockConvergence`, `RegionRemoved`, `RegionAttached`,
> `RegionAdded`, `SpawnUnit`, `ChainTargets`, `CameraAck`, `MatchIdentity`,
> `SeatLoadProgress`, `PlayerDisconnected`, `Reconnected`, `ResyncEnded`,
> `WaypointGroup`, `WaypointGroupAtSpeed`, `InputLockToggled`, `FogToggled`,
> `MovementBounds`, `CameraLockSet`, `Replication`, `VoiceEvent`, `Paused`,
> `Resumed`, `GameSpeed`, `UnitHighlighted`, `UnitHighlightRemoved`,
> `TutorialPopup`, `AfkWarning`, `CloseShop`, `InputLock`, `ObjectiveShown`,
> `ObjectiveHidden`, `ObjectiveReplaced`, `SideTextShown`, `SideTextHidden`,
> `SideTextRefreshed`, `HudHighlighted`, `ShopHighlighted`,
> `SurrenderVoteCalled`, `SurrenderStatus`, `MinimapHighlighted`,
> `HudHighlightToggled`, `TutorialChatLine`, `SpellNumbers`, `VolumeMuted`,
> `WorldEvent`, `NexusSkin`, `HudDisabled`, `NexusIdle`, `FadeMinions` and
> `FadeSounds`. A client drops any other.

<!-- holds from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.86, 1.0.0.96, 1.0.0.110**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied, and a client does not read past its points: it reads the next path from inside the one it skipped, so every later path of that message comes out wrong. The `WaypointAck` is sent as usual and lists that path.
>
> A server MUST NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `SpawnPet` takes the net id in its header for the new pet, but does nothing
> where the owner its body names is not held.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id.

<!-- holds from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.20.0.315 -->

> **In 3.10, 4.4–4.19**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id, and its `WaypointAck` is sent as usual.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `EnterSight` and `EnterLocalSight` act on the messages they carry whether or not the client holds the unit they name. Where it still does not hold the unit after them, what follows them, a path included, is lost.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Where several paths wait for one net id, the unit ends on the oldest, so a server SHOULD send only one before the unit exists.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A client keeps a `ParticlesCreated` whose object it does not hold for a short time, and shows it if the object arrives within that time.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id, and its `WaypointAck` is sent as usual. Where several wait for one net id, the unit can end on an older one, so a server SHOULD send only one before the unit exists.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A particle of `ParticlesCreated` bound to a unit the client does not hold is
> kept, and shows once the client holds that unit, unless the bit worth 8 is set
> in its group's flags.

<!-- holds from 4.4.0.1858 up to 4.17.0.233, from 4.18.0.271 up to 5.1.0.0 -->

> **In 4.4–4.16, 4.18–4.21**
>
> `EnterSight` and `EnterLocalSight` act on the messages they carry whether or not the client holds the unit they name.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client fails on a `RegionMoved` naming a region it does not hold, one whose
> lifetime has run out included, and a server MUST NOT send one.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.150, 3.10, 4.17**
>
> `SpawnPet` takes the net id in its header for the new pet. Where the owner its body names is not held it creates nothing, but still removes an object holding that net id where `SoftReconnect` has marked it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is read through and kept rather than dropped, and its `WaypointAck` is sent as usual.

<!-- holds from 4.18.0.271 up to 5.1.0.0 -->

> **In 4.18–4.21**
>
> `SpawnPet` takes the net id in its header for the new pet.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A `SpawnPet` creates nothing where the owner its body names is not held.

[Ordering](ordering.md#across-channels) says what becomes of any other message
that arrives before the message creating what it names.

## A message naming its sender

A server MUST set any field naming the sender from the connection the message
arrived on, and MUST NOT copy the value the message carried; otherwise one
player can send messages every other client attributes to another.

## Name hashes

Some things a message names are known to a client by name: a spell, an effect
a unit carries, a particle, and a place on a unit that particles hang from. A
message names one of these by a number worked out from its name.

The number is the ELF hash of the name with its capital letters lowered:

```text
number = 0
for each byte b of the name, with A to Z made a to z:
    number = (number << 4) + b
    high = number & 0xF0000000
    if high != 0:
        number = number ^ (high >> 24)
    number = number & ~high
```

Every step is worked in 32 bits.

<!-- holds from 0.8.13.26 up to 3.14.0.700, from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–3.13, 4.17–4.21**
>
> `SummonerFlash` and `summonerflash` give one number.

A particle's name includes its extension, so the number comes from
`global_ss_flash.troy` and not from `global_ss_flash`. The nine bytes
`123456789` give 0x0678AEE9.

<!-- holds from 0.8.13.26 up to 3.14.0.700, from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–3.13, 4.17–4.21**
>
> A byte from 128 to 255 enters the hash as its value less 256, worked in 32
> bits, rather than as itself.

| Name                      | Number       |
| ------------------------- | ------------ |
| `SummonerFlash`           | `0x06496EA8` |
| `RegenerationPotion`      | `0x0E75DC7E` |
| `EzrealMysticShotMissile` | `0x05FE9CE5` |
| `global_ss_flash.troy`    | `0x0058E369` |
| `L_HAND`                  | `0x0725E844` |

A server MUST name each such thing by the number its name gives.

<!-- holds from 1.0.0.149 up to 5.1.0.0 -->

> **In 1.0.0.149–4.21**
>
> A set of art and sound, which some messages name as `package`, goes by a number of another kind. It comes from the name of a look, which is `[character]`, then the character's name, then the look's number in two digits, all in lower case: `[character]ezreal00` for Ezreal's first look, `[character]ezreal01` for the next.
>
> ```text
> number = 0
> for each byte b of the name:
>     number = number * 65599 + b
> ```
>
> Every step is worked in 32 bits. `[character]ezreal00` gives 0x9C0CB5A2, and `[character]ezreal01` gives 0x9C0CB5A3.

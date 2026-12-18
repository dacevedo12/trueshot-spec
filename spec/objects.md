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

<!-- holds from 0.9.22.14 up to 0.9.25.36 -->

> **In 0.9.22.14–0.9.25.35**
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

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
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

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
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

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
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

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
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

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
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

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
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

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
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

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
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

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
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

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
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

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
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

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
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

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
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

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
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

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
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

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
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

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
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

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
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

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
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

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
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

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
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

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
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

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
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

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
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

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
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

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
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

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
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

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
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

A field's own definition gives its exact type. Where a field carries one of
these, it carries it whole, at the width above.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own. A server MUST NOT give a region the id of
> one the client still holds: the earlier region then goes on showing the map
> with no id left to take it away by, and what follows has no defined effect.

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

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own, its own node in the top byte and a count
> below it, which no message from a server can name.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A region id of 0 names no region: given a `RegionAdded` carrying 0, a client
> gives the region an id of its own, its own node in the top byte and a count
> below it, which no message from a server can name.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> No region id stands for no region.

## How they relate

A player is known by a player id.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers a client's `Register` with one `Registered` for every seat, and the one carrying the client's own player id gives the client its own client id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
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

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A server MUST send a `VersionSync` whose `agreement` is not 0 before any
> `CreateChampion` or `CreateNeutral`, because a client given one of them
> before that `VersionSync` stops.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.
>
> A server MUST send that `Registered`, and then a `VersionSync` whose
> `agreement` is 1, before any create message, because a client given a create
> message before that `VersionSync` stops.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.
>
> A server MUST send that `Registered`, and then a `VersionSync` whose
> `agreement` is 1, before any create message, because a client given a create
> message before that `VersionSync` stops.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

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
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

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

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id. It takes a client id only from 0 to
> 252, and leaves on any other but 4294967295, for which it waits on as if given
> none; a server MUST give each player a client id in that range.
>
> A server MUST send that `Registered` before any create message, because a
> client given a create message before it has its own client id stops.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client records the pair every `Registered` carries, and takes as its own
> only the one carrying its own player id.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client acts on that `Registered` alone and ignores every other, so it pairs
> no other player's player id with a client id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client takes a client id only from 0 to 252, and leaves on any other but
> 4294967295, for which it waits on as if given none; a server MUST give each
> player a client id in that range.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client takes a client id only from 0 to 252, and leaves on any other, so a
> server MUST give each player a client id in that range.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server MUST send that `Registered` before any create message, because a
> client given a create message before it has its own client id stops.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server MUST send that `Registered` before any create message, because a
> client given a create message before it has its own client id stops.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client shows a chat line from a seat it has had no `Registered` for, but
> without the sender's name.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Registration pairs each player id with a client id, and a client records the
> pair each `Registered` carries. A client takes a client id only from 0 to
> 252,
> and leaves on any other, so a server MUST give each player a client id in
> that
> range.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> Registration pairs each player id with a client id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Registration pairs each player id with a client id, and a client records the
> pair each `Registered` carries. A client takes a client id only from 0 to
> 252,
> and leaves on any other, so a server MUST give each player a client id in
> that
> range.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> Registration pairs each player id with a client id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Registration pairs each player id with a client id, and a client records the
> pair each `Registered` carries. A client takes a client id only from 0 to
> 252,
> and leaves on any other, so a server MUST give each player a client id in
> that
> range.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST send that `Registered` before any create message, because a
> client given a create message before it has its own client id stops.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names a player by player id and by client id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `Roster` lists each side's player ids in order, and a player's seat is their place in that list. `SeatName`, `SeatChampion` and the `VersionSync` seats name a player by player id; `SeatLoadProgress` names both.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> Whether a client finds a seat's client id through its player id is not
> recorded.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Whether a client finds a seat's client id through its player id is not
> recorded.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client finds a seat's client id through its player id.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client finds a seat's client id through its player id.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client finds a seat's client id through its player id.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client finds a seat's client id through its player id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client finds a seat's client id through its player id.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client finds a seat's client id through its player id.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client finds a seat's client id through its player id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client finds a seat's client id through its player id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client finds a seat's client id through its player id.

A champion carries the client id of the player it belongs to. The
`CreateChampion` carrying a client's own client id makes that champion the
client's own.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A bot's champion carries 4294967295.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client tells a bot's champion by a byte of its own, not by its client id.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client tells a bot's champion by a byte of its own, not by its client id.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client tells a bot's champion by a byte of its own, not by its client id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client tells a bot's champion by a byte of its own, not by its client id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client tells a bot's champion by a byte of its own, not by its client id.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 1.0.0.143 up to 4.21.0.0 -->

> **In 1.0.0.143–4.20**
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

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `SpawnFromBarracks`, `SpawnPet`, `CreateChampion`, `CreateNeutral`,
> `SpawnUnit`, `CreateTurret`, `SpawnBot`, `MapProp` and `SpawnMarker` first
> remove any object holding the net id, and the object they create takes it.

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

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `SpawnFromBarracks`, `SpawnPet`, `CreateChampion`, `CreateNeutral`,
> `SpawnUnit`, `CreateTurret`, `MapProp`, `SpawnMarker`, `SpawnTurret` and
> `ParticlesCreated` first remove any object holding the net id, and the
> object they create takes it.

A create message carries a node beside the object's net id.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own, and never while playing back.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own, and never while playing back.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client applies a `SpawnPet`'s effect and spell level only where the owner's
> node is its own.

<!-- holds from 3.13.0.399 up to 4.21.0.0 -->

> **In 3.13–4.20**
>
> Nothing a player sees depends on it.

## Net ids of what a map holds

Some objects are on the field before any message puts them there, and no message ever does: the buildings a side defends, the shops beside them, and the spawn points a side's minions come from. A receiving end knows them from the map it loaded, and every message naming one names it by an identifier worked out from that object's name in the map.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 0.9.25.24 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.86**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 1.0.0.97 up to 1.0.0.126 -->

> **In 1.0.0.97–1.0.0.125**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 1.0.0.127 up to 1.0.0.140 -->

> **In 1.0.0.127–1.0.0.139**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> [The client's data](data.md) says where the names are and which give no object.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> [The client's data](data.md) says where the names are.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> [The client's data](data.md) says where the names are and which give no object.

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

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Every object a map places carries the identifier its name gives, turrets,
> navigation points and props among them.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> Every object a map places carries the identifier its name gives, turrets, navigation points and props among them.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Every object a map places carries the identifier its name gives, turrets,
> navigation points and props among them.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> | Map  | Holds                                                                                                                                                                                                                                 |
> | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`, and turrets named `Turret_T1_…` and `Turret_T2_…`, `Turret_OrderTurretShrine` and `Turret_ChaosTurretShrine` among them |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`, and turrets, `Turret_T1_C_08` among them                                                                       |

<!-- holds from 1.0.0.25 up to 1.0.0.74 -->

> **In 1.0.0.25–1.0.0.73**
>
> | Map  | Holds                                                                                                                                                                         |
> | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`                                                                  |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`                                                         |
> | 4    | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `chaosShop01`, the four spawn points named `__P_…L01` and `__P_…R01` |

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Every object a map places carries the identifier its name gives, turrets and
> navigation points among them.
>
> | Map  | Holds                                                                                                                                                                         |
> | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`                                                                  |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`                                                         |
> | 4    | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `chaosShop01`, the four spawn points named `__P_…L01` and `__P_…R01` |

<!-- holds from 1.0.0.86 up to 3.11.0.306 -->

> **In 1.0.0.86–3.10**
>
> Every object a map places carries the identifier its name gives, turrets,
> navigation points and props among them.

<!-- holds from 1.0.0.75 up to 1.0.0.87 -->

> **In 1.0.0.75–1.0.0.86**
>
> | Map  | Holds                                                                                                                                                                         |
> | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`                                                                  |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`                                                         |
> | 4    | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `chaosShop01`, the four spawn points named `__P_…L01` and `__P_…R01` |

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> | Map  | Holds                                                                                                                 |
> | ---- | --------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`          |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01` |

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> | Map  | Holds                                                                                                                  |
> | ---- | ---------------------------------------------------------------------------------------------------------------------- |
> | 1, 2 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, the six spawn points named `__P_…`           |
> | 3    | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`  |
> | 4    | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `chaosShop01` |

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> | Name                                                                   | Maps       |
> | ---------------------------------------------------------------------- | ---------- |
> | `Barracks_T1_C1`, `Barracks_T2_C1`                                     | 1, 2, 3    |
> | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1` | 1, 2, 4    |
> | the two spawn points named `__P_…C01`                                  | 1, 2       |
> | the four spawn points named `__P_…L01` and `__P_…R01`                  | 1, 2, 4    |
> | `____P_Chaos_Spawn_Barracks__C01`                                      | 3          |
> | `HQ_T1`, `HQ_T2`                                                       | 1, 2, 3, 4 |
> | `OrderShop01`                                                          | 3, 4       |
> | `orderShop01`                                                          | 1, 2, 8    |
> | `ChaosShop01`                                                          | 3          |
> | `chaosShop01`                                                          | 1, 2, 4, 8 |

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> | Map     | Holds                                                                                                                                              |
> | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1, 2, 6 | the six `Barracks` names, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`, spawn points named `__P_…`                                               |
> | 3       | `Barracks_T1_C1`, `Barracks_T2_C1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`, `____P_Chaos_Spawn_Barracks__C01`                              |
> | 4       | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `chaosShop01`, spawn points named `__P_…` |
> | 8       | `orderShop01`, `chaosShop01`                                                                                                                       |

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> | Map | Holds                                                                                                                                                                  |
> | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1   | the six `Barracks` names, the six spawn points named `__P_…`, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`                                                           |
> | 8   | `orderShop01`, `chaosShop01`                                                                                                                                           |
> | 10  | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, the `L01` and `R01` spawn points of both sides, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01` |
> | 12  | `Barracks_T1_C1`, `Barracks_T2_C1`, the `C01` spawn points of both sides named `____P_…`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`                               |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Of maps 1, 8, 10 and 12, these hold each name:
>
> | Name                            | `map`     |
> | ------------------------------- | --------- |
> | `Barracks_T1_C1`                | 1, 12     |
> | `Barracks_T1_L1`                | 1, 10     |
> | `Barracks_T1_R1`                | 1, 10     |
> | `Barracks_T2_C1`                | 1, 12     |
> | `Barracks_T2_L1`                | 1, 10     |
> | `Barracks_T2_R1`                | 1, 10     |
> | `__P_Order_Spawn_Barracks__C01` | 1         |
> | `ChaosShop01`                   | 12        |
> | `chaosShop01`                   | 1, 8, 10  |
> | `HQ_T1`                         | 1, 10, 12 |
> | `HQ_T2`                         | 1, 10, 12 |
> | `OrderShop01`                   | 12        |
> | `orderShop01`                   | 1, 8      |

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> | Map | Holds                                                                                                                                                                  |
> | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | 1   | the six `Barracks` names, the six spawn points named `__P_…`, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01`                                                           |
> | 8   | `orderShop01`, `chaosShop01`                                                                                                                                           |
> | 10  | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`, the `L01` and `R01` spawn points of both sides, `HQ_T1`, `HQ_T2`, `orderShop01`, `chaosShop01` |
> | 12  | `Barracks_T1_C1`, `Barracks_T2_C1`, the `C01` spawn points of both sides named `____P_…`, `HQ_T1`, `HQ_T2`, `OrderShop01`, `ChaosShop01`                               |

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> | Name                            | `map`         |
> | ------------------------------- | ------------- |
> | `Barracks_T1_C1`                | 1, 11, 12     |
> | `Barracks_T1_L1`                | 1, 10, 11     |
> | `Barracks_T1_R1`                | 1, 10, 11     |
> | `Barracks_T2_C1`                | 1, 11, 12     |
> | `Barracks_T2_L1`                | 1, 10, 11     |
> | `Barracks_T2_R1`                | 1, 10, 11     |
> | `__P_Order_Spawn_Barracks__C01` | 1, 11         |
> | `ChaosShop01`                   | 12            |
> | `chaosShop01`                   | 1, 8, 10, 11  |
> | `HQ_T1`                         | 1, 10, 11, 12 |
> | `HQ_T2`                         | 1, 10, 11, 12 |
> | `OrderShop01`                   | 12            |
> | `orderShop01`                   | 1, 8, 10, 11  |

<!-- holds from 0.8.13.26 up to 4.21.0.0 -->

> **In 0.8.13.26–4.20**
>
> The `Barracks_T…` names above belong to inhibitors, whatever the name says.

`SpawnFromBarracks` is for putting a minion on the field from a spawn point,
not from an inhibitor such as `Barracks_T1_C1`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn point, and creates nothing for one naming an inhibitor such as `Barracks_T1_C1`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client puts a minion on the field for a `SpawnFromBarracks` naming a spawn
> point, and creates nothing for one naming an inhibitor such as
> `Barracks_T1_C1`.

A server MUST name each object a map holds by the identifier its name gives.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `CreateTurret` creates a turret of its own at the place its body gives,
> rather than naming one the map holds. `PlaceTurret`, whose header names a
> turret building the map holds, creates a new turret at that building's place:
> the building keeps its own identifier, and each `PlaceTurret` makes another
> turret.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.72 up to 1.0.0.74 -->

> **In 1.0.0.72–1.0.0.73**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.70 up to 1.0.0.72 -->

> **In 1.0.0.70–1.0.0.71**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.63 up to 1.0.0.70 -->

> **In 1.0.0.63–1.0.0.69**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.61 up to 1.0.0.63 -->

> **In 1.0.0.61–1.0.0.62**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.82 up to 1.0.0.83 -->

> **In 1.0.0.82**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.81 up to 1.0.0.82 -->

> **In 1.0.0.81**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.79 up to 1.0.0.81 -->

> **In 1.0.0.79–1.0.0.80**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.75 up to 1.0.0.79 -->

> **In 1.0.0.75–1.0.0.78**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> Both ids name the turret.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> Both ids name the turret.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> Both ids name the turret.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> Both ids name the turret.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> Both ids name the turret.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> Both ids name the turret.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> Both ids name the turret.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> Both ids name the turret.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> Both ids name the turret.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> Both ids name the turret.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.125 up to 1.0.0.126 -->

> **In 1.0.0.125**
>
> Both ids name the turret.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> Both ids name the turret.

<!-- holds from 1.0.0.123 up to 1.0.0.124 -->

> **In 1.0.0.123**
>
> Both ids name the turret.

<!-- holds from 1.0.0.122 up to 1.0.0.123 -->

> **In 1.0.0.122**
>
> Both ids name the turret.

<!-- holds from 1.0.0.120 up to 1.0.0.122 -->

> **In 1.0.0.120–1.0.0.121**
>
> Both ids name the turret.

<!-- holds from 1.0.0.119 up to 1.0.0.120 -->

> **In 1.0.0.119**
>
> Both ids name the turret.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> Both ids name the turret.

<!-- holds from 1.0.0.116 up to 1.0.0.117 -->

> **In 1.0.0.116**
>
> Both ids name the turret.

<!-- holds from 1.0.0.113 up to 1.0.0.116 -->

> **In 1.0.0.113–1.0.0.115**
>
> Both ids name the turret.

<!-- holds from 1.0.0.111 up to 1.0.0.113 -->

> **In 1.0.0.111–1.0.0.112**
>
> Both ids name the turret.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> Both ids name the turret.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> Both ids name the turret.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> Both ids name the turret.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> Both ids name the turret.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> Both ids name the turret.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.139 up to 1.0.0.140 -->

> **In 1.0.0.139**
>
> Both ids name the turret.

<!-- holds from 1.0.0.138 up to 1.0.0.139 -->

> **In 1.0.0.138**
>
> Both ids name the turret.

<!-- holds from 1.0.0.136 up to 1.0.0.138 -->

> **In 1.0.0.136–1.0.0.137**
>
> Both ids name the turret.

<!-- holds from 1.0.0.135 up to 1.0.0.136 -->

> **In 1.0.0.135**
>
> Both ids name the turret.

<!-- holds from 1.0.0.134 up to 1.0.0.135 -->

> **In 1.0.0.134**
>
> Both ids name the turret.

<!-- holds from 1.0.0.133 up to 1.0.0.134 -->

> **In 1.0.0.133**
>
> Both ids name the turret.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by name. Given to a turret that already has one, it gives it a second.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `CreateTurret` gives a net id to a turret the map already holds, matched by
> name. Given to a turret that already has one, it gives it a second.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Both ids name the turret.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Both ids name the turret.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Both ids name the turret.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Both ids name the turret.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Both ids name the turret.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Both ids name the turret.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Both ids name the turret.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Both ids name the turret.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Both ids name the turret.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> Both ids name the turret.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Both ids name the turret.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Both ids name the turret.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `CreateTurret` matches a turret's name without regard to case, and does
> nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `CreateTurret` matches a turret's name without regard to case, and does
> nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `CreateTurret` matches a turret's name without regard to case, and does
> nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `CreateTurret` matches a turret's name without regard to case, and does
> nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> Both ids name the turret. `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `CreateTurret` matches a turret's name without regard to case, and does nothing where the map holds no turret of that name or has not loaded it yet, so a server MUST NOT send one before the client has loaded its map.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `CreateTurret` matches a turret's name without regard to case, and does
> nothing where the map holds no turret of that name.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Both ids name the turret. `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> Both ids name the turret. `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> Both ids name the turret. `CreateTurret` names a turret by its building's name with `_A` after it.

<!-- holds from 3.13.0.399 up to 4.18.0.271 -->

> **In 3.13–4.17**
>
> `CreateTurret` names a turret by its building's name with `_A` after it.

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
> A `CreateTurret` naming no turret does nothing.

<!-- holds from 3.10.0.237 up to 3.13.0.399 -->

> **In 3.10–3.12**
>
> `CreateTurret` matches a turret's name exactly, case included.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `CreateTurret` matches a turret's name exactly, case included. One naming no
> turret removes any object holding its net id, and nothing takes the id.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `CreateTurret` matches a turret's name exactly, case included. One naming no turret removes an object holding its net id that `SoftReconnect` has marked, and nothing takes the id.
>
> Of a turret's two ids, the first still names it in every message, and the
> second in every message but `LevelUp`, `Path`, `PathWithSpeed`,
> `EnterTeamSight` and `LeaveTeamSight`, which do nothing under it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `CreateTurret` names a turret by its building's name with `_A` after it,
> matched exactly, case included. One naming no turret removes any object
> holding its net id, and nothing takes the id.

## What a client holds

A client holds an object from the message that creates it until the message, or the end of its life, that removes it.

<!-- holds from 0.8.13.26 up to 1.0.0.140 -->

> **In 0.8.13.26–1.0.0.139**
>
> Creating messages are listed in [Units](units.md).

<!-- holds from 1.0.0.140 up to 4.21.0.0 -->

> **In 1.0.0.140–4.20**
>
> Creating messages are listed in [Units](units.md), and [Vision](vision.md) says which can arrive inside `EnterSight`.

What a map holds, a client holds from the moment it loads the map.

<!-- holds from 0.8.13.26 up to 4.21.0.0 -->

> **In 0.8.13.26–4.20**
>
> Leaving a client's sight removes nothing; [Vision](vision.md#losing-sight) says what each message that takes a unit out of view does.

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

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> An inhibitor `BuildingDied` names is held.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client removes a region once its lifetime reaches 0, so a region given a
> lifetime of 0 does not last.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client removes a region once its lifetime reaches 0, so a region given a
> lifetime of 0 does not last.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client removes a region once its lifetime reaches 0, so a region given a
> lifetime of 0 does not last.

<!-- holds from 1.0.0.132 up to 3.04.0.78 -->

> **In 1.0.0.132–3.03**
>
> A client removes a region once its lifetime reaches 0, so a region given a lifetime of 0 does not last.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client removes a region once its lifetime reaches 0.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client removes a region once its lifetime reaches 0, so a region given a lifetime of 0 does not last.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A new `SpawnPet` for an owner kills that owner's earlier pet where it still
> lives.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server removes no champion.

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

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> How each kind leaves a client's world:

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> How each kind leaves a client's world:

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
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

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> How each kind leaves a client's world:

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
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

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> How each kind leaves a client's world:

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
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

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> How each kind leaves a client's world:

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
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

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> How each kind leaves a client's world:

<!-- holds from 4.9.0.239 up to 4.11.0.386 -->

> **In 4.9–4.10**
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

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> How each kind leaves a client's world:

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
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

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> How each kind leaves a client's world:

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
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

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> How each kind leaves a client's world:

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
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

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> How each kind leaves a client's world:

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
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

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> How each kind leaves a client's world:

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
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

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> How each kind leaves a client's world:

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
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

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A new `SpawnPet` for an owner kills that owner's earlier pet where it still
> lives.

<!-- holds from 1.0.0.143 up to 4.21.0.0 -->

> **In 1.0.0.143–4.20**
>
> ### A soft reconnect

<!-- holds from 1.0.0.143 up to 4.21.0.0 -->

> **In 1.0.0.143–4.20**
>
> How a client's world is rebuilt without a new connection.

<!-- holds from 1.0.0.143 up to 4.21.0.0 -->

> **In 1.0.0.143–4.20**
>
> `SoftReconnect` rebuilds a client's world without a new connection, in two halves. The first marks every unit and every object kept until a checkpoint, inhibitors aside. The second removes every object still marked. In between, a server sends again each object the client is to keep. Each stage either marks or removes.

<!-- holds from 1.0.0.143 up to 4.5.0.260 -->

> **In 1.0.0.143–4.4**
>
> The stage of `SoftReconnect` that marks is 0.

<!-- holds from 4.5.0.260 up to 4.10.0.369 -->

> **In 4.5–4.9**
>
> The stage of `SoftReconnect` that marks is 0. A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 4.10.0.369 up to 4.17.0.233 -->

> **In 4.10–4.16**
>
> The stage of `SoftReconnect` that marks is 0. A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The stage of `SoftReconnect` that marks is 0. It also empties the client's list of monster camps, so a server MUST send each `CampMarker` again before the `CreateNeutral` of its monsters, or they belong to no camp.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client reads only the two lowest bits of the stage: a stage with both clear
> marks, and any other removes.

<!-- holds from 3.03.0.198 up to 3.14.0.700 -->

> **In 3.03–3.13**
>
> A client reads only the two lowest bits of the stage: a stage with both clear
> marks, and any other removes.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it, `ParticlesCreated` included: a marked object holding a
> new particle's net id is removed before the particle is created.

<!-- holds from 3.03.0.198 up to 3.14.0.700 -->

> **In 3.03–3.13**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A create message for a marked net id replaces the marked object rather than
> keeping the id on it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client reads only the two lowest bits of the stage: a stage with both clear
> marks, and any other removes.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A create message for a marked net id replaces the marked object rather than keeping the id on it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The stage of `SoftReconnect` that marks is 1. It also empties the client's list of monster camps, so a server MUST send each `CampMarker` again before the `CreateNeutral` of its monsters, or they belong to no camp.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client compares the whole stage with 1: any other value, 0 among them,
> removes.

## Messages about objects a client does not hold

A message whose header names a net id the client does not hold, or whose body
names one it needs, does nothing, and the client answers nothing for it.
Creating messages are the exception, and so are the messages below.

<!-- holds from 0.9.22.14 up to 1.0.0.144 -->

> **In 0.9.22.14–1.0.0.143**
>
> - A `Replication` batch: [Ordering](ordering.md#across-channels) says what becomes of one naming a unit the client does not hold.

<!-- holds from 1.0.0.144 up to 3.01.0.1 -->

> **In 1.0.0.144–1.0.0.154**
>
> - `CreateFollower` does nothing where the unit it follows is not held.
> - A `Replication` batch: [Ordering](ordering.md#across-channels) says what becomes of one naming a unit the client does not hold.

<!-- holds from 3.01.0.1 up to 4.21.0.0 -->

> **In 3.01–4.20**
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
> Where a message whose header names a net id the client does not hold is one of
> these, that net id does not decide whether anything happens:
> `QueryStatusAnswer`, `SpawnStart`, `CreateChampion`, `CreateNeutral`,
> `CreateTurret`, `SpawnEnd`, `StartGame`, `GameEnded`, `ParticlesCreated`,
> `KillParticle`, `PingPlaced`, `GoldGained`, `ExperienceGained`,
> `MissileState`, `StatTick`, `Announcement`, `VersionSync`, `ClockSync`,
> `ClockConvergence`, `RegionRemoved`, `RegionAttached`, `RegionAdded`,
> `SpawnUnit`, `ChainTargets`, `CameraAck` and `MatchIdentity`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.25.21 up to 0.9.25.24 -->

> **In 0.9.25.21–0.9.25.23**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.22.16 up to 0.9.25.21 -->

> **In 0.9.22.16–0.9.25.20**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.22.14 up to 0.9.22.16 -->

> **In 0.9.22.14–0.9.22.15**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A path for a unit not held is read through and dropped, and is not applied
> once an object takes that net id. [Movement](movement.md) says when the
> `WaypointAck` is sent.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held. A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A path for a unit not held is read through and dropped, and is not applied
> once an object takes that net id. [Movement](movement.md) says when the
> `WaypointAck` is sent.

<!-- holds from 1.0.0.72 up to 1.0.0.74 -->

> **In 1.0.0.72–1.0.0.73**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held. A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

<!-- holds from 1.0.0.70 up to 1.0.0.72 -->

> **In 1.0.0.70–1.0.0.71**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held. A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

<!-- holds from 1.0.0.63 up to 1.0.0.70 -->

> **In 1.0.0.63–1.0.0.69**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held. A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

<!-- holds from 1.0.0.61 up to 1.0.0.63 -->

> **In 1.0.0.61–1.0.0.62**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held. A path for a unit not held is read through and dropped, and is not applied once an object takes that net id.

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

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.82 up to 1.0.0.83 -->

> **In 1.0.0.82**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.81 up to 1.0.0.82 -->

> **In 1.0.0.81**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.79 up to 1.0.0.81 -->

> **In 1.0.0.79–1.0.0.80**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.75 up to 1.0.0.79 -->

> **In 1.0.0.75–1.0.0.78**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied, and a client does not read past its points: it reads the next path from inside the one it skipped, so every later path of that message comes out wrong. The `WaypointAck` is sent as usual and lists that path.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied, and a client does not read past its points: it reads the next path from inside the one it skipped, so every later path of that message comes out wrong. The `WaypointAck` is sent as usual and lists that path.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `RegionRemoved` for a region a client does not hold does nothing. `SpawnPet` names the pet's owner in its header and carries the new pet's net id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never applied, and a client does not read past its points: it reads the next path from inside the one it skipped, so every later path of that message comes out wrong. The `WaypointAck` is sent as usual and lists that path.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not held is never
> applied, and a client does not read past its points: it reads the next path
> from inside the one it skipped, so every later path of that message comes out
> wrong. The `WaypointAck` is sent as usual and lists that path. A server MUST
> NOT name, in a group, a unit the client does not yet hold.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 1.0.0.132 up to 3.04.0.78 -->

> **In 1.0.0.132–3.03**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.5.0.68 up to 3.6.0.388 -->

> **In 3.5**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.04.0.78 up to 3.5.0.68 -->

> **In 3.04**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.9.0.491 up to 3.10.0.237 -->

> **In 3.9**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.8.0.226 up to 3.9.0.491 -->

> **In 3.8**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.7.0.328 up to 3.8.0.226 -->

> **In 3.7**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `RegionRemoved` for a region a client does not hold does nothing. A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id, and its `WaypointAck` is sent as usual. `EnterSight` and `EnterLocalSight` act on the messages they carry whether or not the client holds the unit they name.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `RegionRemoved` for a region a client does not hold does nothing.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `SpawnPet` names the pet's owner in its header and carries the new pet's net
> id in its body, and does nothing where that owner is not held.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `SpawnPet` takes the net id in its header for the new pet, but does nothing
> where the owner its body names is not held.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `SpawnPet` takes the net id in its header for the new pet. Where the owner
> its body names is not held it creates nothing, but still removes an object
> holding that net id where `SoftReconnect` has marked it.
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is
> read through and kept rather than dropped, and its `WaypointAck` is sent as
> usual.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `SpawnPet` takes the net id in its header for the new pet. Where the owner its
> body names is not held it creates nothing, but still removes any object
> holding that net id.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is
> applied once an object takes that net id, and its `WaypointAck` is sent as
> usual.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is
> applied once an object takes that net id, and its `WaypointAck` is sent as
> usual.
>
> `EnterSight` and `EnterLocalSight` act on the messages they carry whether or
> not the client holds the unit they name.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is
> applied once an object takes that net id, and its `WaypointAck` is sent as
> usual.
>
> `EnterSight` and `EnterLocalSight` act on the messages they carry whether or not the client holds the unit they name. Where it still does not hold the unit after them, what follows them, a path included, is lost.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id, and its `WaypointAck` is sent as usual. Where several wait for one net id, the unit can end on an older one, so a server SHOULD send only one before the unit exists.
>
> `EnterSight` and `EnterLocalSight` act on the messages they carry whether or
> not the client holds the unit they name.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client fails on a `RegionMoved` naming a region it does not hold, one whose
> lifetime has run out included, and a server MUST NOT send one.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `SpawnPet` takes the net id in its header for the new pet. Where the owner its
> body names is not held it creates nothing, but still removes an object holding that net id where `SoftReconnect` has marked it.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` path for a unit not yet held is applied once an object takes that net id, and its `WaypointAck` is sent as usual. `EnterSight` and `EnterLocalSight` act on the messages they carry whether or not the client holds the unit they name.

<!-- holds from 4.18.0.271 up to 4.21.0.0 -->

> **In 4.18–4.20**
>
> `SpawnPet` takes the net id in its header for the new pet.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A `SpawnPet` first removes any object holding its net id, and then creates
> nothing where the owner its body names is not held. One whose header names
> the owner itself removes the owner and creates no pet.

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

<!-- holds from 0.8.13.26 up to 3.14.0.700 -->

> **In 0.8.13.26–3.13**
>
> Only `A` to `Z` change, so `SummonerFlash` and `summonerflash` give one
> number.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> Only `A` to `Z` change, so `SummonerFlash` and `summonerflash` give one
> number.

A particle's name includes its extension, so the number comes from
`global_ss_flash.troy` and not from `global_ss_flash`. The nine bytes
`123456789` give 0x0678AEE9.

<!-- holds from 0.8.13.26 up to 3.14.0.700 -->

> **In 0.8.13.26–3.13**
>
> A byte from 128 to 255 enters the hash as its value less 256, worked in 32
> bits, rather than as itself.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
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

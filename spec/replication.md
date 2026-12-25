# Replication

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> How the values of the units a client can see reach it.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> With `Replication` a server states what has changed about the units a client can see: for each unit, the groups of values it carries and which values of each follow. What the values are follows from the unit.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> The groups follow in the order 0 to 4, and nothing gives a group's length: each value is four bytes, so a group takes four bytes for its set of values and four for each bit that set has set.
>
> Each value is a 32-bit float or a 32-bit unsigned integer, and travels as it stands.
>
> A client passes over a set bit its table has no row for, and a group its table has none of, by their four bytes each, without taking anything from them. It passes over the values of a unit whose kind has no table the same way, and still answers the batch.

<!-- holds from 1.0.0.61 up to 1.0.0.74, from 1.0.0.75 up to 1.0.0.86,
     from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.133–1.0.0.139**
>
> The groups follow in the order 0 to 4, and nothing gives a group's length: each value is four bytes, so a group takes four bytes for its set of values and four for each bit that set has set.
>
> Each value is a 32-bit float or a 32-bit unsigned integer, and travels as it stands.
>
> A client passes over a set bit its table has no row for, and a group its table has none of, by their four bytes each, without taking anything from them. It passes over the values of a unit whose kind has no table the same way.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The groups follow in the order 0 to 4, and nothing gives a group's length:
> each value is four bytes, so a group takes four bytes for its set of values and
> four for each bit that set has set.
>
> Each value is a 32-bit float or a 32-bit unsigned integer, and travels as it
> stands.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A value that says yes or no is an integer, 1 for yes and 0 for no.

<!-- holds from 3.10.0.237 up to 4.21.0.0 -->

> **In 3.10–4.20**
>
> The groups follow in the order 0, 1, 2, 3, 5 and then 4: group 4 comes last,
> each behind the length of its run, the number of bytes the run takes.
>
> Each value takes one of two shapes, and nothing on the wire says which.
>
> A value that counts is a thirty two bit unsigned integer, and a value with a
> sign travels as the same thirty two bits. It takes seven bits from each byte,
> lowest seven first, and the top bit of a byte is set while another byte
> follows.
>
> A value that measures takes one of three forms: a single byte of 255 meaning
> zero; a byte of 254 followed by four bytes; or four bytes on their own. The
> four bytes are the measure itself, a thirty two bit float, lowest byte first.
> A client reads a first byte of 255 as zero and of 254 as the start of the
> second form, so a sending end MUST write the byte of 254 before a measure
> whose lowest byte is 254 or 255.

## What settles a reading

A run is a sequence of values with nothing between them, in the order the set
bits name them, lowest first.

The bit that names a value means different things for different units.
Champions, turrets, minions and units belonging to no side, and buildings each
answer to a table of their own, so the same bit in the same group is one value
on one unit and another on the next. A sending end MUST write the table the
unit it names answers to.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A prop answers to no table.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> Props answer to a table of their own as well.

Which table a unit answers to follows from the message that put it on the field (see [Units](units.md)).

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.96 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.21.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.96–1.0.0.126, 1.0.0.140, 3.10, 4.4–4.20**
>
> A building, which no message creates, answers to the building table.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.96 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306, from 4.17.0.233 up to 4.21.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.96–1.0.0.126, 1.0.0.140, 3.10, 4.17–4.20**
>
> The building table is the same on every map.

<!-- holds from 1.0.0.119 up to 4.21.0.0 -->

> **In 1.0.0.119–4.20**
>
> A server states a building's health as it changes. An inhibitor's full health is 4000 and a nexus's 5500; on maps 4 and 10 they are 3000 and 5000. A spawn point's stays at 100000000.

<!-- holds from 1.0.0.143 up to 4.21.0.0 -->

> **In 1.0.0.143–4.20**
>
> A building starts out proof against harm, with group 5 holding 0 and 0x1800000: no one is allowed to aim at it. As an inhibitor or a nexus opens to attack, a server clears its proof and sends 1 and 0x2000000 in group 5. As it falls, `BuildingDied` goes out first, and then health 0, the proof set and group 5 as at the start.

<!-- holds from 0.9.25.24 up to 4.21.0.0 -->

> **In 0.9.25.24–4.20**
>
> ## Which batches a client takes

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 4.21.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> Which batches of values a client takes, and how it answers them.

<!-- holds from 1.0.0.61 up to 1.0.0.74, from 1.0.0.75 up to 1.0.0.86,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233, from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> Which batches of values a client takes.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 4.21.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> `TransientAck` carries a client's answer to a batch. A client sends one answer for each batch it answers, in the order the batches came, including a batch that repeats the `syncId` of the batch before it. [Ordering](ordering.md) says which batches a client takes, and what that requires of a server.

<!-- holds from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237,
     from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233 -->

> **In 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16**
>
> [Ordering](ordering.md) says which batches a client takes, and what that requires of a server.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 3.6.0.388 up to 3.7.0.328,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 3.6, 4.4**
>
> A client answers a batch with `TransientAck` only where it holds every unit the batch names, whether or not it took the values.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Whether a client takes a batch on the clock, events and transient channels
> alike is not recorded.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A client takes a batch on the clock, events and transient channels alike.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 4.21.0.0 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 4.17, 4.20**
>
> A client answers a batch as soon as it arrives, within the spawn run or not.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client answers a batch only where each unit it names can take the values.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A client takes a batch on the clock, events and transient channels alike.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.96 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.21.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.96–1.0.0.126, 1.0.0.140, 3.10, 4.4–4.20**
>
> ## Reading the tables
>
> How the tables of a build's replicated values read.
>
> Each row gives the group and bits that name a value and what the value is.

<!-- holds from 1.0.0.119 up to 4.21.0.0 -->

> **In 1.0.0.119–4.20**
>
> A percent is written as a fraction: 0.1 is ten percent. Experience is all a champion has gained since the match began, and goes on growing past the last level.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `ValueGroup0` to `ValueGroup3` carry groups 0 to 3.
>
> ## A champion
>
> | Group | Bits     | Value                                                                                             |
> | ----- | -------- | ------------------------------------------------------------------------------------------------- |
> | 0     | 0 to 3   | Health and resource as they stand, then at their greatest                                         |
> | 0     | 4 to 26  | What the spell in slots 0 to 22 costs                                                             |
> | 0     | 27       | What the champion is doing, as a set of bits                                                      |
> | 0     | 28 to 31 | Whether it is proof against spells, proof against all harm, targetable, and proof against strikes |
> | 1     | 0        | Gold in hand                                                                                      |
> | 1     | 1        | Experience                                                                                        |
> | 1     | 2        | Which slots can be cast from                                                                      |
> | 1     | 3 to 4   | Whether it is proof against strikes, then against spells                                          |
> | 1     | 5 to 6   | What the spell in slots 0 and 1 of the second set costs                                           |
> | 1     | 7        | Damage it deals by striking                                                                       |
> | 1     | 8        | Damage its spells deal before modifiers                                                           |
> | 1     | 9        | How often it turns a blow aside                                                                   |
> | 1     | 10       | Its size                                                                                          |
> | 1     | 11       | How often it strikes critically                                                                   |
> | 1     | 12 to 13 | Armour and spell resistance                                                                       |
> | 1     | 14 to 15 | How fast health and resource return                                                               |
> | 1     | 16       | How fast it moves                                                                                 |
> | 1     | 17       | How far it strikes from                                                                           |
> | 1     | 18 to 19 | Flat and percent modifiers on the damage it strikes with                                          |
> | 1     | 20 to 21 | Flat and percent modifiers on its spells' damage                                                  |
> | 1     | 22 to 23 | Flat and percent reduction of the spell damage it takes                                           |
> | 1     | 24       | A multiplier on how fast it strikes                                                               |
> | 1     | 25       | A flat addition to how far it casts                                                               |
> | 1     | 26       | A modifier on its cooldowns                                                                       |
> | 2     | 0 to 1   | A percent and a flat addition to how far it sees                                                  |
> | 3     | 0        | Level                                                                                             |
>
> ## A turret
>
> | Group | Bits     | Value                                                    |
> | ----- | -------- | -------------------------------------------------------- |
> | 0     | 0        | Damage it deals by striking                              |
> | 0     | 1 to 2   | Armour and spell resistance                              |
> | 0     | 3        | How fast it moves                                        |
> | 0     | 4        | A multiplier on how fast it strikes                      |
> | 0     | 5        | Its size                                                 |
> | 0     | 6 to 7   | Flat and percent modifiers on the damage it strikes with |
> | 0     | 8 to 9   | Flat and percent modifiers on its spells' damage         |
> | 0     | 10 to 11 | How fast health and resource return                      |
> | 2     | 0 to 1   | How far it sees                                          |
> | 3     | 0        | Health                                                   |
>
> ## A minion
>
> | Group | Bits   | Value                                                    |
> | ----- | ------ | -------------------------------------------------------- |
> | 0     | 0 to 1 | Health as it stands, then at its greatest                |
> | 0     | 2 to 3 | Whether it is proof against strikes, then against spells |
>
> The rest of a minion's values is not recorded.

<!-- holds from 0.9.25.24 up to 1.0.0.61, from 1.0.0.96 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.60, 1.0.0.96–1.0.0.126, 1.0.0.140**
>
> Each row also gives the type a value is written in.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                             | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------- | ----- |
> | 0     | 0        | Experience                                                                                        | float |
> | 0     | 1        | Gold in hand                                                                                      | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                             | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                              | float |
> | 0     | 8 to 11  | What the spell in slots 41 to 44 costs                                                            | float |
> | 0     | 12 to 13 | What the spell in slots 0 and 1 of the second set costs                                           | float |
> | 1     | 0 to 1   | Health and resource as they stand                                                                 | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                             | float |
> | 1     | 4        | What the champion is doing, as a set of bits                                                      | u32   |
> | 1     | 5 to 8   | Whether it is proof against spells, proof against all harm, targetable, and proof against strikes | u32   |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 8 and 5                 | u32   |
> | 2     | 2        | Damage it deals by striking                                                                       | float |
> | 2     | 3        | Damage its spells deal before modifiers                                                           | float |
> | 2     | 4        | How often it turns a blow aside                                                                   | float |
> | 2     | 5        | Its size                                                                                          | float |
> | 2     | 6        | How often it strikes critically                                                                   | float |
> | 2     | 7 to 8   | Armour and spell resistance                                                                       | float |
> | 2     | 9 to 10  | How fast health and resource return                                                               | float |
> | 2     | 11       | How fast it moves                                                                                 | float |
> | 2     | 12       | How far it strikes from                                                                           | float |
> | 2     | 13 to 14 | Flat and percent modifiers on the damage it strikes with                                          | float |
> | 2     | 15 to 16 | Flat and percent modifiers on its spells' damage                                                  | float |
> | 2     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                           | float |
> | 2     | 19       | A multiplier on how fast it strikes                                                               | float |
> | 2     | 20       | A flat addition to how far it casts                                                               | float |
> | 2     | 21       | A modifier on its cooldowns                                                                       | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees                                                  | float |
> | 3     | 2        | Level                                                                                             | u32   |
>
> ## A turret
>
> | Group | Bits     | Value                                                    | Type  |
> | ----- | -------- | -------------------------------------------------------- | ----- |
> | 1     | 0        | Damage it deals by striking                              | float |
> | 1     | 1 to 2   | Armour and spell resistance                              | float |
> | 1     | 3        | How fast it moves                                        | float |
> | 1     | 4        | A multiplier on how fast it strikes                      | float |
> | 1     | 5        | Its size                                                 | float |
> | 1     | 6 to 7   | Flat and percent modifiers on the damage it strikes with | float |
> | 1     | 8 to 9   | Flat and percent modifiers on its spells' damage         | float |
> | 1     | 10 to 11 | How fast health and resource return                      | float |
> | 1     | 12 to 13 | Health as it stands, then at its greatest                | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees         | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                             | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------- | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                         | float |
> | 1     | 2 to 3   | Whether it is proof against strikes, then against spells                                          | u32   |
> | 1     | 4        | What the unit is doing, as a set of bits                                                          | u32   |
> | 1     | 5 to 8   | Whether it is proof against spells, proof against all harm, targetable, and proof against strikes | u32   |
> | 1     | 9        | Damage it deals by striking                                                                       | float |
> | 1     | 10 to 11 | Armour and spell resistance                                                                       | float |
> | 1     | 12       | How fast it moves                                                                                 | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                               | float |
> | 1     | 14       | Its size                                                                                          | float |
> | 1     | 15 to 16 | Flat and percent modifiers on the damage it strikes with                                          | float |
> | 1     | 17 to 18 | Flat and percent modifiers on its spells' damage                                                  | float |
> | 1     | 19 to 20 | How fast health and resource return                                                               | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0 to 1 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 2      | Health as it stands                                  | float |

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                             | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------- | ----- |
> | 0     | 0        | Experience                                                                                        | float |
> | 0     | 1        | Gold in hand                                                                                      | float |
> | 0     | 2 to 3   | Which slots of the champion's own can be cast from, slots 0 to 31 then 32 on                      | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                              | float |
> | 0     | 8 to 15  | What the spell in slots 41 to 48 costs                                                            | float |
> | 0     | 16 to 19 | What the spell in slots 0 to 3 of the second set costs                                            | float |
> | 1     | 0 to 1   | Health and resource as they stand                                                                 | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                             | float |
> | 1     | 4        | What the champion is doing, as a set of bits                                                      | u32   |
> | 1     | 5 to 8   | Whether it is proof against spells, proof against all harm, targetable, and proof against strikes | u32   |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 8 and 5                 | u32   |
> | 2     | 2        | Damage it deals by striking                                                                       | float |
> | 2     | 3        | Damage its spells deal before modifiers                                                           | float |
> | 2     | 4        | How often it turns a blow aside                                                                   | float |
> | 2     | 5        | Its size                                                                                          | float |
> | 2     | 6        | How often it strikes critically                                                                   | float |
> | 2     | 7 to 8   | Armour and spell resistance                                                                       | float |
> | 2     | 9 to 10  | How fast health and resource return                                                               | float |
> | 2     | 11       | How fast it moves                                                                                 | float |
> | 2     | 12       | How far it strikes from                                                                           | float |
> | 2     | 13 to 14 | Flat and percent modifiers on the damage it strikes with                                          | float |
> | 2     | 15 to 16 | Flat and percent modifiers on its spells' damage                                                  | float |
> | 2     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                           | float |
> | 2     | 19       | A multiplier on how fast it strikes                                                               | float |
> | 2     | 20       | A flat addition to how far it casts                                                               | float |
> | 2     | 21       | A modifier on its cooldowns                                                                       | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees                                                  | float |
> | 3     | 2        | Level                                                                                             | u32   |
>
> ## A turret
>
> | Group | Bits     | Value                                                    | Type  |
> | ----- | -------- | -------------------------------------------------------- | ----- |
> | 1     | 0        | Damage it deals by striking                              | float |
> | 1     | 1 to 2   | Armour and spell resistance                              | float |
> | 1     | 3        | How fast it moves                                        | float |
> | 1     | 4        | A multiplier on how fast it strikes                      | float |
> | 1     | 5        | Its size                                                 | float |
> | 1     | 6 to 7   | Flat and percent modifiers on the damage it strikes with | float |
> | 1     | 8 to 9   | Flat and percent modifiers on its spells' damage         | float |
> | 1     | 10 to 11 | How fast health and resource return                      | float |
> | 1     | 12 to 13 | Health as it stands, then at its greatest                | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees         | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                             | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------- | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                         | float |
> | 1     | 2 to 3   | Whether it is proof against strikes, then against spells                                          | u32   |
> | 1     | 4        | What the unit is doing, as a set of bits                                                          | u32   |
> | 1     | 5 to 8   | Whether it is proof against spells, proof against all harm, targetable, and proof against strikes | u32   |
> | 1     | 9        | Damage it deals by striking                                                                       | float |
> | 1     | 10 to 11 | Armour and spell resistance                                                                       | float |
> | 1     | 12       | How fast it moves                                                                                 | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                               | float |
> | 1     | 14       | Its size                                                                                          | float |
> | 1     | 15 to 16 | Flat and percent modifiers on the damage it strikes with                                          | float |
> | 1     | 17 to 18 | Flat and percent modifiers on its spells' damage                                                  | float |
> | 1     | 19 to 20 | How fast health and resource return                                                               | float |
> | 3     | 0 to 1   | A percent and a flat addition to how far it sees                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0 to 1 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 2      | Health as it stands                                  | float |

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2        | Which slots can be cast from                                                                           | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in slots 41 to 48 costs                                                                 | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 5        | Damage it deals by striking                                                                            | float |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 7        | How often it turns a blow aside                                                                        | float |
> | 1     | 8        | How often it strikes critically                                                                        | float |
> | 1     | 9        | Armour                                                                                                 | float |
> | 1     | 10       | Spell resistance                                                                                       | float |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | float |
> | 1     | 13       | How far it strikes from                                                                                | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 20       | A flat addition to how far it casts                                                                    | float |
> | 1     | 21       | A modifier on its cooldowns                                                                            | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 4 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | A value whose meaning is not recorded                                                                  | float |
> | 3     | 8        | Level                                                                                                  | u32   |
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 9        | Damage it deals by striking                                                                            | float |
> | 1     | 10 to 11 | Armour and spell resistance                                                                            | float |
> | 1     | 12       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | How fast health and resource return                                                                    | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2        | Which slots can be cast from                                                                           | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in slots 41 to 48 costs                                                                 | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 5        | Damage it deals by striking                                                                            | float |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 7        | How often it turns a blow aside                                                                        | float |
> | 1     | 8        | How often it strikes critically                                                                        | float |
> | 1     | 9        | Armour                                                                                                 | float |
> | 1     | 10       | Spell resistance                                                                                       | float |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | float |
> | 1     | 13       | How far it strikes from                                                                                | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 20       | A flat addition to how far it casts                                                                    | float |
> | 1     | 21       | A modifier on its cooldowns                                                                            | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 4 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | Its size                                                                                               | float |
> | 3     | 8        | Level                                                                                                  | u32   |
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 9        | Damage it deals by striking                                                                            | float |
> | 1     | 10 to 11 | Armour and spell resistance                                                                            | float |
> | 1     | 12       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | How fast health and resource return                                                                    | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in each of eight further slots costs                                                    | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 5        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 8        | How often it turns a blow aside                                                                        | float |
> | 1     | 9        | How often it strikes critically                                                                        | float |
> | 1     | 10       | Armour                                                                                                 | float |
> | 1     | 11       | Spell resistance                                                                                       | float |
> | 1     | 12 to 13 | How fast health and resource return                                                                    | float |
> | 1     | 14       | How far it strikes from                                                                                | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 20       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 21       | A flat addition to how far it casts                                                                    | float |
> | 1     | 22       | A modifier on its cooldowns                                                                            | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as a percent                                                | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as a percent                                      | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 5 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | A value whose meaning is not recorded                                                                  | float |
> | 3     | 8        | Level                                                                                                  | u32   |
>
> What the second set and the eight further slots hold is not recorded, and a
> server writes zero in their costs. Which bit of what a champion is doing means
> what is not recorded either. A client sets the sides that can aim at a unit to
> 33554432 where any can and 25165824 where none can.
>
> A champion's eight further slots are slots 41 to 48.
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 15       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 9        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 10       | Damage it deals by striking                                                                            | float |
> | 1     | 11 to 12 | Armour and spell resistance                                                                            | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | How fast health and resource return                                                                    | float |
> | 1     | 19 to 20 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 3      | Which sides can aim at it, as a set of bits          | u32   |

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in each of eight further slots costs                                                    | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 5        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 8        | How often it turns a blow aside                                                                        | float |
> | 1     | 9        | How often it strikes critically                                                                        | float |
> | 1     | 10       | Armour                                                                                                 | float |
> | 1     | 11       | Spell resistance                                                                                       | float |
> | 1     | 12 to 13 | How fast health and resource return                                                                    | float |
> | 1     | 14       | How far it strikes from                                                                                | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 20       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 21       | A flat addition to how far it casts                                                                    | float |
> | 1     | 22       | A modifier on its cooldowns                                                                            | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as a percent                                                | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as a percent                                      | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 5 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | A value whose meaning is not recorded                                                                  | float |
> | 3     | 8        | Level                                                                                                  | u32   |
>
> What the second set and the eight further slots hold is not recorded, and a
> server writes zero in their costs. Which bit of what a champion is doing means
> what is not recorded either. A client sets the sides that can aim at a unit to
> 33554432 where any can and 25165824 where none can.
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 15       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 9        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 10       | Damage it deals by striking                                                                            | float |
> | 1     | 11 to 12 | Armour and spell resistance                                                                            | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | How fast health and resource return                                                                    | float |
> | 1     | 19 to 20 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A building
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 3      | Which sides can aim at it, as a set of bits          | u32   |

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in each of eight further slots costs                                                    | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 5        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 8        | How often it turns a blow aside                                                                        | float |
> | 1     | 9        | How often it strikes critically                                                                        | float |
> | 1     | 10       | Armour                                                                                                 | float |
> | 1     | 11       | Spell resistance                                                                                       | float |
> | 1     | 12 to 13 | How fast health and resource return                                                                    | float |
> | 1     | 14       | How far it strikes from                                                                                | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 20       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 21       | A flat addition to how far it casts                                                                    | float |
> | 1     | 22       | A modifier on its cooldowns                                                                            | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as a percent                                                | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as a percent                                      | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 5 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | A value whose meaning is not recorded                                                                  | float |
> | 3     | 8        | Level                                                                                                  | u32   |
>
> What the second set and the eight further slots hold is not recorded, and a
> server writes zero in their costs. Which bit of what a champion is doing means
> what is not recorded either. A client sets the sides that can aim at a unit to
> 33554432 where any can and 25165824 where none can.
>
> A champion's eight further slots are slots 42 to 49. Its group 3 bit 9 holds
> the kills it has taken from no side, as a u32.
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 15       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 9        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 10       | Damage it deals by striking                                                                            | float |
> | 1     | 11 to 12 | Armour and spell resistance                                                                            | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | How fast health and resource return                                                                    | float |
> | 1     | 19 to 20 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | A value whose meaning is not recorded                                                                  | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 3      | Which sides can aim at it, as a set of bits          | u32   |

<!-- holds from 1.0.0.129 up to 1.0.0.138 -->

> **In 1.0.0.129–1.0.0.137**
>
> A champion's group 2 also carries two floats, at bits 0 and 1. A server writes zero in both.

<!-- holds from 1.0.0.119 up to 1.0.0.124 -->

> **In 1.0.0.119–1.0.0.123**
>
> A champion's group 3 also carries, at bit 9, the kills it has taken from no side, as a u32.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in each of eight further slots costs                                                    | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 5        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 8        | How often it turns a blow aside                                                                        | float |
> | 1     | 9        | How often it strikes critically                                                                        | float |
> | 1     | 10       | Armour                                                                                                 | float |
> | 1     | 11       | Spell resistance                                                                                       | float |
> | 1     | 12 to 13 | How fast health and resource return                                                                    | float |
> | 1     | 14       | How far it strikes from                                                                                | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 20       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 21       | A flat addition to how far it casts                                                                    | float |
> | 1     | 22       | A modifier on its cooldowns                                                                            | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 5 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | Its size                                                                                               | float |
> | 3     | 8        | Level                                                                                                  | u32   |
> | 3     | 9        | Kills taken from no side                                                                               | u32   |
>
> What the second set and the eight further slots hold is not recorded, and a
> server writes zero in their costs. Which bit of what a champion is doing means
> what is not recorded either. A client sets the sides that can aim at a unit to
> 33554432 where any can and 25165824 where none can.
>
> A champion's eight further slots are slots 42 to 49, and bit n of either set
> of slots that can be cast from stands for slot n. Its group 3 bit 9 holds the
> kills it has taken from no side, as a u32.
>
> ## A prop
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1      | Health as it stands, again                           | float |
> | 1     | 2 to 3 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 4      | Which sides can aim at it, as a set of bits          | u32   |
> | 3     | 0 to 1 | A flat and a percent addition to how far it sees     | float |
> | 3     | 2      | How fast it moves                                    | float |
> | 3     | 3      | Its size                                             | float |
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 15       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 9        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 10       | Damage it deals by striking                                                                            | float |
> | 1     | 11 to 12 | Armour and spell resistance                                                                            | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | How fast health and resource return                                                                    | float |
> | 1     | 19 to 20 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 3      | Which sides can aim at it, as a set of bits          | u32   |

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in slots 42 to 49 costs                                                                 | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and proof against strikes                  | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8        | Armour                                                                                                 | float |
> | 1     | 9        | Spell resistance                                                                                       | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 6   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 7        | How fast it moves                                                                                      | float |
> | 3     | 8        | Its size                                                                                               | float |
> | 3     | 9        | Level                                                                                                  | u32   |
> | 3     | 10       | Kills taken from no side                                                                               | u32   |
>
> Bit n of either set of slots that can be cast from stands for slot n. What the
> second set and slots 42 to 49 hold is not recorded, and a server writes zero
> in their costs. Which bit of what a champion is doing means what is not
> recorded either.
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 2        | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 3 to 5   | Whether it is proof against spells, proof against all harm, and proof against strikes                  | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7 to 8   | Armour and spell resistance                                                                            | float |
> | 1     | 9        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 10 to 12 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 13       | How fast health returns                                                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and proof against strikes                  | u32   |
> | 1     | 8        | Damage it deals by striking                                                                            | float |
> | 1     | 9 to 10  | Armour and spell resistance                                                                            | float |
> | 1     | 11       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 12 to 14 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 15 to 16 | How fast health and resource return                                                                    | float |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
>
> ## A building
>
> Inhibitors, nexuses and the buildings minions come from share one table.
>
> | Group | Bits | Value                                | Type  |
> | ----- | ---- | ------------------------------------ | ----- |
> | 1     | 0    | Health as it stands                  | float |
> | 1     | 1    | Whether it is proof against all harm | u32   |
>
> ## A prop
>
> | Group | Bits   | Value                                            | Type  |
> | ----- | ------ | ------------------------------------------------ | ----- |
> | 1     | 0      | Health as it stands                              | float |
> | 1     | 1      | Health as it stands, again                       | float |
> | 1     | 2      | Whether it is proof against all harm             | u32   |
> | 3     | 0 to 1 | A flat and a percent addition to how far it sees | float |
> | 3     | 2      | How fast it moves                                | float |
> | 3     | 3      | Its size                                         | float |

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.21.0.0 -->

> **In 3.10, 4.4–4.20**
>
> Each row also gives the shape a sending end writes the value in.

<!-- holds from 1.0.0.127 up to 1.0.0.129 -->

> **In 1.0.0.127–1.0.0.128**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Experience                                                                                             | float |
> | 0     | 1        | Gold in hand                                                                                           | float |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in each of eight further slots costs                                                    | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 4        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 5        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 8        | How often it turns a blow aside                                                                        | float |
> | 1     | 9        | How often it strikes critically                                                                        | float |
> | 1     | 10       | Armour                                                                                                 | float |
> | 1     | 11       | Spell resistance                                                                                       | float |
> | 1     | 12 to 13 | How fast health and resource return                                                                    | float |
> | 1     | 14       | How far it strikes from                                                                                | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 20       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 21       | A flat addition to how far it casts                                                                    | float |
> | 1     | 22       | A modifier on its cooldowns                                                                            | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 2     | 0 to 1   | Whether it is proof against strikes, then against spells, as group 1 bits 5 and 1                      | u32   |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4 to 5   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 6        | How fast it moves                                                                                      | float |
> | 3     | 7        | Its size                                                                                               | float |
> | 3     | 8        | Level                                                                                                  | u32   |
> | 3     | 9        | Kills taken from no side                                                                               | u32   |

<!-- holds from 1.0.0.127 up to 1.0.0.129 -->

> **In 1.0.0.127–1.0.0.128**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 14       | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 15       | Whether it is proof against strikes                                                                    | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.127 up to 1.0.0.129 -->

> **In 1.0.0.127–1.0.0.128**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, proof against all harm, and targetable                             | u32   |
> | 1     | 8        | Which sides can aim at it, as a set of bits                                                            | u32   |
> | 1     | 9        | Whether it is proof against strikes                                                                    | u32   |
> | 1     | 10       | Damage it deals by striking                                                                            | float |
> | 1     | 11 to 12 | Armour and spell resistance                                                                            | float |
> | 1     | 13       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 17 to 18 | How fast health and resource return                                                                    | float |
> | 1     | 19 to 20 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.127 up to 1.0.0.129 -->

> **In 1.0.0.127–1.0.0.128**
>
> ## A building
>
> | Group | Bits   | Value                                                | Type  |
> | ----- | ------ | ---------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                  | float |
> | 1     | 1 to 2 | Whether it is proof against all harm, and targetable | u32   |
> | 1     | 3      | Which sides can aim at it, as a set of bits          | u32   |

<!-- holds from 1.0.0.129 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.142 -->

> **In 1.0.0.129–1.0.0.139, 1.0.0.141**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in eight further slots costs                                                            | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 6   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 7        | How fast it moves                                                                                      | float |
> | 3     | 8        | Its size                                                                                               | float |
> | 3     | 9        | Level                                                                                                  | u32   |
> | 3     | 10       | Kills taken from no side                                                                               | u32   |

<!-- holds from 1.0.0.142 up to 1.0.0.143 -->

> **In 1.0.0.142**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in eight further slots costs                                                            | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | Level                                                                                                  | u32   |
> | 3     | 13       | Kills taken from no side                                                                               | u32   |

<!-- holds from 1.0.0.143 up to 1.0.0.144 -->

> **In 1.0.0.143**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 6   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 7 to 14  | What the spell in eight further slots costs                                                            | float |
> | 0     | 15 to 16 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | Level                                                                                                  | u32   |
> | 3     | 13       | Kills taken from no side                                                                               | u32   |
> | 3     | 14 to 15 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 1.0.0.144 up to 1.0.0.145 -->

> **In 1.0.0.144**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | Level                                                                                                  | u32   |
> | 3     | 13       | Kills taken from no side                                                                               | u32   |
> | 3     | 14 to 15 | Whether anything is allowed to aim at it, and which side is                                            | u32   |
>
> The rest of group 0 is not recorded.

<!-- holds from 1.0.0.145 up to 1.0.0.147 -->

> **In 1.0.0.145–1.0.0.146**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3        | A server writes zero                                                                                   | u32   |
> | 0     | 4 to 7   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 8 to 15  | What the spell in eight further slots costs                                                            | float |
> | 0     | 16 to 17 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | Level                                                                                                  | u32   |
> | 3     | 13       | Kills taken from no side                                                                               | u32   |
> | 3     | 14 to 15 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 1.0.0.147 up to 1.0.0.149 -->

> **In 1.0.0.147–1.0.0.148**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 4   | A server writes zero                                                                                   | u32   |
> | 0     | 5 to 8   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 9 to 16  | What the spell in eight further slots costs                                                            | float |
> | 0     | 17 to 18 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21 to 22 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 23 to 24 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 25       | Life steal                                                                                             | float |
> | 1     | 26       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | Level                                                                                                  | u32   |
> | 3     | 13       | Kills taken from no side                                                                               | u32   |
> | 3     | 14 to 15 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 1.0.0.149 up to 1.0.0.150 -->

> **In 1.0.0.149**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 4   | A server writes zero                                                                                   | u32   |
> | 0     | 5 to 8   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 9 to 16  | What the spell in eight further slots costs                                                            | float |
> | 0     | 17 to 18 | What the spell in slots 0 and 1 of the second set costs                                                | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21       | When its passive's cooldown ends, as a moment on the match clock                                       | float |
> | 1     | 22       | How long its passive's cooldown lasts in all                                                           | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | How wide a path it needs                                                                               | float |
> | 3     | 13       | Level                                                                                                  | u32   |
> | 3     | 14       | Kills taken from no side                                                                               | u32   |
> | 3     | 15 to 16 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 1.0.0.150 up to 3.01.0.1 -->

> **In 1.0.0.150–1.0.0.154**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 4   | A server writes zero                                                                                   | u32   |
> | 0     | 5 to 8   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 9 to 16  | What the spell in eight further slots costs                                                            | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21       | When its passive's cooldown ends, as a moment on the match clock                                       | float |
> | 1     | 22       | How long its passive's cooldown lasts in all                                                           | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | How wide a path it needs                                                                               | float |
> | 3     | 13       | Level                                                                                                  | u32   |
> | 3     | 14       | Kills taken from no side                                                                               | u32   |
> | 3     | 15 to 16 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 3.01.0.1 up to 3.04.0.78 -->

> **In 3.01–3.03**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 0     | 0        | Gold in hand                                                                                           | float |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | u32   |
> | 0     | 3 to 4   | A server writes zero                                                                                   | u32   |
> | 0     | 5 to 8   | What the spell in slots 0 to 3 costs                                                                   | float |
> | 0     | 9 to 24  | What the spell in sixteen further slots costs                                                          | float |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | u32   |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 4        | Damage it deals by striking                                                                            | float |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | float |
> | 1     | 6        | How often it turns a blow aside                                                                        | float |
> | 1     | 7        | How often it strikes critically                                                                        | float |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | float |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | float |
> | 1     | 12       | How far it strikes from                                                                                | float |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 19       | A flat addition to how far it casts                                                                    | float |
> | 1     | 20       | A modifier on its cooldowns                                                                            | float |
> | 1     | 21       | When its passive's cooldown ends, as a moment on the match clock                                       | float |
> | 1     | 22       | How long its passive's cooldown lasts in all                                                           | float |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | float |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | float |
> | 1     | 27       | Life steal                                                                                             | float |
> | 1     | 28       | Spell vamp                                                                                             | float |
> | 1     | 29       | Crowd-control reduction                                                                                | float |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 3     | 4        | Experience                                                                                             | float |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | float |
> | 3     | 10       | How fast it moves                                                                                      | float |
> | 3     | 11       | Its size                                                                                               | float |
> | 3     | 12       | How wide a path it needs                                                                               | float |
> | 3     | 13       | Level                                                                                                  | u32   |
> | 3     | 14       | Kills taken from no side                                                                               | u32   |
> | 3     | 15 to 16 | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 3.04.0.78 up to 3.5.0.68 -->

> **In 3.04**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1 to 2   | Which slots can be cast from: the champion's own, then the second set                                  | counted  |
> | 0     | 3        | Points held for evolving a spell                                                                       | counted  |
> | 0     | 4        | Which spells have evolved, as a set of bits                                                            | counted  |
> | 0     | 5 to 8   | What the spell in slots 0 to 3 costs                                                                   | measured |
> | 0     | 9 to 24  | What the spell in sixteen further slots costs                                                          | measured |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | counted  |
> | 1     | 1 to 3   | Whether it is proof against spells, all harm and strikes                                               | counted  |
> | 1     | 4        | Damage it deals by striking                                                                            | measured |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 6        | How often it turns a blow aside                                                                        | measured |
> | 1     | 7        | How often it strikes critically                                                                        | measured |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | measured |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | measured |
> | 1     | 12       | How far it strikes from                                                                                | measured |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 19       | A flat addition to how far it casts                                                                    | measured |
> | 1     | 20       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 21       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 22       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 27       | Life steal                                                                                             | measured |
> | 1     | 28       | Spell vamp                                                                                             | measured |
> | 1     | 29       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11       | Its size                                                                                               | measured |
> | 3     | 12       | How wide a path it needs                                                                               | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14       | Kills taken from no side                                                                               | counted  |
> | 3     | 15 to 16 | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.5.0.68 up to 3.13.0.399 -->

> **In 3.5–3.12**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then its summoner spells                             | counted  |
> | 0     | 4        | Points held for evolving a spell                                                                       | counted  |
> | 0     | 5        | Which spells have evolved, as a set of bits                                                            | counted  |
> | 0     | 6 to 25  | What the spell in one slot costs: slots 0 to 3, then 42 to 57                                          | measured |
> | 1     | 0 to 3   | What the champion is doing, and whether it is proof against spells, all harm and strikes               | counted  |
> | 1     | 4        | Damage it deals by striking                                                                            | measured |
> | 1     | 5        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 6        | How often it turns a blow aside                                                                        | measured |
> | 1     | 7        | How often it strikes critically                                                                        | measured |
> | 1     | 8        | Armour                                                                                                 | measured |
> | 1     | 9        | Spell resistance                                                                                       | measured |
> | 1     | 10 to 11 | How fast health and resource return                                                                    | measured |
> | 1     | 12       | How far it strikes from                                                                                | measured |
> | 1     | 13 to 15 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 16 to 17 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 18       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 19       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 20       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 21       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 22       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 23 to 24 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 25 to 26 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 27       | Life steal                                                                                             | measured |
> | 1     | 28       | Spell vamp                                                                                             | measured |
> | 1     | 29       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |

<!-- holds from 1.0.0.129 up to 1.0.0.138 -->

> **In 1.0.0.129–1.0.0.137**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0        | Damage it deals by striking                                                                            | float |
> | 1     | 1 to 2   | Armour and spell resistance                                                                            | float |
> | 1     | 3        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 4 to 6   | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 7        | How fast health returns                                                                                | float |
> | 1     | 8 to 9   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 10       | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 11 to 13 | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.138 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.143 -->

> **In 1.0.0.138–1.0.0.139, 1.0.0.141–1.0.0.142**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 2        | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 3 to 5   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7 to 8   | Armour and spell resistance                                                                            | float |
> | 1     | 9        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 10 to 12 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 13       | How fast health returns                                                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.143 up to 3.04.0.78 -->

> **In 1.0.0.143–3.03**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 2        | What the turret is doing, as a set of bits                                                             | u32   |
> | 1     | 3 to 5   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 6        | Damage it deals by striking                                                                            | float |
> | 1     | 7 to 8   | Armour and spell resistance                                                                            | float |
> | 1     | 9        | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 10 to 12 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 13       | How fast health returns                                                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
> | 5     | 0 to 1   | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 3.04.0.78 up to 3.11.0.306 -->

> **In 3.04–3.10**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | measured |
> | 1     | 2 to 5   | What the turret is doing, and whether it is proof against spells, all harm and strikes                 | counted  |
> | 1     | 6        | Damage it deals by striking                                                                            | measured |
> | 1     | 7 to 8   | Armour and spell resistance                                                                            | measured |
> | 1     | 9        | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 10 to 12 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 13       | How fast health returns                                                                                | measured |
> | 3     | 0 to 1   | Flat and percent additions to how far it sees                                                          | measured |
> | 3     | 2        | How fast it moves                                                                                      | measured |
> | 3     | 3        | Its size                                                                                               | measured |
> | 5     | 0 to 1   | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 0 to 1   | Resource at its greatest, then as it stands                                                            | measured |
> | 1     | 2        | What the turret is doing, as a set of bits                                                             | counted  |
> | 1     | 3 to 5   | Whether it is proof against spells, all harm and strikes                                               | counted  |
> | 1     | 6        | Damage it deals by striking                                                                            | measured |
> | 1     | 7 to 8   | Armour and spell resistance                                                                            | measured |
> | 1     | 9        | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 10 to 12 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 13       | How fast health returns                                                                                | measured |
> | 3     | 0 to 1   | Health as it stands, then at its greatest                                                              | measured |
> | 3     | 2 to 3   | Flat and percent additions to how far it sees                                                          | measured |
> | 3     | 4        | How fast it moves                                                                                      | measured |
> | 3     | 5        | Its size                                                                                               | measured |
> | 5     | 0 to 1   | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 1.0.0.129 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.143 -->

> **In 1.0.0.129–1.0.0.139, 1.0.0.141–1.0.0.142**
>
> ## A building
>
> | Group | Bits | Value                                      | Type  |
> | ----- | ---- | ------------------------------------------ | ----- |
> | 1     | 0    | Health as it stands                        | float |
> | 1     | 1    | Whether the building is proof against harm | u32   |

<!-- holds from 1.0.0.143 up to 3.04.0.78 -->

> **In 1.0.0.143–3.03**
>
> ## A building
>
> | Group | Bits   | Value                                                       | Type  |
> | ----- | ------ | ----------------------------------------------------------- | ----- |
> | 1     | 0      | Health as it stands                                         | float |
> | 1     | 1      | Whether the building is proof against harm                  | u32   |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | u32   |

<!-- holds from 3.04.0.78 up to 4.4.0.1858 -->

> **In 3.04–4.3**
>
> ## A building
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 1.0.0.129 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.142 -->

> **In 1.0.0.129–1.0.0.139, 1.0.0.141**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 5 to 7   | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 8        | Damage it deals by striking                                                                            | float |
> | 1     | 9 to 10  | Armour and spell resistance                                                                            | float |
> | 1     | 11       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 12 to 14 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 15 to 16 | How fast health and resource return                                                                    | float |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.142 up to 1.0.0.143 -->

> **In 1.0.0.142**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4 to 6   | A server writes zero                                                                                   | float |
> | 1     | 7        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 8 to 10  | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 11       | Damage it deals by striking                                                                            | float |
> | 1     | 12 to 13 | Armour and spell resistance                                                                            | float |
> | 1     | 14       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | How fast health and resource return                                                                    | float |
> | 1     | 20 to 21 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |

<!-- holds from 1.0.0.143 up to 1.0.0.151 -->

> **In 1.0.0.143–1.0.0.150**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health and resource as they stand                                                                      | float |
> | 1     | 2 to 3   | Health and resource at their greatest                                                                  | float |
> | 1     | 4 to 6   | A server writes zero                                                                                   | float |
> | 1     | 7        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 8 to 10  | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 11       | Damage it deals by striking                                                                            | float |
> | 1     | 12 to 13 | Armour and spell resistance                                                                            | float |
> | 1     | 14       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | How fast health and resource return                                                                    | float |
> | 1     | 20 to 21 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
> | 3     | 4 to 5   | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 1.0.0.151 up to 3.04.0.78 -->

> **In 1.0.0.151–3.03**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Type  |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | ----- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | float |
> | 1     | 2 to 4   | How long it lives, as it stands and at its greatest, and the count of that                             | float |
> | 1     | 5 to 6   | Resource at its greatest, then as it stands                                                            | float |
> | 1     | 7        | What the unit is doing, as a set of bits                                                               | u32   |
> | 1     | 8 to 10  | Whether it is proof against spells, all harm and strikes                                               | u32   |
> | 1     | 11       | Damage it deals by striking                                                                            | float |
> | 1     | 12 to 13 | Armour and spell resistance                                                                            | float |
> | 1     | 14       | A multiplier on how fast it strikes                                                                    | float |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | float |
> | 1     | 18 to 19 | How fast health and resource return                                                                    | float |
> | 1     | 20 to 21 | Flat and percent reduction of the spell damage it takes                                                | float |
> | 3     | 0 to 1   | A flat and a percent addition to how far it sees                                                       | float |
> | 3     | 2        | How fast it moves                                                                                      | float |
> | 3     | 3        | Its size                                                                                               | float |
> | 3     | 4 to 5   | Whether anything is allowed to aim at it, and which side is                                            | u32   |

<!-- holds from 3.04.0.78 up to 3.13.0.399 -->

> **In 3.04–3.12**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | measured |
> | 1     | 2 to 4   | How long it lives, as it stands and at its greatest, and the count of that                             | measured |
> | 1     | 5 to 6   | Resource at its greatest, then as it stands                                                            | measured |
> | 1     | 7 to 10  | What the unit is doing, and whether it is proof against spells, all harm and strikes                   | counted  |
> | 1     | 11       | Damage it deals by striking                                                                            | measured |
> | 1     | 12 to 13 | Armour and spell resistance                                                                            | measured |
> | 1     | 14       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 15 to 17 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 18 to 19 | How fast health and resource return                                                                    | measured |
> | 1     | 20 to 21 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 3     | 0 to 1   | Flat and percent additions to how far it sees                                                          | measured |
> | 3     | 2        | How fast it moves                                                                                      | measured |
> | 3     | 3        | Its size                                                                                               | measured |
> | 3     | 4 to 5   | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.13.0.399 up to 4.4.0.1858 -->

> **In 3.13–4.3**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 0     | 2 to 3   | Which slots can be cast from: the champion's own, then the second set                                  | counted  |
> | 0     | 4        | Points held for evolving a spell                                                                       | counted  |
> | 0     | 5        | Which spells have evolved, as a set of bits                                                            | counted  |
> | 0     | 6 to 9   | What the spell in slots 0 to 3 costs                                                                   | measured |
> | 0     | 10 to 25 | What the spell in sixteen further slots costs                                                          | measured |
> | 1     | 0        | What the champion is doing, as a set of bits                                                           | counted  |
> | 1     | 1 to 4   | Four kinds of harm it is proof against                                                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9 to 10  | Armour and spell resistance                                                                            | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Zero but for bit 8, a flat addition to how far the champion sees                                       | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11       | Its size                                                                                               | measured |
> | 3     | 12       | How wide a path it needs                                                                               | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14       | Kills taken from no side                                                                               | counted  |
> | 3     | 15 to 16 | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.13.0.399 up to 4.4.0.1858 -->

> **In 3.13–4.3**
>
> ## A turret
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 0 to 1   | Resource at its greatest, then as it stands                                                            | measured |
> | 1     | 2        | What the turret is doing, as a set of bits                                                             | counted  |
> | 1     | 3 to 6   | Four kinds of harm it is proof against                                                                 | counted  |
> | 1     | 7        | Damage it deals by striking                                                                            | measured |
> | 1     | 8 to 9   | Armour and spell resistance                                                                            | measured |
> | 1     | 10       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 11 to 13 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 14       | How fast health returns                                                                                | measured |
> | 3     | 0 to 1   | Health as it stands, then at its greatest                                                              | measured |
> | 3     | 2 to 3   | Flat and percent additions to how far it sees                                                          | measured |
> | 3     | 4        | How fast it moves                                                                                      | measured |
> | 3     | 5        | Its size                                                                                               | measured |
> | 5     | 0 to 1   | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.13.0.399 up to 4.4.0.1858 -->

> **In 3.13–4.3**
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 0 to 1   | Health as it stands, then at its greatest                                                              | measured |
> | 1     | 2 to 4   | How long it lives, as it stands and at its greatest, and the count of that                             | measured |
> | 1     | 5 to 6   | Resource at its greatest, then as it stands                                                            | measured |
> | 1     | 7        | What the unit is doing, as a set of bits                                                               | counted  |
> | 1     | 8 to 11  | Four kinds of harm it is proof against                                                                 | counted  |
> | 1     | 12       | Damage it deals by striking                                                                            | measured |
> | 1     | 13 to 14 | Armour and spell resistance                                                                            | measured |
> | 1     | 15       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 16 to 18 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 19 to 20 | How fast health and resource return                                                                    | measured |
> | 1     | 21 to 22 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 3     | 0 to 1   | Flat and percent additions to how far it sees                                                          | measured |
> | 3     | 2        | How fast it moves                                                                                      | measured |
> | 3     | 3        | Its size                                                                                               | measured |
> | 3     | 4 to 5   | Whether anything is allowed to aim at it, and which side is                                            | counted  |

<!-- holds from 3.5.0.68 up to 3.10.0.237 -->

> **In 3.5–3.9**
>
> A unit whose character's data has it always update its resource carries its two resource values as group 3 bits 0 and 1 instead: the rest of group 1 moves down two bits and the rest of group 3 up two. The first minion or unit of no side a client creates sets which of the two layouts every one of them takes.

<!-- holds from 3.10.0.237 up to 4.4.0.1858 -->

> **In 3.10–4.3**
>
> A unit whose character's data sets `AlwaysUpdatePAR` in its `Minion` section carries its two resource values as group 3 bits 0 and 1 instead: the rest of group 1 moves down two bits and the rest of group 3 up two. The first minion or unit of no side a client creates sets which of the two layouts every one of them takes.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A later unit of the other sort carries its resource values after the last row of the other group: as group 3 bits 6 and 7 where the first unit carried them in group 1, and as group 1 bits 20 and 21 the other way round.
>
> ## A prop
>
> A server MAY leave a prop's values unreplicated.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Health as it stands, again                                  | measured |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 1     | 0 to 4   | What the champion is doing, and four kinds of harm it is proof against                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9        | Armour                                                                                                 | measured |
> | 1     | 10       | Spell resistance                                                                                       | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |
>
> ### What a client shows from this table
>
> A client shows, for a champion:
>
> - its health and resource bars, as they stand (group 3 bits 0 and 1) out of
>   their greatest (bits 2 and 3);
> - its level (group 3 bit 13), on the portrait and over the health bar;
> - its gold (group 0 bit 0);
> - in the panel under its portrait, ability power (group 1 bit 6), armour (bit
>   9), spell resistance (bit 10), movement speed (group 3 bit 10), and attack
>   speed as the champion's own base attack speed times group 1 bit 19;
> - in its panel of statistics, attack damage as the sum of group 1 bits 5 and 14 times one plus bit 15; bit 21 as cooldown reduction, its size
>   as a percent whatever its sign; bits 28 and 29 as life steal and spell vamp,
>   and bit 30 as tenacity, each a fraction shown as a percent; bits 24 and 26 as flat penetration of armour and of spell resistance; and one less bits 25 and 27 as percent penetration of the same.
>
> The attack damage the panel under the portrait shows is the client's own
> figure for the champion's level, with group 1 bit 14 added to it and drawn as
> a bonus.
>
> Until a champion's first batch arrives, the panel shows figures the client
> holds for that champion. Once one arrives, it shows the values batches carry,
> and armour, spell resistance, ability power and movement speed read 0 where
> no
> batch has carried them.
>
> Each percent penetration field carries the share of armour or spell
> resistance
> left standing, 1 where nothing is cut through.
>
> A spell's cooldown lasts its base length times one plus the modifier at bit
> 21,
> so a reduction is carried as a negative fraction and the panel shows its
> size.
>
> Bit 22 sets the countdown a client shows on the champion's passive. It is a
> moment on the match clock (see [Time](time.md)), in seconds, on the same
> clock
> as the time a `ClockSync` carries, and not the time left: 120 at the opening
> of a match starts the countdown from 2:00. Once that moment has passed, the
> passive shows ready. Bit 23 is how long the whole cooldown lasts, in seconds,
> and a client shades the passive's icon by the time left over that length; the
> countdown itself follows bit 22 alone.
>
> ## A turret
>
> | Group | Bits   | Value                                                                | Shape    |
> | ----- | ------ | -------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1 | Resource at its greatest, then as it stands                          | measured |
> | 1     | 2 to 6 | What the turret is doing, and four kinds of harm it is proof against | counted  |
> | 1     | 7      | Damage it deals by striking                                          | measured |
> | 1     | 8      | Armour                                                               | measured |
> | 3     | 0 to 1 | Health as it stands, then at its greatest                            | measured |
> | 3     | 2 to 3 | Flat and percent additions to how far it sees                        | measured |
> | 3     | 4      | How fast it moves                                                    | measured |
> | 3     | 5      | Its size                                                             | measured |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is          | counted  |
>
> Where a server raises a turret's health at its greatest, it raises health as
> it
> stands to the same value.
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits    | Value                                                                      | Shape    |
> | ----- | ------- | -------------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1  | Health as it stands, then at its greatest                                  | measured |
> | 1     | 2 to 4  | How long it lives, as it stands and at its greatest, and the count of that | measured |
> | 1     | 5 to 6  | Resource at its greatest, then as it stands                                | measured |
> | 1     | 7 to 11 | What the unit is doing, and four kinds of harm it is proof against         | counted  |
> | 1     | 12      | Damage it deals by striking                                                | measured |
> | 3     | 0 to 1  | Flat and percent additions to how far it sees                              | measured |
> | 3     | 2       | How fast it moves                                                          | measured |
> | 3     | 3       | Its size                                                                   | measured |
> | 3     | 4 to 5  | Whether anything is allowed to aim at it, and which side is                | counted  |
>
> ## A building
>
> This table holds for inhibitors, nexuses and the spawn points of minions, named as
> [Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) gives.
> Where
> a server replicates a map's buildings, it sends these two groups and nothing
> else. On map 8 it replicates none.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |
>
> A server first names a building in the `EnterSight` that brings it into a side's sight.
>
> ## A prop
>
> A server MAY leave a prop's values unreplicated.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 1     | 0 to 4   | What the champion is doing, and four kinds of harm it is proof against                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9        | Armour                                                                                                 | measured |
> | 1     | 10       | Spell resistance                                                                                       | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |
>
> ### What a client shows from this table
>
> A client shows, for a champion:
>
> - its health and resource bars, as they stand (group 3 bits 0 and 1) out of
>   their greatest (bits 2 and 3);
> - its level (group 3 bit 13), on the portrait and over the health bar;
> - its gold (group 0 bit 0);
> - in the panel under its portrait, ability power (group 1 bit 6), armour (bit
>   9), spell resistance (bit 10), movement speed (group 3 bit 10), and attack
>   speed as the champion's own base attack speed times group 1 bit 19;
> - in its panel of statistics, attack damage as the sum of group 1 bits 5 and 14 times one plus bit 15; bit 21 as cooldown reduction, its size
>   as a percent whatever its sign; bits 28 and 29 as life steal and spell vamp,
>   and bit 30 as tenacity, each a fraction shown as a percent; and bits 24 and
>   26 as flat penetration of armour and of spell resistance.
>
> The attack damage the panel under the portrait shows is the client's own
> figure for the champion's level, with group 1 bit 14 added to it and drawn as
> a bonus.
>
> Until a champion's first batch arrives, the panel shows figures the client
> holds for that champion. Once one arrives, it shows the values batches carry,
> and armour, spell resistance, ability power and movement speed read 0 where
> no
> batch has carried them.
>
> Each percent penetration field carries the share of armour or spell
> resistance
> left standing, 1 where nothing is cut through.
>
> A spell's cooldown lasts its base length times one plus the modifier at bit
> 21,
> so a reduction is carried as a negative fraction and the panel shows its
> size.
>
> Bit 22 sets the countdown a client shows on the champion's passive. It is a
> moment on the match clock (see [Time](time.md)), in seconds, on the same
> clock
> as the time a `ClockSync` carries, and not the time left: 120 at the opening
> of a match starts the countdown from 2:00. Once that moment has passed, the
> passive shows ready. Bit 23 is how long the whole cooldown lasts, in seconds,
> and a client shades the passive's icon by the time left over that length; the
> countdown itself follows bit 22 alone.
>
> ## A turret
>
> | Group | Bits   | Value                                                                | Shape    |
> | ----- | ------ | -------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1 | Resource at its greatest, then as it stands                          | measured |
> | 1     | 2 to 6 | What the turret is doing, and four kinds of harm it is proof against | counted  |
> | 1     | 7      | Damage it deals by striking                                          | measured |
> | 1     | 8      | Armour                                                               | measured |
> | 3     | 0 to 1 | Health as it stands, then at its greatest                            | measured |
> | 3     | 2 to 3 | Flat and percent additions to how far it sees                        | measured |
> | 3     | 4      | How fast it moves                                                    | measured |
> | 3     | 5      | Its size                                                             | measured |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is          | counted  |
>
> Where a server raises a turret's health at its greatest, it raises health as
> it
> stands to the same value.
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits    | Value                                                                      | Shape    |
> | ----- | ------- | -------------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1  | Health as it stands, then at its greatest                                  | measured |
> | 1     | 2 to 4  | How long it lives, as it stands and at its greatest, and the count of that | measured |
> | 1     | 5 to 6  | Resource at its greatest, then as it stands                                | measured |
> | 1     | 7 to 11 | What the unit is doing, and four kinds of harm it is proof against         | counted  |
> | 1     | 12      | Damage it deals by striking                                                | measured |
> | 3     | 0 to 1  | Flat and percent additions to how far it sees                              | measured |
> | 3     | 2       | How fast it moves                                                          | measured |
> | 3     | 3       | Its size                                                                   | measured |
> | 3     | 4 to 5  | Whether anything is allowed to aim at it, and which side is                | counted  |
>
> ## A building
>
> This table holds for inhibitors, nexuses and the spawn points of minions, named as
> [Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) gives.
> Where
> a server replicates a map's buildings, it sends these two groups and nothing
> else. On map 8 it replicates none.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |
>
> A server first names a building in the `EnterSight` that brings it into a side's sight.
>
> ## A prop
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.4.0.1858 up to 4.17.0.233 -->

> **In 4.4–4.16**
>
> The group 1 of a minion, or of a unit belonging to no side, also carries:
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 13 to 14 | Armour and spell resistance                                                                            | measured |
> | 1     | 15       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 16 to 18 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 19 to 20 | How fast health and resource return                                                                    | measured |
> | 1     | 21 to 22 | Flat and percent reduction of the spell damage it takes                                                | measured |

<!-- holds from 4.4.0.1858 up to 4.17.0.233 -->

> **In 4.4–4.16**
>
> A unit whose character's data sets `AlwaysUpdatePAR` in its `Minion` section carries its two resource values as group 3 bits 0 and 1 instead: the rest of group 1 moves down two bits and the rest of group 3 up two. The first minion or unit of no side a client creates sets which of the two layouts every one of them takes.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A champion's group 0 also carries:
>
> | Group | Bits     | Value                                         | Shape    |
> | ----- | -------- | --------------------------------------------- | -------- |
> | 0     | 3        | A second can-cast word                        | counted  |
> | 0     | 10 to 25 | What the spell in sixteen further slots costs | measured |

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 1     | 0 to 4   | What the champion is doing, and four kinds of harm it is proof against                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9        | Armour                                                                                                 | measured |
> | 1     | 10       | Spell resistance                                                                                       | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |
>
> ### What a client shows from this table
>
> A client shows, for a champion:
>
> - its health and resource bars, as they stand (group 3 bits 0 and 1) out of
>   their greatest (bits 2 and 3);
> - its level (group 3 bit 13), on the portrait and over the health bar;
> - its gold (group 0 bit 0);
> - in the panel under its portrait, ability power (group 1 bit 6), armour (bit
>   9), spell resistance (bit 10), movement speed (group 3 bit 10), and attack
>   speed as the champion's own base attack speed times group 1 bit 19;
> - in its panel of statistics, attack damage as the sum of group 1 bits 5 and 14 times one plus bit 15; bit 21 as cooldown reduction, its size
>   as a percent whatever its sign; bits 28 and 29 as life steal and spell vamp,
>   and bit 30 as tenacity, each a fraction shown as a percent; and bits 24 and
>   26 as flat penetration of armour and of spell resistance.
>
> The attack damage the panel under the portrait shows is the client's own
> figure for the champion's level, with group 1 bit 14 added to it and drawn as
> a bonus.
>
> Until a champion's first batch arrives, the panel shows figures the client
> holds for that champion. Once one arrives, it shows the values batches carry,
> and armour, spell resistance, ability power and movement speed read 0 where no batch has carried them. A client takes the four percent penetration values as zero until a batch sets them, and its panel then shows full penetration. A server sends all four in the first batch, 1 where the champion has none.
>
> Each percent penetration field carries the share of armour or spell
> resistance
> left standing, 1 where nothing is cut through.
>
> A spell's cooldown lasts its base length times one plus the modifier at bit
> 21,
> so a reduction is carried as a negative fraction and the panel shows its
> size.
>
> Bit 22 sets the countdown a client shows on the champion's passive. It is a
> moment on the match clock (see [Time](time.md)), in seconds, on the same
> clock
> as the time a `ClockSync` carries, and not the time left: 120 at the opening
> of a match starts the countdown from 2:00. Once that moment has passed, the
> passive shows ready. Bit 23 is how long the whole cooldown lasts, in seconds,
> and a client shades the passive's icon by the time left over that length; the
> countdown itself follows bit 22 alone.
>
> ## A turret
>
> | Group | Bits   | Value                                                                | Shape    |
> | ----- | ------ | -------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1 | Resource at its greatest, then as it stands                          | measured |
> | 1     | 2 to 6 | What the turret is doing, and four kinds of harm it is proof against | counted  |
> | 1     | 7      | Damage it deals by striking                                          | measured |
> | 1     | 8      | Armour                                                               | measured |
> | 3     | 0 to 1 | Health as it stands, then at its greatest                            | measured |
> | 3     | 2 to 3 | Flat and percent additions to how far it sees                        | measured |
> | 3     | 4      | How fast it moves                                                    | measured |
> | 3     | 5      | Its size                                                             | measured |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is          | counted  |
>
> Where a server raises a turret's health at its greatest, it raises health as
> it
> stands to the same value.
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits    | Value                                                                      | Shape    |
> | ----- | ------- | -------------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1  | Health as it stands, then at its greatest                                  | measured |
> | 1     | 2 to 4  | How long it lives, as it stands and at its greatest, and the count of that | measured |
> | 1     | 5 to 6  | Resource at its greatest, then as it stands                                | measured |
> | 1     | 7 to 11 | What the unit is doing, and four kinds of harm it is proof against         | counted  |
> | 1     | 12      | Damage it deals by striking                                                | measured |
> | 3     | 0 to 1  | Flat and percent additions to how far it sees                              | measured |
> | 3     | 2       | How fast it moves                                                          | measured |
> | 3     | 3       | Its size                                                                   | measured |
> | 3     | 4 to 5  | Whether anything is allowed to aim at it, and which side is                | counted  |
>
> ## A building
>
> This table holds for inhibitors, nexuses and the spawn points of minions, named as
> [Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) gives.
> Where
> a server replicates a map's buildings, it sends these two groups and nothing
> else. On map 8 it replicates none.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |
>
> A server first names a building in the `EnterSight` that brings it into a side's sight.
>
> ## A prop
>
> A server MAY leave a prop's values unreplicated.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 1     | 0 to 4   | What the champion is doing, and four kinds of harm it is proof against                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9        | Armour                                                                                                 | measured |
> | 1     | 10       | Spell resistance                                                                                       | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |
>
> ### What a client shows from this table
>
> A client shows, for a champion:
>
> - its health and resource bars, as they stand (group 3 bits 0 and 1) out of
>   their greatest (bits 2 and 3);
> - its level (group 3 bit 13), on the portrait and over the health bar;
> - its gold (group 0 bit 0);
> - in the panel under its portrait, ability power (group 1 bit 6), armour (bit
>   9), spell resistance (bit 10), movement speed (group 3 bit 10), and attack
>   speed as the champion's own base attack speed times group 1 bit 19;
> - in its panel of statistics, group 1 bit 21 as cooldown reduction, its size
>   as a percent whatever its sign; bits 28 and 29 as life steal and spell vamp,
>   and bit 30 as tenacity, each a fraction shown as a percent; and bits 24 and
>   26 as flat penetration of armour and of spell resistance.
>
> The attack damage the panel under the portrait shows is the client's own
> figure for the champion's level, with group 1 bit 14 added to it and drawn as
> a bonus.
>
> Until a champion's first batch arrives, the panel shows figures the client
> holds for that champion. Once one arrives, it shows the values batches carry,
> and armour, spell resistance, ability power and movement speed read 0 where
> no
> batch has carried them.
>
> Each percent penetration field carries the share of armour or spell
> resistance
> left standing, 1 where nothing is cut through.
>
> A spell's cooldown lasts its base length times one plus the modifier at bit
> 21,
> so a reduction is carried as a negative fraction and the panel shows its
> size.
>
> Bit 22 sets the countdown a client shows on the champion's passive. It is a
> moment on the match clock (see [Time](time.md)), in seconds, on the same
> clock
> as the time a `ClockSync` carries, and not the time left: 120 at the opening
> of a match starts the countdown from 2:00. Once that moment has passed, the
> passive shows ready. Bit 23 is how long the whole cooldown lasts, in seconds,
> and a client shades the passive's icon by the time left over that length; the
> countdown itself follows bit 22 alone.
>
> ## A turret
>
> | Group | Bits   | Value                                                                | Shape    |
> | ----- | ------ | -------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1 | Resource at its greatest, then as it stands                          | measured |
> | 1     | 2 to 6 | What the turret is doing, and four kinds of harm it is proof against | counted  |
> | 1     | 7      | Damage it deals by striking                                          | measured |
> | 1     | 8      | Armour                                                               | measured |
> | 3     | 0 to 1 | Health as it stands, then at its greatest                            | measured |
> | 3     | 2 to 3 | Flat and percent additions to how far it sees                        | measured |
> | 3     | 4      | How fast it moves                                                    | measured |
> | 3     | 5      | Its size                                                             | measured |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is          | counted  |
>
> Where a server raises a turret's health at its greatest, it raises health as
> it
> stands to the same value.
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits    | Value                                                                      | Shape    |
> | ----- | ------- | -------------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1  | Health as it stands, then at its greatest                                  | measured |
> | 1     | 2 to 4  | How long it lives, as it stands and at its greatest, and the count of that | measured |
> | 1     | 5 to 6  | Resource at its greatest, then as it stands                                | measured |
> | 1     | 7 to 11 | What the unit is doing, and four kinds of harm it is proof against         | counted  |
> | 1     | 12      | Damage it deals by striking                                                | measured |
> | 3     | 0 to 1  | Flat and percent additions to how far it sees                              | measured |
> | 3     | 2       | How fast it moves                                                          | measured |
> | 3     | 3       | Its size                                                                   | measured |
> | 3     | 4 to 5  | Whether anything is allowed to aim at it, and which side is                | counted  |
>
> ## A building
>
> This table holds for inhibitors, nexuses and the spawn points of minions, named as
> [Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) gives.
> Where
> a server replicates a map's buildings, it sends these two groups and nothing
> else. On map 8 it replicates none.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |
>
> A server first names a building in the `EnterSight` that brings it into a side's sight.
>
> ## A prop
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> ## A champion
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 0     | 0        | Gold in hand                                                                                           | measured |
> | 0     | 1        | Gold earned in all                                                                                     | measured |
> | 1     | 0 to 4   | What the champion is doing, and four kinds of harm it is proof against                                 | counted  |
> | 1     | 5        | Damage it deals by striking                                                                            | measured |
> | 1     | 6        | Damage its spells deal before modifiers                                                                | measured |
> | 1     | 7        | How often it turns a blow aside                                                                        | measured |
> | 1     | 8        | How often it strikes critically                                                                        | measured |
> | 1     | 9        | Armour                                                                                                 | measured |
> | 1     | 10       | Spell resistance                                                                                       | measured |
> | 1     | 11 to 12 | How fast health and resource return                                                                    | measured |
> | 1     | 13       | How far it strikes from                                                                                | measured |
> | 1     | 14 to 16 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 17 to 18 | Flat and percent reduction of the spell damage it takes                                                | measured |
> | 1     | 19       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 20       | A flat addition to how far from the champion an aimed spell's point is allowed to land                 | measured |
> | 1     | 21       | A modifier on its cooldowns                                                                            | measured |
> | 1     | 22       | When its passive's cooldown ends, as a moment on the match clock                                       | measured |
> | 1     | 23       | How long its passive's cooldown lasts in all                                                           | measured |
> | 1     | 24 to 25 | How much armour it cuts through, flat then as the share left standing                                  | measured |
> | 1     | 26 to 27 | How much spell resistance it cuts through, flat then as the share left standing                        | measured |
> | 1     | 28       | Life steal                                                                                             | measured |
> | 1     | 29       | Spell vamp                                                                                             | measured |
> | 1     | 30       | Crowd-control reduction                                                                                | measured |
> | 3     | 0 to 1   | Health and resource as they stand                                                                      | measured |
> | 3     | 2 to 3   | Health and resource at their greatest                                                                  | measured |
> | 3     | 4        | Experience                                                                                             | measured |
> | 3     | 5 to 9   | Lifetime, its greatest and its count, then flat and percent additions to how far the champion sees     | measured |
> | 3     | 10       | How fast it moves                                                                                      | measured |
> | 3     | 11 to 12 | Its size, and how wide a path it needs                                                                 | measured |
> | 3     | 13       | Level                                                                                                  | counted  |
> | 3     | 14 to 16 | Kills taken from no side, whether anything is allowed to aim at it, and which side is                  | counted  |
>
> ### What a client shows from this table
>
> A client shows, for a champion:
>
> - its health and resource bars, as they stand (group 3 bits 0 and 1) out of
>   their greatest (bits 2 and 3);
> - its level (group 3 bit 13), on the portrait and over the health bar;
> - its gold (group 0 bit 0);
> - in the panel under its portrait, ability power (group 1 bit 6), armour (bit
>   9), spell resistance (bit 10), movement speed (group 3 bit 10), and attack
>   speed as the champion's own base attack speed times group 1 bit 19;
> - in its panel of statistics, group 1 bit 21 as cooldown reduction, its size
>   as a percent whatever its sign; bits 28 and 29 as life steal and spell vamp,
>   and bit 30 as tenacity, each a fraction shown as a percent; and bits 24 and
>   26 as flat penetration of armour and of spell resistance.
>
> The attack damage the panel under the portrait shows is the client's own
> figure for the champion's level, with group 1 bit 14 added to it and drawn as
> a bonus.
>
> Until a champion's first batch arrives, the panel shows figures the client
> holds for that champion. Once one arrives, it shows the values batches carry,
> and armour, spell resistance, ability power and movement speed read 0 where
> no
> batch has carried them.
>
> Each percent penetration field carries the share of armour or spell
> resistance
> left standing, 1 where nothing is cut through.
>
> A spell's cooldown lasts its base length times one plus the modifier at bit
> 21,
> so a reduction is carried as a negative fraction and the panel shows its
> size.
>
> Bit 22 sets the countdown a client shows on the champion's passive. It is a
> moment on the match clock (see [Time](time.md)), in seconds, on the same
> clock
> as the time a `ClockSync` carries, and not the time left: 120 at the opening
> of a match starts the countdown from 2:00. Once that moment has passed, the
> passive shows ready. Bit 23 is how long the whole cooldown lasts, in seconds,
> and a client shades the passive's icon by the time left over that length; the
> countdown itself follows bit 22 alone.
>
> ## A turret
>
> | Group | Bits   | Value                                                                | Shape    |
> | ----- | ------ | -------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1 | Resource at its greatest, then as it stands                          | measured |
> | 1     | 2 to 6 | What the turret is doing, and four kinds of harm it is proof against | counted  |
> | 1     | 7      | Damage it deals by striking                                          | measured |
> | 1     | 8      | Armour                                                               | measured |
> | 3     | 0 to 1 | Health as it stands, then at its greatest                            | measured |
> | 3     | 2 to 3 | Flat and percent additions to how far it sees                        | measured |
> | 3     | 4      | How fast it moves                                                    | measured |
> | 3     | 5      | Its size                                                             | measured |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is          | counted  |
>
> Where a server raises a turret's health at its greatest, it raises health as
> it
> stands to the same value.
>
> ## A minion, and a unit belonging to no side
>
> | Group | Bits    | Value                                                                      | Shape    |
> | ----- | ------- | -------------------------------------------------------------------------- | -------- |
> | 1     | 0 to 1  | Health as it stands, then at its greatest                                  | measured |
> | 1     | 2 to 4  | How long it lives, as it stands and at its greatest, and the count of that | measured |
> | 1     | 5 to 6  | Resource at its greatest, then as it stands                                | measured |
> | 1     | 7 to 11 | What the unit is doing, and four kinds of harm it is proof against         | counted  |
> | 1     | 12      | Damage it deals by striking                                                | measured |
> | 3     | 0 to 1  | Flat and percent additions to how far it sees                              | measured |
> | 3     | 2       | How fast it moves                                                          | measured |
> | 3     | 3       | Its size                                                                   | measured |
> | 3     | 4 to 5  | Whether anything is allowed to aim at it, and which side is                | counted  |
>
> ## A building
>
> This table holds for inhibitors, nexuses and the spawn points of minions, named as
> [Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) gives.
> Where
> a server replicates a map's buildings, it sends these two groups and nothing
> else. On map 8 it replicates none.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 0      | Health as it stands                                         | measured |
> | 1     | 1      | Whether the building is proof against harm                  | counted  |
> | 5     | 0 to 1 | Whether anything is allowed to aim at it, and which side is | counted  |
>
> A server first names a building in the `EnterSight` that brings it into a side's sight.
>
> ## A prop
>
> A server MAY leave a prop's values unreplicated.
>
> | Group | Bits   | Value                                                       | Shape    |
> | ----- | ------ | ----------------------------------------------------------- | -------- |
> | 1     | 2      | Whether the prop is proof against harm                      | counted  |
> | 3     | 0 to 1 | Flat and percent additions to how far it sees               | measured |
> | 3     | 2      | How fast it moves                                           | measured |
> | 3     | 3      | Its size                                                    | measured |
> | 3     | 4 to 5 | Whether anything is allowed to aim at it, and which side is | counted  |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A champion's group 0 also carries:
>
> | Group | Bits     | Value                                                    | Shape    |
> | ----- | -------- | -------------------------------------------------------- | -------- |
> | 0     | 2        | The champion's own slots that can be cast from, one word | counted  |
> | 0     | 3        | The summoner spells that can be cast, one word           | counted  |
> | 0     | 4        | Points held for evolving a spell                         | counted  |
> | 0     | 5        | Which spells have evolved                                | counted  |
> | 0     | 6 to 9   | What the spells in slots 0 to 3 cost                     | measured |
> | 0     | 10 to 25 | What the spells in slots 43 to 58 cost                   | measured |
>
> Group 0 carries nothing at bits 26 and 27, and group 2 nothing at all.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A champion's group 0 also carries:
>
> | Group | Bits   | Value                                                    | Shape    |
> | ----- | ------ | -------------------------------------------------------- | -------- |
> | 0     | 2      | The champion's own slots that can be cast from, one word | counted  |
> | 0     | 4      | Points held for evolving a spell                         | counted  |
> | 0     | 5      | Which spells have evolved                                | counted  |
> | 0     | 6 to 9 | What the spells in slots 0 to 3 cost                     | measured |
>
> Group 0 carries nothing at bits 26 and 27.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A champion's group 2 carries:
>
> | Group | Bits   | Value                                                                                 | Shape    |
> | ----- | ------ | ------------------------------------------------------------------------------------- | -------- |
> | 2     | 0 to 1 | How much more armour and spell resistance it cuts through, as the share left standing | measured |

<!-- holds from 4.4.0.1858 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.4–4.16, 4.18–4.19**
>
> A turret's group 1 also carries:
>
> | Group | Bits     | Value                                                    | Shape    |
> | ----- | -------- | -------------------------------------------------------- | -------- |
> | 1     | 9        | Spell resistance                                         | measured |
> | 1     | 10       | A multiplier on how fast it strikes                      | measured |
> | 1     | 11 to 12 | Flat and percent modifiers on the damage it strikes with | measured |
> | 1     | 13       | The flat modifier on its spells' damage                  | measured |
> | 1     | 14       | How fast health returns                                  | measured |

<!-- holds from 4.9.0.239 up to 4.21.0.0 -->

> **In 4.9–4.20**
>
> A champion's group 2 also carries two measured values, at bits 0 and 1. A server writes 1 in both.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A champion's group 0 also carries:
>
> | Group | Bits     | Value                                                           | Shape    |
> | ----- | -------- | --------------------------------------------------------------- | -------- |
> | 0     | 2        | The champion's own slots that can be cast from, one word        | counted  |
> | 0     | 3        | A second can-cast word, for the champion's second set of spells | counted  |
> | 0     | 4        | Points held for evolving a spell                                | counted  |
> | 0     | 5        | Which spells have evolved                                       | counted  |
> | 0     | 6 to 9   | What the spells in slots 0 to 3 cost                            | measured |
> | 0     | 10 to 25 | What the spells in slots 44 to 59 cost                          | measured |
>
> Group 0 carries nothing at bits 26 and 27.
>
> A turret's group 1 also carries:
>
> | Group | Bits     | Value                                                    | Shape    |
> | ----- | -------- | -------------------------------------------------------- | -------- |
> | 1     | 9        | Spell resistance                                         | measured |
> | 1     | 10       | A multiplier on how fast it strikes                      | measured |
> | 1     | 11 to 12 | Flat and percent modifiers on the damage it strikes with | measured |
> | 1     | 13       | The flat modifier on its spells' damage                  | measured |
> | 1     | 14       | How fast health returns                                  | measured |
>
> The group 1 of a minion, or of a unit belonging to no side, also carries:
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 13 to 14 | Armour and spell resistance                                                                            | measured |
> | 1     | 15       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 16 to 18 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 19 to 20 | How fast health and resource return                                                                    | measured |
> | 1     | 21 to 22 | Flat and percent reduction of the spell damage it takes                                                | measured |
>
> Its bits 23 to 31 name nothing. A unit whose character's data sets `AlwaysUpdatePAR` in its `Minion` section carries its two resource values as group 3 bits 0 and 1 instead: the rest of group 1 moves down two bits and the rest of group 3 up two. The first minion or unit of no side a client creates sets which of the two layouts every one of them takes. A later unit of the other sort carries its resource values after the last row of the other group: as group 3 bits 6 and 7 where the first unit carried them in group 1.
>
> A prop's group 1 also carries:
>
> | Group | Bits | Value                      | Shape    |
> | ----- | ---- | -------------------------- | -------- |
> | 1     | 0    | Health as it stands        | measured |
> | 1     | 1    | Health as it stands, again | measured |

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> The group 1 of a minion, or of a unit belonging to no side, also carries:
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 13 to 14 | Armour and spell resistance                                                                            | measured |
> | 1     | 15       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 16 to 18 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 19 to 20 | How fast health and resource return                                                                    | measured |
> | 1     | 21 to 22 | Flat and percent reduction of the spell damage it takes                                                | measured |
>
> Its bits 23 to 31 name nothing.
>
> A prop's group 1 also carries:
>
> | Group | Bits | Value                      | Shape    |
> | ----- | ---- | -------------------------- | -------- |
> | 1     | 0    | Health as it stands        | measured |
> | 1     | 1    | Health as it stands, again | measured |

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A champion's group 0 also carries:
>
> | Group | Bits    | Value                                                                           | Shape    |
> | ----- | ------- | ------------------------------------------------------------------------------- | -------- |
> | 0     | 2 to 3  | Which of the champion's slots can be cast from, as a set of bits over two words | counted  |
> | 0     | 4 to 5  | Which summoner slots can be cast from, as a set of bits over two words          | counted  |
> | 0     | 6       | Points held for evolving a spell                                                | counted  |
> | 0     | 7       | Which spells have evolved, as a set of bits                                     | counted  |
> | 0     | 8 to 27 | What the spell in one slot costs                                                | measured |
>
> Bit n of the word at bit 2 stands for slot n, and bit n of the word at bit 3 for slot 32 + n: set where the champion can cast from the slot. A server sets slots 0 to 3 as the champion learns the spell in each, and slots 6 to 13 while the item of each can be used. It leaves slots 4, 5 and 14 clear and sets every slot from 15 to 60. Slot 61 it sets or leaves clear, and it leaves 62 and 63 clear. A client casts no item or summoner spell whose bit is clear. Bit 4 holds the summoner spells, as a mask in which a server sets bits 4 and 5, one for each. Bit 5 of the group carries zero. [Sides and slots](values.md) numbers the slots.
>
> Bits 8 to 11 carry what the spells in slots 0 to 3 cost. A server sets bits 8 to 27 together and writes zero in bits 12 to 27.
>
> Bit 6 is a count, and bit n of the value at bit 7 stands for the spell in slot n. A server answers an `UpgradeSpell` that has `evolve` set by lowering the count and setting that slot's bit, for only these two values tell a client that a spell evolved. It leaves both values out for a champion that evolves no spell.
>
> A champion's group 2 also carries:
>
> | Group | Bits | Value                                  | Shape    |
> | ----- | ---- | -------------------------------------- | -------- |
> | 2     | 2    | How fast health returns, at its base   | measured |
> | 2     | 3    | How fast resource returns, at its base | measured |
>
> A turret's group 1 also carries:
>
> | Group | Bits     | Value                                                    | Shape    |
> | ----- | -------- | -------------------------------------------------------- | -------- |
> | 1     | 9        | Spell resistance                                         | measured |
> | 1     | 10       | A multiplier on how fast it strikes                      | measured |
> | 1     | 11 to 12 | Flat and percent modifiers on the damage it strikes with | measured |
> | 1     | 13       | The flat modifier on its spells' damage                  | measured |
> | 1     | 14       | How fast health returns                                  | measured |
>
> The group 1 of a minion, or of a unit belonging to no side, also carries:
>
> | Group | Bits     | Value                                                                                                  | Shape    |
> | ----- | -------- | ------------------------------------------------------------------------------------------------------ | -------- |
> | 1     | 13 to 14 | Armour and spell resistance                                                                            | measured |
> | 1     | 15       | A multiplier on how fast it strikes                                                                    | measured |
> | 1     | 16 to 18 | Flat and percent modifiers on the damage it strikes with, then the flat modifier on its spells' damage | measured |
> | 1     | 19 to 20 | How fast health and resource return                                                                    | measured |
> | 1     | 21 to 22 | Flat and percent reduction of the spell damage it takes                                                | measured |
>
> Its bits 23 to 31 name nothing.
>
> A prop's group 1 also carries:
>
> | Group | Bits | Value                      | Shape    |
> | ----- | ---- | -------------------------- | -------- |
> | 1     | 0    | Health as it stands        | measured |
> | 1     | 1    | Health as it stands, again | measured |
>
> Where both are set, the prop's health takes bit 1's value.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> ## Values stated by messages of their own

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> ## What a unit is doing

<!-- holds from 1.0.0.126 up to 1.0.0.129, from 1.0.0.132 up to 3.04.0.78 -->

> **In 1.0.0.126–1.0.0.128, 1.0.0.132–3.03**
>
> The set of bits saying what a champion is doing is the first value of group 1. A champion free to move, strike and cast has 0x7.

<!-- holds from 1.0.0.129 up to 1.0.0.132 -->

> **In 1.0.0.129–1.0.0.131**
>
> The set of bits saying what a champion is doing is the first value of group 1. A champion free to move, strike and cast has 0xF.

<!-- holds from 3.04.0.78 up to 4.15.0.238 -->

> **In 3.04–4.14**
>
> The set of bits saying what a champion is doing is the first value of group 1. A champion free to move, strike and cast has 0x400007.

<!-- holds from 4.15.0.238 up to 4.21.0.0 -->

> **In 4.15–4.20**
>
> The set of bits saying what a champion is doing is the first value of group 1. A champion free to move, strike and cast has 0x800007.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.10, 4.4**
>
> | Bit | Set where the unit                               |
> | --- | ------------------------------------------------ |
> | 0   | can strike                                       |
> | 1   | can cast                                         |
> | 2   | can move                                         |
> | 3   | is held in place, whatever bit 2 says            |
> | 4   | is hidden from the other side                    |
> | 6   | is taunted                                       |
> | 7   | is afraid                                        |
> | 8   | is running away                                  |
> | 9   | is kept from casting, whatever bit 1 says        |
> | 10  | is asleep                                        |
> | 11  | sees only what is near it                        |
> | 12  | passes through other units                       |
> | 14  | is charmed                                       |
> | 15  | is not drawn                                     |
> | 16  | has its particles drawn even where bit 15 is set |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Bit 22 is set where the unit can be picked with the cursor.

<!-- holds from 3.10.0.237 up to 4.20.0.315 -->

> **In 3.10–4.19**
>
> A unit is proof against harm by the values after that set, each 1 where it is: first magic damage, then all damage, then physical damage.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The fourth of those values is life steal.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A unit is proof against harm by the four values after that set, each 1 where it is: magic damage, all damage, physical damage and life steal, in that order.
>
> Health and resource return by the second, not by the five seconds a client shows them for.

<!-- holds from 3.5.0.68 up to 4.5.0.260 -->

> **In 3.5–4.4**
>
> Bit n of the champion's own slots that can be cast from stands for slot n. A server sets slots 0 to 3 as the champion learns the spell in each, and slots 4 to 10 while the item of each can be used. Of the summoner spells, bit 0 stands for the first and bit 1 for the second.

<!-- holds from 3.5.0.68 up to 3.14.0.700 -->

> **In 3.5–3.13**
>
> Slot 10 is that of the item recalling uses.

<!-- holds from 3.14.0.700 up to 4.5.0.260 -->

> **In 3.14–4.4**
>
> Slot 10 is the trinket's and slot 11 that of the item recalling uses, whose bit a server sets too while that item can be used.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.10, 4.4**
>
> A client casts no spell, item or summoner spell whose bit is clear.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A unit whose character's data sets `AlwaysUpdatePAR` in its `Minion` section carries its two resource values as group 3 bits 0 and 1 instead: the rest of group 1 moves down two bits and the rest of group 3 up two.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A champion, a minion and a turret all start at 0x800007, as does a champion brought back.
>
> | Bit | Set where the unit                               |
> | --- | ------------------------------------------------ |
> | 0   | can strike                                       |
> | 1   | can cast                                         |
> | 2   | can move                                         |
> | 3   | is held in place, whatever bit 2 says            |
> | 4   | is hidden from the other side                    |
> | 6   | is taunted                                       |
> | 7   | is afraid                                        |
> | 8   | is running away                                  |
> | 9   | is kept from casting, whatever bit 1 says        |
> | 10  | is asleep                                        |
> | 11  | sees only what is near it                        |
> | 12  | passes through other units                       |
> | 15  | is charmed                                       |
> | 16  | is not drawn                                     |
> | 17  | has its particles drawn even where bit 16 is set |
> | 22  | is slowed                                        |
> | 23  | can be picked with the cursor                    |

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A champion, a minion and a turret all start at 0x7, as does a champion brought back.
>
> | Bit | Set where the unit                               |
> | --- | ------------------------------------------------ |
> | 0   | can strike                                       |
> | 1   | can cast                                         |
> | 2   | can move                                         |
> | 3   | is hidden from the other side                    |
> | 5   | is taunted                                       |
> | 6   | is afraid                                        |
> | 7   | is kept from casting, whatever bit 1 says        |
> | 8   | is asleep                                        |
> | 9   | sees only what is near it                        |
> | 10  | passes through other units                       |
> | 12  | is charmed                                       |
> | 13  | is not drawn                                     |
> | 14  | has its particles drawn even where bit 13 is set |

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 4.21.0.0 -->

> **In 1.0.0.126, 4.17–4.20**
>
> A client sends its player's orders whatever the bits say, so a server MUST judge for itself whether the unit can carry one out.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.126, 4.17**
>
> The value for which of its slots a champion can cast from starts with slots 0 to 3 clear, and a client casts from none that is clear. A server MUST state it before a champion can cast.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> The value for which sides can aim at a unit is one of these:
>
> | Value     | Who can aim at the unit       |
> | --------- | ----------------------------- |
> | 0x2000000 | Both sides                    |
> | 0x0800000 | Every side but the unit's own |
> | 0x1000000 | The unit's own side alone     |
> | 0x1800000 | Nobody                        |

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 4.21.0.0 -->

> **In 1.0.0.126, 4.17–4.20**
>
> A champion, a minion and a turret start as units both sides can aim at. A client takes any other value as 0x2000000.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A nexus and an inhibitor start as buildings nobody can aim at, and stay so until a batch states otherwise.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## Values stated outside a batch
>
> Besides its batches, a server states some values with messages of their own.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `GoldGained` grants no gold, and `ExperienceGained` shows the experience
> gained over the unit and grants none: a champion's gold in hand and its
> experience follow bits 0 and 1 of `ValueGroup1` alone.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> `ExperienceGained` shows the experience gained over the unit and grants none:
> a champion's experience follows its batches alone.

<!-- holds from 0.9.25.24 up to 1.0.0.75, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.126 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.74, 1.0.0.96, 1.0.0.126**
>
> `GoldGained` grants no gold: a champion's gold in hand follows group 0 bit 1 of its batches alone.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A `GoldGained` naming the client's own champion, with an amount above 0.5 and
> a source the client holds, grants no gold: that champion's gold in hand follows group 0 bit 1 of its batches. Any other `GoldGained` naming a unit the client holds adds its amount to that unit's gold.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140, 3.10**
>
> A server grants experience with `ExperienceGained`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `GoldGained` grants no gold: a champion's gold in hand follows group 0 bit 0 of its batches alone.

<!-- holds from 3.03.0.198 up to 3.04.0.78, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.03, 4.4**
>
> `GoldGained` grants no gold.

<!-- holds from 3.10.0.237 up to 3.11.0.306,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 3.10, 4.17**
>
> `GoldGained` grants no gold: a champion's gold in hand follows its batches.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server MUST name a champion in `ExperienceGained`: a client fails on one naming a unit it holds that is not a champion, and ignores one naming a unit it does not hold.

<!-- holds from 3.13.0.399 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 3.13, 4.17**
>
> `ExperienceGained` grants nothing: it shows the amount as experience over the
> champion, whose experience follows group 3 bit 4 of its batches alone. A
> client fails on an `ExperienceGained` naming a unit it holds that is not a
> champion, and a server MUST NOT send one.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `ExperienceGained` grants nothing: it shows the amount as experience over the champion it names, and a client ignores one naming a unit it does not hold. A client fails on an `ExperienceGained` naming anything else it holds, and a server MUST NOT send one.

<!-- holds from 0.8.13.26 up to 4.21.0.0 -->

> **In 0.8.13.26–4.20**
>
> A server can send the gold a unit earns to another with `GoldRedirect`.
>
> A level gained is `LevelUp`.

<!-- holds from 1.0.0.61 up to 4.21.0.0 -->

> **In 1.0.0.61–4.20**
>
> A server sets a champion's tallies with `ChampionStats`.

<!-- holds from 1.0.0.103 up to 1.0.0.111 -->

> **In 1.0.0.103–1.0.0.110**
>
> A server can also change how a unit's health bar is shown (`HealthBar`).

<!-- holds from 1.0.0.111 up to 1.0.0.124 -->

> **In 1.0.0.111–1.0.0.123**
>
> A server can also add to a unit's shield (`ShieldAdded`) and change how its health bar is shown (`HealthBar`).

<!-- holds from 1.0.0.124 up to 3.01.0.1 -->

> **In 1.0.0.124–1.0.0.154**
>
> A server can also add to a unit's shield (`ShieldAdded`), change how its health bar is shown (`HealthBar`) and count scores and deeds (`ScoreAdded`, `StatisticIncremented`).

<!-- holds from 3.01.0.1 up to 3.10.0.237 -->

> **In 3.01–3.9**
>
> A server can also add to a unit's shield (`ShieldAdded`), change how its health bar or resource bar is shown (`HealthBar`, `ResourceDisplay`) and count scores and deeds (`ScoreAdded`, `StatisticIncremented`).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server can also add to a unit's shield (`ShieldAdded`), change how its health bar or resource bar is shown (`HealthBar`, `ResourceDisplay`), set the highest level a champion reaches (`LevelCap`) and count scores and deeds (`ScoreAdded`, `StatisticIncremented`).

<!-- holds from 3.11.0.306 up to 4.3.0.495 -->

> **In 3.11–4.2**
>
> A server can also add to a unit's shield (`ShieldAdded`), change how its health bar or resource bar is shown (`HealthBar`, `ResourceDisplay`), change the sort of resource it has (`ResourceKindChanged`), set the highest level a champion reaches (`LevelCap`) and count scores and deeds (`ScoreAdded`, `StatisticIncremented`).

<!-- holds from 4.3.0.495 up to 4.21.0.0 -->

> **In 4.3–4.20**
>
> A server can also add to a unit's shield (`ShieldAdded`), change how its health bar or resource bar is shown (`HealthBar`, `ResourceDisplay`), change the sort of resource it has (`ResourceKindChanged`), set the highest level a champion reaches (`LevelCap`), and count minions killed, scores and deeds (`MinionKillCount`, `ScoreAdded`, `StatisticIncremented`).

<!-- messages -->

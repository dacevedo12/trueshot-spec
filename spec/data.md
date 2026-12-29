# The client's data

What a server needs that no message carries, and takes from the files a client
installs. A server SHOULD take its figures from these files: a client draws a
match from them, and figures from elsewhere disagree with what it shows.

## What a server reads

<!-- holds from 0.8.13.26 up to 1.0.0.83 -->

> **In 0.8.13.26–1.0.0.82**
>
> - **The buildings of a map**: the names a client knows its turrets, inhibitors and nexuses by, from which [Objects and identifiers](objects.md) works out the identifier of each.
> - **The spawn points**: where each side's champions begin.
> - **The ground**: the grid a map's units walk on, which a server needs to find paths.
> - **The figures**: each champion's base statistics, each item's price and what it is built from, and each spell's cooldowns, costs and ranges, which a server states through [replication](replication.md) and `SpellCast`.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> - **The buildings of a map**: the names a client knows its turrets, inhibitors and nexuses by, from which [Objects and identifiers](objects.md) works out the identifier of each.
> - **The spawn points**: where each side's champions begin.
> - **The ground**: the grid a map's units walk on, which a server needs to find paths, and from which a compact path takes its origin.
> - **The figures**: each champion's base statistics, each item's price and what it is built from, and each spell's cooldowns, costs and ranges, which a server states through [replication](replication.md) and `SpellCast`.

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> - **The buildings of a map**: the names a client knows its turrets, inhibitors and nexuses by, from which [Objects and identifiers](objects.md) works out the identifier of each.
> - **The spawn points**: where each side's champions begin.
> - **The ground**: the grid a map's units walk on, which a server needs to find paths, and from which a compact path takes its origin (see [Movement](movement.md)).
> - **The figures**: each champion's base statistics, each item's price and what it is built from, and each spell's cooldowns, costs and ranges, which a server states through [replication](replication.md) and `SpellCast`.

A client installs its files under one root, with the paths below; an install
that packs them into archives keeps the same paths inside.

**Buildings.** `room.dsc` in a map's scene folder, `LEVELS/Map1/Scene/` for map
1, lists the map's scene objects, one line each: a file name and a quality
number. Each object's own file sits beside it and gives its name.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client creates no object from a name holding `_Destroyed`.

On map 1 the names run `Turret_T<side>_<lane>_<number>` for a lane turret,
`Barracks_T<side>_<lane>1` for an inhibitor and `HQ_T<side>` for a nexus, side 1
for Order and 2 for Chaos and lanes `L`, `C` and `R`, with a shrine turret for
each side; the numbers differ between the sides.
[Objects and identifiers](objects.md#what-each-map-holds) lists the names of
every map.

<!-- holds from 0.9.25.24 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.9.25.24–1.0.0.86, 1.0.0.96, 1.0.0.126, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client creates no object from a name holding `_FB`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> What an object is follows from its path as `room.dsc` lists it, not from the
> name its file gives: a client looks for certain words anywhere in the path,
> case included, and the first to match wins. A minion spawner's
> `Spawn_Barracks` is tested before `Barracks`, which makes an inhibitor, and
> `HQ_` makes a nexus and `Turret` a turret. A path holding `AIPath`,
> `_Destroyed` or `_FB` makes no object.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> What an object is follows from its path as `room.dsc` lists it, not from the
> name its file gives: a client looks for certain words anywhere in the path,
> case included, and the first to match wins. A minion spawner's
> `Spawn_Barracks` is tested before `Barracks`, which makes an inhibitor, and
> `HQ_` makes a nexus and `Turret` a turret. A path holding `_Destroyed` or
> `_FB` makes no object.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Each object's file is `.sco` as text or `.SCB` as binary.

<!-- holds from 0.8.13.26 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.151, from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.8.13.26–1.0.0.96, 1.0.0.126, 1.0.0.140–1.0.0.150, 3.10**
>
> What an object is follows from its name: a client looks for certain words
> anywhere in the name, not only at its start, and the first to match wins. A
> minion spawner's `Spawn_Barracks` is tested before `Barracks`, which makes an
> inhibitor, and `HQ_` makes a nexus and `Turret` a turret.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.8.13.26–0.9.22.13, 1.0.0.140**
>
> Where `room.dsc` lists an object as a `.sco` and a binary `.SCB` of the same name exists, a client reads that instead, which holds its name within it; only a `.sco` gives its name on its `Name=` line.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A name holding `_FB` still makes an object, though not one of the kind its other words name.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> What an object is follows from its path as `room.dsc` lists it, not from the
> name its file gives: a client looks for certain words anywhere in the path,
> case included, and the first to match wins. A minion spawner's
> `Spawn_Barracks` is tested before `Barracks`, which makes an inhibitor, and
> `HQ_` makes a nexus and `Turret` a turret. A path holding `AIPath` makes no
> object.

<!-- holds from 0.9.25.24 up to 1.0.0.97, from 1.0.0.150 up to 3.7.0.328 -->

> **In 0.9.25.24–1.0.0.96, 1.0.0.150–3.6**
>
> `room.dsc` lists each object as a `.sco`.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> The marker of the level's size, `__LevelSize_`, is a text `.sco` giving its name on a `Name=` line; every other object's file is a binary `.SCB`, holding its name within it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks for the binary `.SCB` form of each `.sco` that `room.dsc` lists,
> and an `.SCB` holds its name within it rather than on a `Name=` line.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328 -->

> **In 1.0.0.150, 3.03, 3.6**
>
> Where a binary `.SCB` of the same name exists, a client reads that instead, which holds its name within it; only a `.sco` gives its name on its `Name=` line.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client creates no object the map's object list below already holds.

<!-- holds from 3.13.0.399 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 3.13, 4.17, 4.20**
>
> Each object's file is `.sco` as text, giving its name on its `Name=` line, or
> `.SCB` as binary, holding its name in its header. Where both exist, a client
> reads the `.SCB`, and the `.sco` only where there is no `.SCB`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A word anywhere in the path of an object's file, case included, says what the object is, the first of these to match winning: `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`, `Shop`, `Lake`, `__NAV_`, `Info`, `LevelProp_brush` and `LevelProp`. `Barracks` makes an inhibitor, `HQ_` a nexus and `Turret` a turret.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> A map's scene objects come from two files beside each other: `MapObjects.mob`, whose layout is given below, and then `room.dsc`. Either can hold the buildings: map 1's are all in `room.dsc`, and map 11's all in `MapObjects.mob`. A server MUST read both where a map has both.
>
> A client leaves out a line of `room.dsc` whose file name, without its extension, is exactly the name of an object of `MapObjects.mob`, one whose file does not exist, and one whose name holds `AIPath`.
>
> What an object is follows from the file name `room.dsc` lists, or from the name in its record of `MapObjects.mob`. A client looks for certain words anywhere in it, case included, the first of these to match winning: `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`, `Shop`, `Lake`, `__NAV_`, `Info`, `LevelProp_brush` and `LevelProp`. `Barracks` makes an inhibitor, `HQ_` a nexus and `Turret` a turret. `_T1` in the name of one of these puts it on Order's side and `_T2` on Chaos's. The two shrine turrets hold neither: `Turret_OrderTurretShrine` is on Order's side and `Turret_ChaosTurretShrine` on Chaos's.
>
> An object of `room.dsc` stands at the middle of the box around its file's vertices, halfway between the lowest and the highest on each axis. The `CentralPoint=` line of a `.sco` is not that point. An object of `MapObjects.mob` stands at the position in its record.
>
> A `.sco` gives its vertices after its `Verts=` line, which counts them, one line of three numbers each. An `.SCB` opens with 8 bytes, `r3d2Mesh`, and two 16-bit version numbers; the name follows, 128 bytes padded with zeros, then three 32-bit numbers, the first counting the vertices, and six 32-bit floats. The vertices come next, three 32-bit floats each, with four more bytes before them where the first version number is 3.

**Objects and spawn points.** A champion begins at its side's spawn point,
`__Spawn_T1` for Order and `__Spawn_T2` for Chaos.

<!-- holds from 0.8.13.26 up to 3.11.0.306 -->

> **In 0.8.13.26–3.10**
>
> The spawn points, the navigation points and the marker of the level's size are
> scene objects, listed in `room.dsc` like the buildings.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A champion begins on its side's spawn point itself, or at (6000, 0, 6000) on a
> map with none.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 1.0.0.96, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.13, 4.4, 4.17, 4.20**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> In the section's name, n is how many players the side has plus the count
> `SpawnStart` carries, added on both sides alike.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.6.0.388 up to 3.7.0.328, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 1.0.0.140, 1.0.0.150, 3.6, 3.13, 4.4, 4.17, 4.20**
>
> In the section's name, n is how many players and bots the side has.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> In the section's name, n is the count of the side's seats taken plus the count `SpawnStart` carries for that side, the same n picking both the position and the facing.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> A champion begun on the spawn point itself faces along +X.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> `Facing<i>` is in degrees from +X, turning towards -Z, so that 90 faces along -Z. A champion of a side whose map has no spawn point begins at the offset from (0, 0, 0).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `LEVELS/Map1/Scene/MapObjects.mob` holds the objects that are not buildings:
> each side's spawn point, the minion spawners, navigation points, the marker
> of
> the level's size and the props. It opens with 16 bytes: a fixed tag, a 32-bit
> version (2), a 32-bit count and 4 reserved bytes. A record of 128 bytes
> follows
> for each object: its name, 62 bytes padded with zeros; a byte for its kind; a
> byte that lets it be placed regardless of collision; 32-bit floats for its
> position, rotation and scale (three each) and its bounding box (six); and a
> 32-bit skin.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> `MapObjects.mob`, in the scene folder of maps 1 and 11, holds each side's spawn point, the minion spawners, navigation points, the marker of the level's size and the props, and on map 11 the buildings too. It opens with 16 bytes: the tag `OPAM`, a 32-bit version (2), a 32-bit count and 4 unused bytes. A record of 128 bytes follows for each object: its name, 62 bytes padded with zeros; a byte for its kind; a byte of flags, zero but for one turret; 32-bit floats for its position, rotation and scale (three each) and the lowest and the highest corner of its bounding box (three each); and a 32-bit skin for a building.
>
> The kinds are 0 for a minion spawner, 1 for a spawn point, 2 for the marker of the level's size, 3 for an inhibitor, 4 for a nexus, 5 for a turret, 8 for a navigation point and 10 for a prop.

**The ground.** A client walks units on a map's grid, a binary file:
`LEVELS/Map1/AIPath.aimesh_ngrid` for map 1.

<!-- holds from 0.8.13.26 up to 1.0.0.140 -->

> **In 0.8.13.26–1.0.0.139**
>
> Its layout is unspecified.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> A grid file opens with a byte for its version. The lowest corner of the ground it covers and then the highest, which between them give the [origin of its paths](movement.md#the-origin), follow as six 32-bit floats, each corner as x, height and z: right after that byte in version 2, and after two bytes more in versions 3 and 5. The rest of its layout is unspecified.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The grid's file name is the one the match's mode sets for it.

**The figures.** Each is an [inibin](#inibin-files) file: a champion's base
statistics in `DATA/Characters/<Champion>/<Champion>.inibin`; an item, its price
among its figures, in `DATA/Items/<id>.inibin`; and summoner, item and shared
spells in `DATA/Spells/<Spell>.inibin`.

<!-- holds from 1.0.0.126 up to 4.18.0.271 -->

> **In 1.0.0.126–4.17**
>
> Map 1 adds `LEVELS/Map1/Items.inibin` to the items, and figures for a whole
> mode are in `DATA/Globals/`, such as `CLASSIC_Stats.inibin` and
> `HealthGain.inibin`.

<!-- holds from 0.8.13.26 up to 1.0.0.97, from 1.0.0.126 up to 1.0.0.141 -->

> **In 0.8.13.26–1.0.0.96, 1.0.0.126–1.0.0.140**
>
> A champion's spells and attacks are in `DATA/Spells/<Spell>.inibin` with all
> other spells.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> No map adds items of its own, and there are no figures for a whole mode.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Map 3 alone adds an `Items.inibin`. `DATA/Globals/` holds figures
> for the whole game in `UnitStats`, `bounty` and `ColorSettings`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Maps 2, 3, 4 and 8 each add an `Items.inibin` of their own as well.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Maps 2, 3, 4, 6 and 8 each add an `Items.inibin` of their own as well.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Most champions' spells and attacks are in `DATA/Spells/<Spell>.inibin` with
> all other spells, and some champions' in
> `DATA/Characters/<Champion>/Spells/<Spell>.inibin`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Maps 8, 10 and 12 each add an `Items.inibin` of their own as well.
>
> A client looks for a champion's spells and attacks both in
> `DATA/Characters/<Champion>/Spells/<Spell>.inibin` and in
> `DATA/Spells/<Spell>.inibin`.

## Inibin files

An inibin file gives values under 32-bit keys, each key standing for a section
and a name. A key starts at 0 and takes the bytes of the section, an asterisk
and the name in turn, `A` to `Z` lowered: for each, multiply by 65599, add the
byte and keep the low 32 bits. `Price` in the section `Data` has the key 2478814953.

A champion's statistics and an item's figures are in the section `Data`, and a
spell's in `SpellData`. Every number is little-endian, and text ends in a zero
byte.

<!-- holds from 0.8.13.26 up to 1.0.0.110 -->

> **In 0.8.13.26–1.0.0.109**
>
> An inibin of version 1 holds every value as text, numbers in decimal. It
> gives, in this order:
>
> | Part                                                                                                                | Size           |
> | ------------------------------------------------------------------------------------------------------------------- | -------------- |
> | Its version, 1                                                                                                      | 32 bits        |
> | How many values it holds                                                                                            | 32 bits        |
> | How many bytes of text it holds                                                                                     | 32 bits        |
> | For each value, in rising order of its key: the key, then where its text starts, counted from the start of the text | two of 32 bits |
> | The text                                                                                                            | as counted     |

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> An inibin is of version 1 or 2, and its first byte says which.

<!-- holds from 1.0.0.97 up to 5.1.0.0 -->

> **In 1.0.0.97–4.21**
>
> An inibin of version 2 holds its values in blocks, one for each kind of value.
> It gives, in this order:
>
> | Part                                  | Size       |
> | ------------------------------------- | ---------- |
> | Its version, 2                        | 8 bits     |
> | How many bytes of text it holds       | 16 bits    |
> | Which blocks it holds, a bit for each | 16 bits    |
> | Those blocks, the lowest bit's first  | as below   |
> | The text                              | as counted |
>
> A block gives how many values it holds in 16 bits, then that many keys of 32
> bits in rising order, then the values in the same order:
>
> | Bit | Each value                                                                   |
> | --- | ---------------------------------------------------------------------------- |
> | 0   | a signed 32-bit integer                                                      |
> | 1   | a 32-bit float                                                               |
> | 2   | a byte, in tenths                                                            |
> | 3   | a signed 16-bit integer                                                      |
> | 4   | a byte                                                                       |
> | 5   | one bit, yes or no, eight to a byte from the lowest, the last byte filled up |
> | 6   | three bytes, in tenths                                                       |
> | 7   | three 32-bit floats                                                          |
> | 8   | two bytes, in tenths                                                         |
> | 9   | two 32-bit floats                                                            |
> | 10  | four bytes, in tenths                                                        |
> | 11  | four 32-bit floats                                                           |
> | 12  | text: 16 bits, where it starts, counted from the start of the text           |
>
> A name's value is in whichever block fits it, which can differ from file to
> file: a number can be a byte in one, a float in the next and text in another.
> A server MUST look for a key in every block.

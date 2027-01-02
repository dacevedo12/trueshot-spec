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

A client installs its files under one root, with the paths below. An install can
also keep them [packed](#packed-files), under the same paths.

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
[Maps](maps.md#what-each-map-holds) lists the names of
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

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328 -->

> **In 1.0.0.126, 1.0.0.150, 3.03, 3.6**
>
> Where a binary `.SCB` of the same name exists, a client reads that instead, which holds its name within it; only a `.sco` gives its name on its `Name=` line.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client leaves out a line of `room.dsc` whose file name, without its extension, is exactly the name of an object of `MapObjects.mob`, described below. An object of that file stands at the position in its record, without the offset `CFG/ObjectCFG.cfg` gives under its name.

<!-- holds from 3.13.0.399 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 3.13, 4.17, 4.20–4.21**
>
> Each object's file is `.sco` as text, giving its name on its `Name=` line, or
> `.SCB` as binary, holding its name in its header. Where both exist, a client
> reads the `.SCB`, and the `.sco` only where there is no `.SCB`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.4, 4.17**
>
> A word anywhere in the path of an object's file, case included, says what the object is, the first of these to match winning: `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`, `Shop`, `Lake`, `__NAV_`, `Info`, `LevelProp_brush` and `LevelProp`. `Barracks` makes an inhibitor, `HQ_` a nexus and `Turret` a turret.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A map's scene objects come from two files beside each other: `MapObjects.mob`, whose layout is given below, and then `room.dsc`. Either can hold the buildings: map 1's are all in `room.dsc`, and map 11's all in `MapObjects.mob`. A server MUST read both where a map has both.
>
> A client leaves out a line of `room.dsc` whose file name, without its extension, is exactly the name of an object of `MapObjects.mob`, one whose file does not exist, and one whose name holds `AIPath`.
>
> What an object is follows from the file name `room.dsc` lists, or from the name in its record of `MapObjects.mob`. A client looks for certain words anywhere in it, case included, the first of these to match winning: `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`, `Shop`, `Lake`, `__NAV_`, `Info`, `LevelProp_brush` and `LevelProp`. `Barracks` makes an inhibitor, `HQ_` a nexus and `Turret` a turret. `_T1` in the name of one of these puts it on Order's side and `_T2` on Chaos's. The two shrine turrets hold neither: `Turret_OrderTurretShrine` is on Order's side and `Turret_ChaosTurretShrine` on Chaos's.
>
> An object of `MapObjects.mob` stands at the position in its record, without the
> offset `CFG/ObjectCFG.cfg` gives under its name.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A map's scene folder can also hold `MapObjects.inibin`, an [inibin](data.md#inibin-files)
> file read before `room.dsc`. Map 1 has one, with its spawn points, minion
> spawners, navigation points, props and the marker of the level's size. Its
> section `Header` gives the count of entries as `ObjectCount` and the name of
> each as `Object<n>`, from `Object1` on, without leading zeros. A number without
> a name is skipped.
>
> The section under an object's name gives its place as `Position`, as text or as
> three floats, and (0, 0, 0) where it is absent. `CFG/ObjectCFG.cfg` adds no
> offset to it. An entry without a `Type` makes no object. One whose `Type` is
> `Inhibitor`, `Nexus` or `Turret` stands higher than its `Position` by half the
> second number of its `BoundingBoxSize`, which is 1 where it is absent.
>
> The words that say what an object is are looked for in its name, not in its `Type`:
> a `Type` of `Barracks` is a minion spawner's. A client leaves
> out a line of `room.dsc` whose file name, without its extension, is exactly the
> name of an entry.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> The words that say what an object is are, in the order they are tried:
> `grassplain`, `forestarray`, `Spawn_Barracks`, `__P_`, `__Spawn_`,
> `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`, `Shop`, `Wave`,
> `LavaFall`, `Lake`, `__NAV_`, `DECAL_`, `Ground`, `polySurface` and `Flower`.

<!-- holds from 0.9.25.24 up to 1.0.0.111 -->

> **In 0.9.25.24–1.0.0.110**
>
> The words that say what an object is are, in the order they are tried:
> `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`,
> `Turret`, `Shop`, `Lake` and `__NAV_`.

<!-- holds from 1.0.0.126 up to 3.14.0.700 -->

> **In 1.0.0.126–3.13**
>
> The words that say what an object is are, in the order they are tried:
> `Spawn_Barracks`, `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`,
> `Turret`, `Shop`, `Lake`, `__NAV_`, `Info` and `LevelProp`.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> A client makes no object from a line of `room.dsc` that has neither an `.SCB` nor
> a `.sco` file, whose name holds `AIPath`, or whose name holds none of the words that say what
> an object is.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78 -->

> **In 1.0.0.150, 3.03**
>
> Two files can hold one name, as on map 3. A client makes an object of each, both
> with the identifier that name gives.

An object of `room.dsc` has a file `<name>.SCB` or `<name>.sco` beside it, in any
letter case, the first where both are there. The object stands at the middle of the box around
that file's vertices, halfway between the lowest and the highest on each axis.
Every vertex counts, whether or not a face uses it. The six floats in an
`.SCB`'s header do not say where the object stands.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> To that middle a client adds the object's offset, which the text file
> `CFG/ObjectCFG.cfg` in the map's scene folder gives under the name the object's
> own file holds, in any letter case:
>
> ```text
> [Turret_T1_C_04]
> Move=-15.5556 0.0000 0.0000
> ```
>
> The three numbers are added along x, y and z. An object without the line has no
> offset, and the first counts where a line is given twice. A server MUST add it
> too, to every kind of object `room.dsc` lists.

A `.sco` is text. Spaces around the name on its `Name=` line are not part of it. It gives its vertices after its `Verts=` line, which counts
them, one line of three numbers each. An `.SCB` opens with 8 bytes, `r3d2Mesh`,
and two 16-bit version numbers. The name follows, 128 bytes padded with zeros,
then three 32-bit numbers, the first counting the vertices, and six 32-bit
floats. The vertices come next, three 32-bit floats each, with four more bytes
before them where the first version number is 3.

**Objects and spawn points.** A champion begins at its side's spawn point,
`__Spawn_T1` for Order and `__Spawn_T2` for Chaos.

<!-- holds from 0.8.13.26 up to 3.14.0.700 -->

> **In 0.8.13.26–3.13**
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
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.96, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.13, 4.4, 4.17, 4.20–4.21**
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
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.150, 3.6, 3.13, 4.4, 4.17, 4.20–4.21**
>
> In the section's name, n is how many players and bots the side has.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> In the section's name, n is the count of the side's seats taken plus the count `SpawnStart` carries for that side, the same n picking both the position and the facing.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A champion begun on the spawn point itself faces along +X.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `Facing<i>` is in degrees from +X, turning towards -Z, so that 90 faces along -Z. A champion of a side whose map has no spawn point has no defined place until a message gives it one.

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

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `MapObjects.mob`, in the scene folder of maps 1 and 11, holds each side's spawn point, the minion spawners, navigation points, the marker of the level's size and the props, and on map 11 the buildings too. It opens with 16 bytes: the tag `OPAM`, a 32-bit version (2), a 32-bit count and 4 unused bytes. A record of 128 bytes follows for each object: its name, 62 bytes padded with zeros; a byte for its kind; a byte of flags, zero but for one turret; 32-bit floats for its position, rotation and scale (three each) and the lowest and the highest corner of its bounding box (three each); and a 32-bit skin for a building.
>
> The kinds are 0 for a minion spawner, 1 for a spawn point, 2 for the marker of the level's size, 3 for an inhibitor, 4 for a nexus, 5 for a turret, 8 for a navigation point and 10 for a prop.

**The ground.** A client walks units on a map's grid, a binary file:
`LEVELS/Map1/AIPath.aimesh_ngrid` for map 1.

[The ground grid](#the-ground-grid) gives its layout.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> Map 8 has a second grid, `LEVELS/Map8/AIPathASCENSION.aimesh_ngrid`. A client
> walks units on that one where the first `VersionSync` it receives has
> `ASCENSION`, in any letter case, as its `mode` or as one of the `variants` it
> counts. A server MUST NOT send `ASCENSION` on another map: the client then loads
> no grid, and creates no champion and no monster.

**The figures.** Each is an [inibin](#inibin-files) file: a champion's base
statistics in `DATA/Characters/<Champion>/<Champion>.inibin`; an item, its price
among its figures, in `DATA/Items/<id>.inibin`; and summoner, item and shared
spells in `DATA/Spells/<Spell>.inibin`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> No map adds items of its own, and there are no figures for a whole mode.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Map 3 alone adds an `Items.inibin`. `DATA/Globals/` holds figures
> for the whole game in `UnitStats`, `bounty` and `ColorSettings`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Map 3 alone adds an `Items.inibin`. `DATA/Globals/` holds figures for the whole game, such as `UnitStats.inibin`, `bounty.inibin` and `Critical.inibin`.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Each map adds an `Items.inibin` in its own folder. The items its section `UnpurchasableItemList` names, under `Item0`, `Item1` and so on, are not sold there. `DATA/Globals/` holds figures for the whole game, and for a whole mode, such as `CLASSIC_Stats.inibin`.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Each of the match's mutators adds the items of a section named for it, as in `UnpurchasableItemList_` and the mutator's name.

A spell or an attack takes its figures from the file of its name:

<!-- holds from 0.8.13.26 up to 1.0.0.141 -->

> **In 0.8.13.26–1.0.0.140**
>
> Every spell and attack is in `DATA/Spells/<Spell>.inibin`.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> The spells and attacks of a champion, or any other unit, are in the first of these that has the file, and that file counts whole:
>
> 1. `DATA/Characters/<Name>/Skins/Skin<nn>/`, where the unit wears skin nn, in two digits, and nn is not 0;
> 2. `DATA/Characters/<Name>/Spells/`;
> 3. the same two folders of the character that `FallbackPackage`, in the section `Package` of the unit's own file, names;
> 4. `DATA/Spells/`.
>
> A summoner spell is in `DATA/Spells/`.

<!-- holds from 0.8.13.26 up to 5.1.0.0 -->

> **In 0.8.13.26–4.21**
>
> An attack with no file has every figure at its default.

## Packed files

A path is looked for in each place a client's install can keep files, and the
first place that has it wins.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> 1. the folder of the client itself;
> 2. its [zip archives](data.md#zip-archives).
>
> For an `.inibin` the two are the other way round, and an `.ini` is never in a
> zip.

<!-- holds from 1.0.0.110 up to 1.0.0.141 -->

> **In 1.0.0.110–1.0.0.140**
>
> 1. the patcher's [archives](data.md#the-patchers-archives), where the client was
>    installed by it;
> 2. the folder of the client itself;
> 3. its [zip archives](data.md#zip-archives).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> For an `.inibin` the last two are the other way round.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> 1. the patcher's [archives](data.md#the-patchers-archives), where the client was
>    installed by it;
> 2. its [zip archives](data.md#zip-archives);
> 3. the folder of the client itself.

### Zip archives

<!-- holds from 1.0.0.86 up to 1.0.0.141 -->

> **In 1.0.0.86–1.0.0.140**
>
> Two ordinary zip files in the client's folder: `HeroPak_client.zip`, and one
> named for the map, such as `Map1.zip`. Where both hold a path, the map's wins.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> Ordinary zip files in the client's folder: those `ClientZips.txt` names, one a
> line, or `HeroPak_client.zip` where there is no such list, and one named for the
> map, such as `Map1.zip`. Where two hold a path, the later of these wins.

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> An entry is stored as it is or deflated, and its name counts in any letter case,
> with either slash.

### The patcher's archives

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> The patcher installs a client under a folder `RADS`. A project there, such as
> `RADS/projects/lol_game_client`, holds:
>
> | Path                                 | What it is                                        |
> | ------------------------------------ | ------------------------------------------------- |
> | `releases/<version>/releasemanifest` | every file of that release                        |
> | `releases/<version>/deploy/`         | the files kept loose, under their whole path      |
> | `managedfiles/<version>/`            | the managed files, under their whole path         |
> | `filearchives/<version>/`            | archives, each an index `.raf` and its `.raf.dat` |
>
> A version is four numbers from 0 to 255, such as `0.0.1.68`. A client is also
> given the project of its language. `solutionmanifest`, in
> `RADS/solutions/<solution>/releases/<version>/`, is text, one value a line: a
> line that marks it, the format `1.0.0.0`, the solution's name, its version, how
> many projects it has, and for each its name, version, priority and flags. Where
> two projects list a path, the one of higher priority wins.
>
> **The release manifest.** Its numbers are 32-bit unsigned and little-endian, and
> a version is one number, its first part in the highest byte. It holds, one after
> another:
>
> 1. the mark `RLSM`, the format (65537 or 65538), the project's name and its
>    version;
> 2. a count of folders, and for each its name, its first subfolder, how many
>    subfolders it has, its first file and how many files it has;
> 3. a count of files, and for each its name, its version, 16 bytes a client does
>    not check, its flags, its size once unpacked, and 12 more bytes, or 4 in
>    format 65538;
> 4. a count of names, how many bytes they take, and the names, each ended by a
>    zero byte.
>
> Names, folders and files are each given by their place in their list, from 0.
> Folder 0 is the root. A path is the names of the folders below it and of the
> file, joined with `/`.
>
> | Flag | Meaning                                    |
> | ---- | ------------------------------------------ |
> | 1    | a managed file                             |
> | 2    | in an archive, whether or not 1 is set too |
> | 4    | compressed with zlib, where 16 is set      |
> | 16   | compressed                                 |
>
> A file with neither 1 nor 2 is loose. A file's own version, not the release's,
> names the folder of `managedfiles` or `filearchives` it is in, and any archive
> there can hold it. Only a file in an archive is ever compressed.
>
> **The index.** A `.raf` holds 32-bit unsigned little-endian numbers. It opens
> with 0x18BE0EF0, the version 1, one number a client does not read, and where in
> the file the entries and then the paths begin.
>
> - The entries are a count, and for each its path's hash, where its bytes begin in
>   the `.raf.dat`, how many there are, and the number of its path.
> - The paths are a number a client does not read, a count, and for each where its
>   text begins, counted from the start of the paths, and its length. The text ends
>   at a zero byte.
>
> The entries stand in the order of their hashes, and of their paths, whatever
> their letter case, where two are equal. The hash goes over the path's bytes, its
> letters in lower case:
>
> ```text
> hash = 0
> for each byte b:
>   hash = (hash * 16 + b) mod 2^32
>   high = hash >> 28
>   hash = (hash & 0x0FFFFFFF) ^ (high * 16)
> ```
>
> The hash of `abcdefgh` is 144358056. A path matches in any letter case, with
> either slash, and has to be whole. An entry of no bytes is an empty file.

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

## Figures by name

The names a server reads from the [inibin](#inibin-files) files, and what stands
for a figure no file gives. A figure can be a number or the same number as text.

<!-- holds from 0.8.13.26 up to 1.0.0.97 -->

> **In 0.8.13.26–1.0.0.96**
>
> Where a file is found beside the one a client asks for, or in the folder
> `defaults` within its folder, a figure comes from the first of these that has
> it:
>
> 1. the `.inibin` itself; where there is one, a client looks no further;
> 2. the `.ini` beside it, a text file of the same sections and names;
> 3. the `.ini` in `defaults`;
> 4. the default below.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> Where a file is found beside the one a client asks for, or in the folder
> `defaults` within its folder, a figure comes from the first of these that has
> it:
>
> 1. the `.inibin` itself; where there is one, a client looks no further;
> 2. the `.ini` beside it, a text file of the same sections and names;
> 3. the `.ini` in `defaults`;
> 4. the `.inibin` in `defaults`;
> 5. the default below.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Where either `.ini` is there and neither has the name of a single number with a fraction, the default below counts, not what the `.inibin` in `defaults` gives.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.10, 3.13, 4.20–4.21**
>
> A name a file gives twice counts the first time.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A name marked \* can also stand with a map before it, as in `Map8_Cooldown1`, and on that map wins over the plain one.

### Champions and other units

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default | What it is                                                           |
> | ---------------------------------------------------------- | ------- | -------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10 | health                                                               |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10 | resource                                                             |
> | `BaseStaticHPRegen`                                        | 0.3     | health returned each second                                          |
> | `BaseFactorHPRegen`                                        | 0.0015  | the share of its greatest health returned each second besides        |
> | `BaseStaticMPRegen`                                        | 0.3     | resource returned each second                                        |
> | `BaseFactorMPRegen`                                        | 0.0015  | the share of its greatest resource returned each second besides      |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10  | attack damage                                                        |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0       | ability power                                                        |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1    | armour                                                               |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0       | spell resistance                                                     |
> | `BaseCritChance`, `CritPerLevel`                           | 0       | chance of a critical strike                                          |
> | `CritDamageBonus`                                          | 2       | how many times its damage a critical strike deals                    |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0       | chance to dodge, and to miss                                         |
> | `MoveSpeed`                                                | 100     | movement speed, a whole number                                       |
> | `AttackRange`                                              | 100     | how far it attacks                                                   |
> | `AcquisitionRange`                                         | 450     | how far off it finds a target by itself                              |
> | `AttackSpeedPerLevel`                                      | 0       | attack speed gained, in percent                                      |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0       | how long its attacks take                                            |
> | `PerceptionBubbleRadius`                                   | 1350    | how far it sees                                                      |
> | `PathfindingCollisionRadius`                               | -1      | the ground it closes to others                                       |
> | `IsMelee`                                                  | `no`    | `yes` where it fights hand to hand                                   |
> | `Spell1` to `Spell4`                                       | empty   | the spells of slots 0 to 3                                           |
> | `ExtraSpell1` to `ExtraSpell4`                             | empty   | its further spells                                                   |
> | `CriticalAttack`                                           | empty   | its critical attack; its attack is always its name and `BasicAttack` |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25  | what its killer is given                                             |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0       | what the killer's whole side is given                                |

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell4`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`, `DodgeAttack`                                | empty                                       | its attacks that miss, and that are dodged                                                                                      |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`, `DodgeAttack`                                | empty                                       | its attacks that miss, and that are dodged                                                                                      |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`, `DodgeAttack`                                | empty                                       | its attacks that miss, and that are dodged                                                                                      |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                       | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                       | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `PARType`                                                  | `MP`                                        | which resource: `MP`, `Energy`, `Souls` or `Shield`                                                                             |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`, `DodgeAttack`                                | empty                                       | its attacks that miss, and that are dodged                                                                                      |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                       | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                       | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `PARType`                                                  | `MP`                                        | which resource: `MP`, `Energy`, `Souls`, `Shield` or `Other`                                                                    |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `GameplayCollisionRadius`                                  | 65                                          | how close others come to it                                                                                                     |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`, `DodgeAttack`                                | empty                                       | its attacks that miss, and that are dodged                                                                                      |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                       | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                       | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                     | What it is                                                                                                                      |
> | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                     | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                     | resource                                                                                                                        |
> | `PARType`                                                  | `MP`                                        | which resource: `MP`, `Energy`, `Souls`, `Shield` or `Other`                                                                    |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                      | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                      | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                      | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                      | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                      | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                           | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                        | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                           | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                           | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                           | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                           | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                         | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                         | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                         | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                           | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                           | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                        | how far it sees                                                                                                                 |
> | `GameplayCollisionRadius`                                  | 65                                          | how close others come to it                                                                                                     |
> | `PathfindingCollisionRadius`                               | -1                                          | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                        | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                       | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                       | its further spells                                                                                                              |
> | `ExtraAttack1`, `ExtraAttack2`                             | its name and `BasicAttack2`, `BasicAttack3` | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `ExtraAttack3`                                             | empty                                       | one more                                                                                                                        |
> | `CritAttack`                                               | empty                                       | its critical attack                                                                                                             |
> | `MissAttack`                                               | empty                                       | its attack that misses                                                                                                          |
> | `BaseAttack_Probability`                                   | 1                                           | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                       | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                       | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                      | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                           | what the killer's whole side is given                                                                                           |
> | `ExperienceRadius`                                         | 0                                           | how near is near                                                                                                                |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                                        | What it is                                                                                                                      |
> | ---------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                                        | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                                        | resource                                                                                                                        |
> | `PARType`                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `Souls`, `Shield` or `Other`                                                                    |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                                         | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                                         | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                                         | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                                         | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                                         | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                                              | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                                           | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                                              | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                                              | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                                              | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                                              | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                                            | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                                            | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                                            | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                                              | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                                              | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                                           | how far it sees                                                                                                                 |
> | `GameplayCollisionRadius`                                  | 65                                                             | how close others come to it                                                                                                     |
> | `PathfindingCollisionRadius`                               | -1                                                             | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                                          | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell8`                             | empty                                                          | its further spells                                                                                                              |
> | `ExtraAttack1` to `ExtraAttack3`                           | its name and `BasicAttack2` to `BasicAttack4`                  | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack3`     | its name and `CritAttack`, then `CritAttack2` to `CritAttack4` | its critical attacks                                                                                                            |
> | `BaseAttack_Probability`                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                                          | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                                          | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                                         | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                                              | what the killer's whole side is given                                                                                           |
> | `ExperienceRadius`                                         | 0                                                              | how near is near                                                                                                                |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                                        | What it is                                                                                                                      |
> | ---------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`, `HPPerLevel`                                     | 100, 10                                                        | health                                                                                                                          |
> | `BaseMP`, `MPPerLevel`                                     | 100, 10                                                        | resource                                                                                                                        |
> | `PARType`                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Ferocity` or `Other`             |
> | `BaseStaticHPRegen`, `HPRegenPerLevel`                     | 0.3, 0                                                         | health returned each second                                                                                                     |
> | `BaseFactorHPRegen`                                        | 0.0015                                                         | the share of its greatest health returned each second besides                                                                   |
> | `BaseStaticMPRegen`, `MPRegenPerLevel`                     | 0.3, 0                                                         | resource returned each second                                                                                                   |
> | `BaseFactorMPRegen`                                        | 0.0015                                                         | the share of its greatest resource returned each second besides                                                                 |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                                         | attack damage                                                                                                                   |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                                              | ability power                                                                                                                   |
> | `Armor`, `ArmorPerLevel`                                   | 1, 1                                                           | armour                                                                                                                          |
> | `SpellBlock`, `SpellBlockPerLevel`                         | 0                                                              | spell resistance                                                                                                                |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                                              | chance of a critical strike                                                                                                     |
> | `CritDamageBonus`                                          | 2                                                              | how many times its damage a critical strike deals                                                                               |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                                              | chance to dodge, and to miss                                                                                                    |
> | `MoveSpeed`                                                | 100                                                            | movement speed, a whole number                                                                                                  |
> | `AttackRange`                                              | 100                                                            | how far it attacks                                                                                                              |
> | `AcquisitionRange`                                         | 750                                                            | how far off it finds a target by itself                                                                                         |
> | `AttackSpeedPerLevel`                                      | 0                                                              | attack speed gained, in percent                                                                                                 |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                                              | how long its attacks take ([Combat](combat.md#attacking))                                                                       |
> | `PerceptionBubbleRadius`                                   | 1350                                                           | how far it sees                                                                                                                 |
> | `GameplayCollisionRadius`                                  | 65                                                             | how close others come to it                                                                                                     |
> | `PathfindingCollisionRadius`                               | -1                                                             | the ground it closes to others                                                                                                  |
> | `IsMelee`                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                              |
> | `Spell1` to `Spell4`                                       | empty                                                          | the spells of slots 0 to 3                                                                                                      |
> | `ExtraSpell1` to `ExtraSpell16`                            | empty                                                          | its further spells                                                                                                              |
> | `ExtraAttack1` to `ExtraAttack8`                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                             |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                            |
> | `BaseAttack_Probability`                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking)) |
> | `MaxLevels`                                                | empty                                                          | four numbers, how many levels spells 1 to 4 have                                                                                |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                                          | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                                         | what its killer is given                                                                                                        |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                                              | what the killer's whole side is given                                                                                           |
> | `ExperienceRadius`                                         | 0                                                              | how near is near                                                                                                                |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> In the section `Data` of a character's file:
>
> | Name                                                       | Default                                                        | What it is                                                                                                                       |
> | ---------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                   | 100, 10                                                        | health                                                                                                                           |
> | `BaseMP`\*, `MPPerLevel`                                   | 100, 10                                                        | resource                                                                                                                         |
> | `PARType`                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Ferocity`, `BloodWell` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                   | 0.3, 0                                                         | health returned each second                                                                                                      |
> | `BaseFactorHPRegen`\*                                      | 0.0015                                                         | the share of its greatest health returned each second besides                                                                    |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                   | 0.3, 0                                                         | resource returned each second                                                                                                    |
> | `BaseFactorMPRegen`\*                                      | 0.0015                                                         | the share of its greatest resource returned each second besides                                                                  |
> | `BaseDamage`, `DamagePerLevel`                             | 10, 10                                                         | attack damage                                                                                                                    |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`              | 0                                                              | ability power                                                                                                                    |
> | `Armor`\*, `ArmorPerLevel`\*                               | 1, 1                                                           | armour                                                                                                                           |
> | `SpellBlock`\*, `SpellBlockPerLevel`\*                     | 0                                                              | spell resistance                                                                                                                 |
> | `BaseCritChance`, `CritPerLevel`                           | 0                                                              | chance of a critical strike                                                                                                      |
> | `CritDamageBonus`                                          | 2                                                              | how many times its damage a critical strike deals                                                                                |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                | 0                                                              | chance to dodge, and to miss                                                                                                     |
> | `MoveSpeed`                                                | 100                                                            | movement speed, a whole number                                                                                                   |
> | `AttackRange`                                              | 100                                                            | how far it attacks                                                                                                               |
> | `AcquisitionRange`                                         | 750                                                            | how far off it finds a target by itself                                                                                          |
> | `AttackSpeedPerLevel`                                      | 0                                                              | attack speed gained, in percent                                                                                                  |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` | 0                                                              | how long its attacks take ([Combat](combat.md#attacking))                                                                        |
> | `PerceptionBubbleRadius`                                   | 1350                                                           | how far it sees                                                                                                                  |
> | `GameplayCollisionRadius`                                  | 65                                                             | how close others come to it                                                                                                      |
> | `PathfindingCollisionRadius`                               | -1                                                             | the ground it closes to others                                                                                                   |
> | `IsMelee`                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                               |
> | `Spell1` to `Spell4`                                       | empty                                                          | the spells of slots 0 to 3                                                                                                       |
> | `ExtraSpell1` to `ExtraSpell16`                            | empty                                                          | its further spells                                                                                                               |
> | `ExtraAttack1` to `ExtraAttack8`                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                              |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                             |
> | `BaseAttack_Probability`                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))  |
> | `MaxLevels`                                                | empty                                                          | four numbers, how many levels spells 1 to 4 have                                                                                 |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                     | empty                                                          | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                               |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                      | 48, 25                                                         | what its killer is given                                                                                                         |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`          | 0                                                              | what the killer's whole side is given                                                                                            |
> | `ExperienceRadius`                                         | 0                                                              | how near is near                                                                                                                 |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent` and `AttackDelayCastOffsetPercent`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> In the section `Data` of a character's file:
>
> | Name                                                                                                       | Default                                                        | What it is                                                                                                                       |
> | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                                                                   | 100, 0                                                         | health                                                                                                                           |
> | `BaseMP`\*, `MPPerLevel`                                                                                   | 100, 0                                                         | resource                                                                                                                         |
> | `PARType`                                                                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Ferocity`, `BloodWell` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                                                                   | 1, 0                                                           | health returned each second                                                                                                      |
> | `BaseFactorHPRegen`\*                                                                                      | 0                                                              | the share of its greatest health returned each second besides                                                                    |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                                                                   | 1, 0                                                           | resource returned each second                                                                                                    |
> | `BaseFactorMPRegen`\*                                                                                      | 0                                                              | the share of its greatest resource returned each second besides                                                                  |
> | `BaseDamage`, `DamagePerLevel`                                                                             | 10, 0                                                          | attack damage                                                                                                                    |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`                                                              | 0                                                              | ability power                                                                                                                    |
> | `Armor`\*, `ArmorPerLevel`\*                                                                               | 1, 0                                                           | armour                                                                                                                           |
> | `SpellBlock`\*, `SpellBlockPerLevel`\*                                                                     | 0                                                              | spell resistance                                                                                                                 |
> | `BaseCritChance`, `CritPerLevel`                                                                           | 0                                                              | chance of a critical strike                                                                                                      |
> | `CritDamageBonus`                                                                                          | 2                                                              | how many times its damage a critical strike deals                                                                                |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                                                                | 0                                                              | chance to dodge, and to miss                                                                                                     |
> | `MoveSpeed`                                                                                                | 100                                                            | movement speed, a whole number                                                                                                   |
> | `AttackRange`                                                                                              | 100                                                            | how far it attacks                                                                                                               |
> | `AcquisitionRange`                                                                                         | 750                                                            | how far off it finds a target by itself                                                                                          |
> | `AttackSpeedPerLevel`                                                                                      | 0                                                              | attack speed gained, in percent                                                                                                  |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio` | 0, 0, 1                                                        | how long its attacks take ([Combat](combat.md#attacking))                                                                        |
> | `PerceptionBubbleRadius`                                                                                   | 1350                                                           | how far it sees                                                                                                                  |
> | `GameplayCollisionRadius`                                                                                  | 65                                                             | how close others come to it                                                                                                      |
> | `PathfindingCollisionRadius`                                                                               | -1                                                             | the ground it closes to others                                                                                                   |
> | `IsMelee`                                                                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                               |
> | `Spell1` to `Spell4`                                                                                       | empty                                                          | the spells of slots 0 to 3                                                                                                       |
> | `ExtraSpell1` to `ExtraSpell16`                                                                            | empty                                                          | its further spells                                                                                                               |
> | `ExtraAttack1` to `ExtraAttack8`                                                                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                              |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`                                                     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                             |
> | `BaseAttack_Probability`                                                                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))  |
> | `MaxLevels`                                                                                                | empty                                                          | four numbers, how many levels spells 1 to 4 have                                                                                 |
> | `SpellsUpLevels1` to `SpellsUpLevels4`                                                                     | empty                                                          | six numbers each, the champion's level each level of the spell needs, read only beside `MaxLevels`                               |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                                                                      | 48, 25                                                         | what its killer is given                                                                                                         |
> | `LocalExpGivenOnDeath`, `LocalGoldGivenOnDeath`                                                            | 0                                                              | what those near its death are given                                                                                              |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`                                                          | 0                                                              | what the killer's whole side is given                                                                                            |
> | `ExperienceRadius`, `GoldRadius`                                                                           | 0                                                              | how near is near                                                                                                                 |
> | `DeathTime`                                                                                                | -1                                                             | how many seconds it stays once dead, or below 0 for the usual time                                                               |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent` and `AttackDelayCastOffsetPercentAttackSpeedRatio`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackDelayOffsetPercent`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> In the section `Data` of a character's file:
>
> | Name                                                                                                       | Default                                                        | What it is                                                                                                                               |
> | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                                                                   | 100, 0                                                         | health                                                                                                                                   |
> | `BaseMP`\*, `MPPerLevel`                                                                                   | 100, 0                                                         | resource                                                                                                                                 |
> | `PARType`                                                                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Ferocity`, `BloodWell`, `Wind` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                                                                   | 1, 0                                                           | health returned each second                                                                                                              |
> | `BaseFactorHPRegen`\*                                                                                      | 0                                                              | the share of its greatest health returned each second besides                                                                            |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                                                                   | 1, 0                                                           | resource returned each second                                                                                                            |
> | `BaseFactorMPRegen`\*                                                                                      | 0                                                              | the share of its greatest resource returned each second besides                                                                          |
> | `BaseDamage`, `DamagePerLevel`                                                                             | 10, 0                                                          | attack damage                                                                                                                            |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`                                                              | 0                                                              | ability power                                                                                                                            |
> | `Armor`\*, `ArmorPerLevel`\*                                                                               | 1, 0                                                           | armour                                                                                                                                   |
> | `SpellBlock`\*, `SpellBlockPerLevel`\*                                                                     | 0                                                              | spell resistance                                                                                                                         |
> | `BaseCritChance`, `CritPerLevel`                                                                           | 0                                                              | chance of a critical strike                                                                                                              |
> | `CritDamageBonus`                                                                                          | 2                                                              | how many times its damage a critical strike deals                                                                                        |
> | `BaseDodge`, `LevelDodge`, `BaseMissChance`                                                                | 0                                                              | chance to dodge, and to miss                                                                                                             |
> | `MoveSpeed`                                                                                                | 100                                                            | movement speed, a whole number                                                                                                           |
> | `AttackRange`                                                                                              | 100                                                            | how far it attacks                                                                                                                       |
> | `AcquisitionRange`                                                                                         | 750                                                            | how far off it finds a target by itself                                                                                                  |
> | `AttackSpeedPerLevel`                                                                                      | 0                                                              | attack speed gained, in percent                                                                                                          |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio` | 0, 0, 1                                                        | how long its attacks take ([Combat](combat.md#attacking))                                                                                |
> | `AttackTotalTime`, `AttackCastTime`                                                                        | 0                                                              | the seconds of an attack and of its wind-up, in place of those three where both are above 0                                              |
> | `PerceptionBubbleRadius`                                                                                   | 1350                                                           | how far it sees                                                                                                                          |
> | `GameplayCollisionRadius`                                                                                  | 65                                                             | how close others come to it                                                                                                              |
> | `PathfindingCollisionRadius`                                                                               | -1                                                             | the ground it closes to others                                                                                                           |
> | `IsMelee`                                                                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                                       |
> | `Spell1` to `Spell4`                                                                                       | empty                                                          | the spells of slots 0 to 3                                                                                                               |
> | `ExtraSpell1` to `ExtraSpell16`                                                                            | empty                                                          | its further spells                                                                                                                       |
> | `ExtraAttack1` to `ExtraAttack8`                                                                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                                      |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`                                                     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                                     |
> | `BaseAttack_Probability`                                                                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))          |
> | `MaxLevels`                                                                                                | `5 5 5 3`                                                      | how many levels spells 1 to 4 have                                                                                                       |
> | `SpellsUpLevels1` to `SpellsUpLevels3`                                                                     | `1 3 5 7 9 99`                                                 | the champion's level each level of the spell needs, read only beside `MaxLevels`                                                         |
> | `SpellsUpLevels4`                                                                                          | `6 11 16 99 99 99`                                             | the same for the fourth                                                                                                                  |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                                                                      | 48, 25                                                         | what its killer is given                                                                                                                 |
> | `LocalExpGivenOnDeath`, `LocalGoldGivenOnDeath`                                                            | 0                                                              | what those near its death are given                                                                                                      |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`                                                          | 0                                                              | what the killer's whole side is given                                                                                                    |
> | `ExperienceRadius`, `GoldRadius`                                                                           | 0                                                              | how near is near                                                                                                                         |
> | `DeathTime`                                                                                                | -1                                                             | how many seconds it stays once dead, or below 0 for the usual time                                                                       |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio`, `AttackTotalTime` and `AttackCastTime`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackTotalTime`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> In the section `Data` of a character's file:
>
> | Name                                                                                                       | Default                                                        | What it is                                                                                                                                           |
> | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                                                                   | 100, 0                                                         | health                                                                                                                                               |
> | `BaseMP`\*, `MPPerLevel`                                                                                   | 100, 0                                                         | resource                                                                                                                                             |
> | `PARType`                                                                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Gnarfury`, `Ferocity`, `BloodWell`, `Wind` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                                                                   | 1, 0                                                           | health returned each second                                                                                                                          |
> | `BaseFactorHPRegen`\*                                                                                      | 0                                                              | the share of its greatest health returned each second besides                                                                                        |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                                                                   | 1, 0                                                           | resource returned each second                                                                                                                        |
> | `BaseFactorMPRegen`\*                                                                                      | 0                                                              | the share of its greatest resource returned each second besides                                                                                      |
> | `BaseDamage`, `DamagePerLevel`                                                                             | 10, 0                                                          | attack damage                                                                                                                                        |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`                                                              | 0                                                              | ability power                                                                                                                                        |
> | `Armor`\*, `ArmorPerLevel`                                                                                 | 1, 0                                                           | armour                                                                                                                                               |
> | `SpellBlock`\*, `SpellBlockPerLevel`                                                                       | 0                                                              | spell resistance                                                                                                                                     |
> | `BaseCritChance`, `CritPerLevel`                                                                           | 0                                                              | chance of a critical strike                                                                                                                          |
> | `CritDamageBonus`                                                                                          | 2                                                              | how many times its damage a critical strike deals                                                                                                    |
> | `BaseDodge`, `DodgePerLevel`, `BaseMissChance`                                                             | 0                                                              | chance to dodge, and to miss                                                                                                                         |
> | `MoveSpeed`                                                                                                | 100                                                            | movement speed, a whole number                                                                                                                       |
> | `AttackRange`                                                                                              | 100                                                            | how far it attacks                                                                                                                                   |
> | `AcquisitionRange`                                                                                         | 750                                                            | how far off it finds a target by itself                                                                                                              |
> | `AttackSpeedPerLevel`                                                                                      | 0                                                              | attack speed gained, in percent                                                                                                                      |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio` | 0, 0, 1                                                        | how long its attacks take ([Combat](combat.md#attacking))                                                                                            |
> | `AttackTotalTime`, `AttackCastTime`                                                                        | 0                                                              | the seconds of an attack and of its wind-up, in place of those three where both are above 0                                                          |
> | `PerceptionBubbleRadius`                                                                                   | 1350                                                           | how far it sees                                                                                                                                      |
> | `GameplayCollisionRadius`                                                                                  | 65                                                             | how close others come to it                                                                                                                          |
> | `PathfindingCollisionRadius`                                                                               | -1                                                             | the ground it closes to others                                                                                                                       |
> | `IsMelee`                                                                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                                                   |
> | `Spell1` to `Spell4`                                                                                       | `BaseSpell`                                                    | the spells of slots 0 to 3                                                                                                                           |
> | `ExtraSpell1` to `ExtraSpell16`                                                                            | `BaseSpell`                                                    | its further spells                                                                                                                                   |
> | `PassiveSpell`                                                                                             | empty                                                          | the spell of its passive                                                                                                                             |
> | `ExtraAttack1` to `ExtraAttack8`                                                                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                                                  |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`                                                     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                                                 |
> | `BaseAttack_Probability`                                                                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))                      |
> | `MaxLevels`                                                                                                | `5 5 5 3`                                                      | how many levels spells 1 to 4 have                                                                                                                   |
> | `SpellsUpLevels1` to `SpellsUpLevels3`                                                                     | `1 3 5 7 9 99`                                                 | the champion's level each level of the spell needs, read only beside `MaxLevels`                                                                     |
> | `SpellsUpLevels4`                                                                                          | `6 11 16 99 99 99`                                             | the same for the fourth                                                                                                                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                                                                      | 48, 25                                                         | what its killer is given                                                                                                                             |
> | `LocalExpGivenOnDeath`, `LocalGoldGivenOnDeath`                                                            | 0                                                              | what those near its death are given                                                                                                                  |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`                                                          | 0                                                              | what the killer's whole side is given                                                                                                                |
> | `ExperienceRadius`, `GoldRadius`                                                                           | 0                                                              | how near is near                                                                                                                                     |
> | `DeathTime`                                                                                                | -1                                                             | how many seconds it stays once dead, or below 0 for the usual time                                                                                   |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio`, `AttackTotalTime` and `AttackCastTime`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackTotalTime`.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> In the section `Data` of a character's file:
>
> | Name                                                                                                       | Default                                                        | What it is                                                                                                                                           |
> | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                                                                   | 100, 0                                                         | health                                                                                                                                               |
> | `BaseMP`\*, `MPPerLevel`                                                                                   | 100, 0                                                         | resource                                                                                                                                             |
> | `PARType`                                                                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Gnarfury`, `Ferocity`, `BloodWell`, `Wind` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                                                                   | 1, 0                                                           | health returned each second                                                                                                                          |
> | `BaseFactorHPRegen`\*                                                                                      | 0                                                              | the share of its greatest health returned each second besides                                                                                        |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                                                                   | 1, 0                                                           | resource returned each second                                                                                                                        |
> | `BaseFactorMPRegen`\*                                                                                      | 0                                                              | the share of its greatest resource returned each second besides                                                                                      |
> | `BaseDamage`, `DamagePerLevel`                                                                             | 10, 0                                                          | attack damage                                                                                                                                        |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`                                                              | 0                                                              | ability power                                                                                                                                        |
> | `Armor`\*, `ArmorPerLevel`                                                                                 | 1, 0                                                           | armour                                                                                                                                               |
> | `SpellBlock`\*, `SpellBlockPerLevel`                                                                       | 0                                                              | spell resistance                                                                                                                                     |
> | `BaseCritChance`, `CritPerLevel`                                                                           | 0                                                              | chance of a critical strike                                                                                                                          |
> | `CritDamageBonus`                                                                                          | 2                                                              | how many times its damage a critical strike deals                                                                                                    |
> | `BaseDodge`, `DodgePerLevel`, `BaseMissChance`                                                             | 0                                                              | chance to dodge, and to miss                                                                                                                         |
> | `MoveSpeed`                                                                                                | 100                                                            | movement speed, a whole number                                                                                                                       |
> | `AttackRange`                                                                                              | 100                                                            | how far it attacks                                                                                                                                   |
> | `AcquisitionRange`                                                                                         | 750                                                            | how far off it finds a target by itself                                                                                                              |
> | `AttackSpeedPerLevel`                                                                                      | 0                                                              | attack speed gained, in percent                                                                                                                      |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio` | 0, 0, 1                                                        | how long its attacks take ([Combat](combat.md#attacking))                                                                                            |
> | `AttackTotalTime`, `AttackCastTime`                                                                        | 0                                                              | the seconds of an attack and of its wind-up, in place of those three where both are above 0                                                          |
> | `PerceptionBubbleRadius`                                                                                   | 1350                                                           | how far it sees                                                                                                                                      |
> | `GameplayCollisionRadius`                                                                                  | 65                                                             | how close others come to it                                                                                                                          |
> | `PathfindingCollisionRadius`                                                                               | -1                                                             | the ground it closes to others                                                                                                                       |
> | `IsMelee`                                                                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                                                   |
> | `Spell1` to `Spell4`                                                                                       | `BaseSpell`                                                    | the spells of slots 0 to 3                                                                                                                           |
> | `ExtraSpell1` to `ExtraSpell16`                                                                            | `BaseSpell`                                                    | the spells of slots 45 to 60                                                                                                                         |
> | `PassiveSpell`                                                                                             | empty                                                          | the spell of its passive                                                                                                                             |
> | `ExtraAttack1` to `ExtraAttack8`                                                                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                                                  |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`                                                     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                                                 |
> | `BaseAttack_Probability`                                                                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))                      |
> | `MaxLevels`                                                                                                | `5 5 5 3`                                                      | how many levels spells 1 to 4 have                                                                                                                   |
> | `SpellsUpLevels1` to `SpellsUpLevels3`                                                                     | `1 3 5 7 9 99`                                                 | the champion's level each level of the spell needs, read only beside `MaxLevels`                                                                     |
> | `SpellsUpLevels4`                                                                                          | `6 11 16 99 99 99`                                             | the same for the fourth                                                                                                                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                                                                      | 48, 25                                                         | what its killer is given                                                                                                                             |
> | `LocalExpGivenOnDeath`, `LocalGoldGivenOnDeath`                                                            | 0                                                              | what those near its death are given                                                                                                                  |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`                                                          | 0                                                              | what the killer's whole side is given                                                                                                                |
> | `ExperienceRadius`, `GoldRadius`                                                                           | 0                                                              | how near is near                                                                                                                                     |
> | `DeathTime`                                                                                                | -1                                                             | how many seconds it stays once dead, or below 0 for the usual time                                                                                   |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio`, `AttackTotalTime` and `AttackCastTime`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackTotalTime`.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> In the section `Data` of a character's file:
>
> | Name                                                                                                       | Default                                                        | What it is                                                                                                                                           |
> | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
> | `BaseHP`\*, `HPPerLevel`                                                                                   | 100, 0                                                         | health                                                                                                                                               |
> | `BaseMP`\*, `MPPerLevel`                                                                                   | 100, 0                                                         | resource                                                                                                                                             |
> | `PARType`                                                                                                  | `MP`                                                           | which resource: `MP`, `Energy`, `None`, `Shield`, `Battlefury`, `Dragonfury`, `Rage`, `Heat`, `Gnarfury`, `Ferocity`, `BloodWell`, `Wind` or `Other` |
> | `BaseStaticHPRegen`\*, `HPRegenPerLevel`                                                                   | 1, 0                                                           | health returned each second                                                                                                                          |
> | `BaseFactorHPRegen`\*                                                                                      | 0                                                              | the share of its greatest health returned each second besides                                                                                        |
> | `BaseStaticMPRegen`\*, `MPRegenPerLevel`                                                                   | 1, 0                                                           | resource returned each second                                                                                                                        |
> | `BaseFactorMPRegen`\*                                                                                      | 0                                                              | the share of its greatest resource returned each second besides                                                                                      |
> | `BaseDamage`, `DamagePerLevel`                                                                             | 10, 0                                                          | attack damage                                                                                                                                        |
> | `BaseAbilityPower`, `AbilityPowerIncPerLevel`                                                              | 0                                                              | ability power                                                                                                                                        |
> | `Armor`\*, `ArmorPerLevel`                                                                                 | 1, 0                                                           | armour                                                                                                                                               |
> | `SpellBlock`\*, `SpellBlockPerLevel`                                                                       | 0                                                              | spell resistance                                                                                                                                     |
> | `BaseCritChance`, `CritPerLevel`                                                                           | 0                                                              | chance of a critical strike                                                                                                                          |
> | `CritDamageBonus`                                                                                          | 2                                                              | how many times its damage a critical strike deals                                                                                                    |
> | `BaseDodge`, `DodgePerLevel`, `BaseMissChance`                                                             | 0                                                              | chance to dodge, and to miss                                                                                                                         |
> | `MoveSpeed`                                                                                                | 100                                                            | movement speed, a whole number                                                                                                                       |
> | `AttackRange`                                                                                              | 100                                                            | how far it attacks                                                                                                                                   |
> | `AcquisitionRange`                                                                                         | 750                                                            | how far off it finds a target by itself                                                                                                              |
> | `AttackSpeedPerLevel`                                                                                      | 0                                                              | attack speed gained, in percent                                                                                                                      |
> | `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio` | 0, 0, 1                                                        | how long its attacks take ([Combat](combat.md#attacking))                                                                                            |
> | `AttackTotalTime`, `AttackCastTime`                                                                        | 0                                                              | the seconds of an attack and of its wind-up, in place of those three where both are above 0                                                          |
> | `PerceptionBubbleRadius`                                                                                   | 1350                                                           | how far it sees                                                                                                                                      |
> | `GameplayCollisionRadius`                                                                                  | 65                                                             | how close others come to it                                                                                                                          |
> | `PathfindingCollisionRadius`                                                                               | -1                                                             | the ground it closes to others                                                                                                                       |
> | `IsMelee`                                                                                                  | `no`                                                           | `yes` where it fights hand to hand                                                                                                                   |
> | `Spell1` to `Spell4`                                                                                       | `BaseSpell`                                                    | the spells of slots 0 to 3                                                                                                                           |
> | `ExtraSpell1` to `ExtraSpell16`                                                                            | `BaseSpell`                                                    | its further spells                                                                                                                                   |
> | `PassiveSpell`                                                                                             | empty                                                          | the spell of its passive                                                                                                                             |
> | `ExtraAttack1` to `ExtraAttack8`                                                                           | its name and `BasicAttack2` to `BasicAttack9`                  | its further attacks; the first is always its name and `BasicAttack`                                                                                  |
> | `CritAttack`, `ExtraCritAttack1` to `ExtraCritAttack8`                                                     | its name and `CritAttack`, then `CritAttack2` to `CritAttack9` | its critical attacks                                                                                                                                 |
> | `BaseAttack_Probability`                                                                                   | 1                                                              | the weight of its first attack; `ExtraAttack1_Probability` and the like give the others' (see [Attacking](combat.md#attacking))                      |
> | `MaxLevels`                                                                                                | `5 5 5 3`                                                      | how many levels spells 1 to 4 have                                                                                                                   |
> | `SpellsUpLevels1` to `SpellsUpLevels3`                                                                     | `1 3 5 7 9 99`                                                 | the champion's level each level of the spell needs, read only beside `MaxLevels`                                                                     |
> | `SpellsUpLevels4`                                                                                          | `6 11 16 99 99 99`                                             | the same for the fourth                                                                                                                              |
> | `ExpGivenOnDeath`, `GoldGivenOnDeath`                                                                      | 48, 25                                                         | what its killer is given                                                                                                                             |
> | `LocalExpGivenOnDeath`, `LocalGoldGivenOnDeath`                                                            | 0                                                              | what those near its death are given                                                                                                                  |
> | `GlobalExpGivenOnDeath`, `GlobalGoldGivenOnDeath`                                                          | 0                                                              | what the killer's whole side is given                                                                                                                |
> | `ExperienceRadius`, `GoldRadius`                                                                           | 0                                                              | how near is near                                                                                                                                     |
> | `DeathTime`                                                                                                | -1                                                             | how many seconds it stays once dead, or below 0 for the usual time                                                                                   |
>
> Each attack but the first also has its own `AttackDelayOffsetPercent`, `AttackDelayCastOffsetPercent`, `AttackDelayCastOffsetPercentAttackSpeedRatio`, `AttackTotalTime` and `AttackCastTime`, in place of the character's. They stand under the name that gives the attack in the table, as in `ExtraAttack1_AttackTotalTime`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.97 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74–1.0.0.96**
>
> Where `PathfindingCollisionRadius` is below 0, a unit takes a radius of ground 0.68 times its `SelectionRadius`. Where that is absent or not above 0 either, it is 0.68 times half the greater of its model's width and depth.

<!-- holds from 1.0.0.110 up to 4.5.0.260, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.110–4.4, 4.20–4.21**
>
> Where `PathfindingCollisionRadius` is below 0, a unit takes a radius of ground 0.68 times its `SelectionRadius`. Where that is absent or not above 0 either, it is 0.68 times `GameplayCollisionRadius`, times the unit's size.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Where `PathfindingCollisionRadius` is below 0, a unit takes a radius of ground 0.68 times its `SelectionRadius`, if that is above 0.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.97, from 1.0.0.110 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74–1.0.0.96, 1.0.0.110–4.21**
>
> A radius above 250 counts as 250.

### Items

<!-- holds from 0.8.13.26 up to 1.0.0.75 -->

> **In 0.8.13.26–1.0.0.74**
>
> In the section `Data` of an item's file:
>
> | Name                           | Default | What it is                                   |
> | ------------------------------ | ------- | -------------------------------------------- |
> | `Price`                        | 100     | gold on top of what it is made of            |
> | `SellBackModifier`             | 0.7     | the share of its whole price a sale returns  |
> | `InStore`, `CanBeSold`         | 1       | whether it can be bought, and sold           |
> | `RecipeItem1` to `RecipeItem6` | 0       | the items it is made of                      |
> | `IsRecipe`                     | 0       | whether the prices of those count in its own |
> | `MaxStack`                     | -1      | how many fit one slot                        |
> | `Consumed`                     | 0       | whether it is used up                        |
> | `SpellName`                    | empty   | the spell it casts                           |
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                               | Flat                                                        | Percent                                                            |
> | ---------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                             | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                    | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Mana                               | `FlatMPPoolMod`                                             | `PercentMPPoolMod`                                                 |
> | Mana returned                      | `FlatMPRegenMod`                                            | `PercentMPRegenMod`                                                |
> | Armour                             | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                   | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                      | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                      | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                       | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                   | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                     | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Penetration                        | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal                         | none                                                        | `PercentLifeStealMod`                                              |
> | Cooldowns, below 0 to shorten them | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                              | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                         | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> In the section `Data` of an item's file:
>
> | Name                           | Default | What it is                                   |
> | ------------------------------ | ------- | -------------------------------------------- |
> | `Price`                        | 100     | gold on top of what it is made of            |
> | `SellBackModifier`             | 0.7     | the share of its whole price a sale returns  |
> | `InStore`, `CanBeSold`         | 1       | whether it can be bought, and sold           |
> | `RecipeItem1` to `RecipeItem6` | 0       | the items it is made of                      |
> | `IsRecipe`                     | 0       | whether the prices of those count in its own |
> | `MaxStack`                     | -1      | how many fit one slot                        |
> | `Consumed`                     | 0       | whether it is used up                        |
> | `SpellName`                    | empty   | the spell it casts                           |
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> In the section `Data` of an item's file:
>
> | Name                           | Default | What it is                                     |
> | ------------------------------ | ------- | ---------------------------------------------- |
> | `Price`                        | 100     | gold on top of what it is made of              |
> | `SellBackModifier`             | 0.7     | the share of its whole price a sale returns    |
> | `InStore`, `CanBeSold`         | 1       | whether it can be bought, and sold             |
> | `RecipeItem1` to `RecipeItem6` | 0       | the items it is made of                        |
> | `IsRecipe`                     | 0       | whether the prices of those count in its own   |
> | `MaxStack`                     | -1      | how many fit one slot                          |
> | `Consumed`, `UsableInStore`    | 0       | whether it is used up, and is used in the shop |
> | `SpellName`                    | empty   | the spell it casts                             |
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> In the section `Data` of an item's file:
>
> | Name                               | Default | What it is                                     |
> | ---------------------------------- | ------- | ---------------------------------------------- |
> | `Price`                            | 100     | gold on top of what it is made of              |
> | `SellBackModifier`                 | 0.7     | the share of its whole price a sale returns    |
> | `InStore`, `CanBeSold`             | 1       | whether it can be bought, and sold             |
> | `RecipeItem1` to `RecipeItem6`     | 0       | the items it is made of                        |
> | `IsRecipe`                         | 0       | whether the prices of those count in its own   |
> | `RequiredItem1` to `RequiredItem6` | 0       | items its buyer needs to hold                  |
> | `MaxStack`                         | -1      | how many fit one slot                          |
> | `Consumed`, `UsableInStore`        | 0       | whether it is used up, and is used in the shop |
> | `SpellName`                        | empty   | the spell it casts                             |
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default | What it is                                                  |
> | ---------------------------------------- | ------- | ----------------------------------------------------------- |
> | `Price`                                  | 100     | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7     | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1    | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0       | the items it is made of                                     |
> | `IsRecipe`                               | 0       | whether the prices of those count in its own                |
> | `RequiredItem1` to `RequiredItem8`       | 0       | items its buyer needs to hold                               |
> | `RequiredChampion`                       | empty   | the champion its buyer needs to be                          |
> | `MaxStack`                               | -1      | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0       | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty   | the spell it casts                                          |
>
> An item numbered below 1000 or above 3999 is not bought.
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows                                  | none                                                        | `PercentSlowResistMod`                                             |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default | What it is                                                  |
> | ---------------------------------------- | ------- | ----------------------------------------------------------- |
> | `Price`                                  | 100     | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7     | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1    | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0       | the items it is made of                                     |
> | `IsRecipe`                               | 0       | whether the prices of those count in its own                |
> | `RequiredItem1` to `RequiredItem8`       | 0       | items its buyer needs to hold                               |
> | `RequiredChampion`                       | empty   | the champion its buyer needs to be                          |
> | `MaxStack`                               | -1      | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0       | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty   | the spell it casts                                          |
>
> An item numbered below 1000 or above 3999 is not bought.
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default | What it is                                                  |
> | ---------------------------------------- | ------- | ----------------------------------------------------------- |
> | `Price`                                  | 100     | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7     | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1    | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0       | the items it is made of                                     |
> | `IsRecipe`                               | 0       | whether the prices of those count in its own                |
> | `RequiredItem1` to `RequiredItem8`       | 0       | items its buyer needs to hold                               |
> | `RequiredChampion`                       | empty   | the champion its buyer needs to be                          |
> | `MaxStack`                               | -1      | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0       | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty   | the spell it casts                                          |
> | `ItemGroup`                              | empty   | the group that limits it, a file of its own                 |
>
> An item numbered below 1000 or above 3999 is not bought.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default | What it is                                                  |
> | ---------------------------------------- | ------- | ----------------------------------------------------------- |
> | `Price`                                  | 100     | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7     | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1    | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0       | the items it is made of                                     |
> | `IsRecipe`                               | 0       | whether the prices of those count in its own                |
> | `RequiredItem1` to `RequiredItem8`       | 0       | items its buyer needs to hold                               |
> | `RequiredChampion`                       | empty   | the champion its buyer needs to be                          |
> | `MaxStack`                               | -1      | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0       | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty   | the spell it casts                                          |
> | `ItemGroup`                              | empty   | the group that limits it, a file of its own                 |
> | `ClearUndoHistoryOnActivate`             | 0       | whether using it ends the chance to undo                    |
>
> An item numbered below 1000 or above 3999 costs nothing and is neither bought nor sold.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default | What it is                                                  |
> | ---------------------------------------- | ------- | ----------------------------------------------------------- |
> | `Price`                                  | 100     | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7     | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1    | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0       | the items it is made of                                     |
> | `RequiredItem1` to `RequiredItem8`       | 0       | items its buyer needs to hold                               |
> | `RequiredChampion`                       | empty   | the champion its buyer needs to be                          |
> | `MaxStack`                               | -1      | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0       | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty   | the spell it casts                                          |
> | `ItemGroup`                              | empty   | the group that limits it, a file of its own                 |
> | `ClearUndoHistoryOnActivate`             | 0       | whether using it ends the chance to undo                    |
>
> An item numbered below 1000 or above 3999 costs nothing and is neither bought nor sold.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default  | What it is                                                  |
> | ---------------------------------------- | -------- | ----------------------------------------------------------- |
> | `Price`                                  | 100      | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7      | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1     | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0        | the items it is made of                                     |
> | `RequiredItem1` to `RequiredItem8`       | 0        | items its buyer needs to hold                               |
> | `RequiredChampion`, `RequiredLevel`      | empty, 0 | the champion or level its buyer needs                       |
> | `MaxStack`                               | -1       | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0        | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | empty    | the spell it casts                                          |
> | `ItemGroup`                              | empty    | the group that limits it, a file of its own                 |
> | `ClearUndoHistoryOnActivate`             | 0        | whether using it ends the chance to undo                    |
>
> An item numbered below 1000 or above 3999 costs nothing and is neither bought nor sold.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number) and the slots it can go in (`InventorySlotMin` 0 to `InventorySlotMax` 5).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`                                                |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`                                                 |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> In the section `Data` of an item's file:
>
> | Name                                     | Default     | What it is                                                  |
> | ---------------------------------------- | ----------- | ----------------------------------------------------------- |
> | `Price`                                  | 100         | gold on top of what it is made of                           |
> | `SellBackModifier`                       | 0.7         | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                   | 0, 1        | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`           | 0           | the items it is made of                                     |
> | `RequiredItem1` to `RequiredItem8`       | 0           | items its buyer needs to hold                               |
> | `RequiredChampion`, `RequiredLevel`      | empty, 0    | the champion or level its buyer needs                       |
> | `MaxStack`                               | -1          | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore` | 0           | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                              | `BaseSpell` | the spell it casts                                          |
> | `ItemGroup`                              | empty       | the group that limits it, a file of its own                 |
> | `ClearUndoHistoryOnActivate`             | 0           | whether using it ends the chance to undo                    |
> | `Effect1Amount` to `Effect8Amount`       | 0           | amounts its spell uses                                      |
>
> An item numbered below 1000 or above 3999 costs nothing and is neither bought nor sold.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number) and the slots it can go in (`InventorySlotMin` 0 to `InventorySlotMax` 5).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`, and of the base `PercentBaseHPRegenMod`       |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`, and of the base `PercentBaseXRegenMod`         |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> In the section `Data` of an item's file:
>
> | Name                                                     | Default         | What it is                                                  |
> | -------------------------------------------------------- | --------------- | ----------------------------------------------------------- |
> | `Price`                                                  | 100             | gold on top of what it is made of                           |
> | `SellBackModifier`                                       | 0.7             | the share of its whole price a sale returns                 |
> | `InStore`, `CanBeSold`                                   | 0, 1            | whether it can be bought, and sold                          |
> | `RecipeItem1` to `RecipeItem8`                           | 0               | the items it is made of                                     |
> | `RequiredItem1` to `RequiredItem8`                       | 0               | items its buyer needs to hold                               |
> | `RequiredChampion`, `RequiredLevel`, `RequiredSpellName` | empty, 0, empty | the champion, level or spell its buyer needs                |
> | `MaxStack`                                               | -1              | how many fit one slot                                       |
> | `Clickable`, `Consumed`, `UsableInStore`                 | 0               | whether it can be used, is used up, and is used in the shop |
> | `SpellName`                                              | `BaseSpell`     | the spell it casts                                          |
> | `ItemGroup`                                              | empty           | the group that limits it, a file of its own                 |
> | `ClearUndoHistoryOnActivate`                             | 0               | whether using it ends the chance to undo                    |
> | `Effect1Amount` to `Effect8Amount`                       | 0               | amounts its spell uses                                      |
>
> An item numbered below 1000 or above 3999 costs nothing and is neither bought nor sold.
>
> A group's file, in its section `Data`, gives how many of the group a player can own (`MaxGroupOwnable`, -1 for any number), the slots it can go in (`InventorySlotMin` 0 to `InventorySlotMax` 5) and the seconds between purchases (`PurchaseCooldown` 0).
>
> What an item gives its owner, each 0 by default. A percent is a fraction, 0.1 for 10 percent:
>
> | What                                   | Flat                                                        | Percent                                                            |
> | -------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------ |
> | Health                                 | `FlatHPPoolMod`                                             | `PercentHPPoolMod`                                                 |
> | Health returned                        | `FlatHPRegenMod`                                            | `PercentHPRegenMod`, and of the base `PercentBaseHPRegenMod`       |
> | Resource, `X` its kind as in `PARType` | `FlatXPoolMod`                                              | `PercentXPoolMod`                                                  |
> | Resource returned                      | `FlatXRegenMod`                                             | `PercentXRegenMod`, and of the base `PercentBaseXRegenMod`         |
> | Armour                                 | `FlatArmorMod`                                              | `PercentArmorMod`                                                  |
> | Spell resistance                       | `FlatSpellBlockMod`                                         | `PercentSpellBlockMod`                                             |
> | Attack damage                          | `FlatPhysicalDamageMod`                                     | `PercentPhysicalDamageMod`                                         |
> | Ability power                          | `FlatMagicDamageMod`                                        | `PercentMagicDamageMod`                                            |
> | Attack speed                           | none                                                        | `PercentAttackSpeedMod`, `PercentMultiplicativeAttackSpeedMod`     |
> | Critical strikes                       | `FlatCritChanceMod` and `FlatCritDamageMod`, both fractions | `PercentCritDamageMod`                                             |
> | Movement speed                         | `FlatMovementSpeedMod`                                      | `PercentMovementSpeedMod`, `PercentMultiplicativeMovementSpeedMod` |
> | Slows and tenacity                     | none                                                        | `PercentSlowResistMod`, `PercentTenacityItemMod`                   |
> | Penetration                            | `FlatArmorPenetrationMod`, `FlatMagicPenetrationMod`        | `PercentArmorPenetrationMod`, `PercentMagicPenetrationMod`         |
> | Life steal, spell vamp                 | none                                                        | `PercentLifeStealMod`, `PercentSpellVampMod`                       |
> | Cooldowns, below 0 to shorten them     | none                                                        | `PercentCooldownMod`                                               |
> | Dodge                                  | `FlatDodgeMod`, a fraction                                  | none                                                               |
> | Experience                             | none                                                        | `PercentEXPBonus`                                                  |

### Spells

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 5 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default | What it is                                                                               |
> | ------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10      | seconds                                                                                  |
> | `ManaCost1` to `ManaCost5`                        | 0       | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`                                       | 400     | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`                                      | 0       | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45 | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0       | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450     | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0       | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0       | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500     | world units a second, from 0 to 5000                                                     |
> | `Effect1Level0Amount` to `Effect3Level5Amount`    | 0       | the amounts of its effects 1 to 3 at each level                                          |
> | `Coefficient`                                     | 0       | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0 | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 5 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default | What it is                                                                               |
> | ------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10      | seconds                                                                                  |
> | `ManaCost1` to `ManaCost5`                        | 0       | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`                                       | 400     | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`                                      | 0       | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45 | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0       | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450     | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0       | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0       | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500     | world units a second, from 0 to 5000                                                     |
> | `Effect1Level0Amount` to `Effect3Level5Amount`    | 0       | the amounts of its effects 1 to 3 at each level                                          |
> | `Coefficient`                                     | 0       | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0 | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.25 up to 1.0.0.75 -->

> **In 1.0.0.25–1.0.0.74**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 5 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default | What it is                                                                               |
> | ------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10      | seconds                                                                                  |
> | `ManaCost1` to `ManaCost5`                        | 0       | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`                                       | 400     | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`                                      | 0       | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45 | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0       | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450     | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0       | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0       | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500     | world units a second, from 0 to 5000                                                     |
> | `Effect1Level0Amount` to `Effect3Level5Amount`    | 0       | the amounts of its effects 1 to 3 at each level                                          |
> | `Coefficient`                                     | 0       | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0 | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 5 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default | What it is                                                                               |
> | ------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10      | seconds                                                                                  |
> | `ManaCost1` to `ManaCost5`                        | 0       | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400     | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`                                      | 0       | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45 | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0       | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450     | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0       | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0       | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500     | world units a second, from 0 to 5000                                                     |
> | `Effect1Level0Amount` to `Effect3Level5Amount`    | 0       | the amounts of its effects 1 to 3 at each level                                          |
> | `Coefficient`                                     | 0       | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0 | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 5 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default | What it is                                                                               |
> | ------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10      | seconds                                                                                  |
> | `ManaCost1` to `ManaCost5`                        | 0       | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400     | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`                                      | 0       | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45 | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0       | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450     | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0       | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0       | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500     | world units a second, from 0 to 5000                                                     |
> | `Effect1Level0Amount` to `Effect5Level5Amount`    | 0       | the amounts of its effects 1 to 5 at each level                                          |
> | `Coefficient`, `Coefficient2`                     | 0       | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0 | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`, `CastRadiusSecondary`               | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `Effect1Level0Amount` to `Effect5Level6Amount`    | 0              | the amounts of its effects 1 to 5 at each level                                          |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`, `CastRadiusSecondary`               | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect5Level6Amount`    | 0              | the amounts of its effects 1 to 5 at each level                                          |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`, `CastRadiusSecondary`               | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect5Level6Amount`    | 0              | the amounts of its effects 1 to 5 at each level                                          |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`, `CastRadiusSecondary`               | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect5Level6Amount`    | 0              | the amounts of its effects 1 to 5 at each level                                          |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`, `CastRadiusSecondary`               | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect10Level6Amount`   | 0              | the amounts of its effects 1 to 10 at each level                                         |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CanOnlyCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`†                                       | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`†                                      | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`†, `CastRadiusSecondary`              | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect10Level6Amount`   | 0              | the amounts of its effects 1 to 10 at each level                                         |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CanOnlyCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`\*†                                     | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`\*†                                    | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`\*†, `CastRadiusSecondary`\*†         | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `MaxAmmo`†, `AmmoUsed`†, `AmmoRechargeTime`†      | 0, 1, 0        | charges it holds, charges a cast takes, and seconds to regain one                        |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileMinTravelTime`                            | 0              | the fewest seconds it flies                                                              |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect10Level6Amount`\* | 0              | the amounts of its effects 1 to 10 at each level                                         |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CanOnlyCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`, `AmmoNotAffectedByCDR`, `MissileUnblockable`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`\*†                                     | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`\*†                                    | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`\*†, `CastRadiusSecondary`\*†         | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `MaxAmmo`†, `AmmoUsed`†, `AmmoRechargeTime`†      | 0, 1, 0        | charges it holds, charges a cast takes, and seconds to regain one                        |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `SpellCastTime`, `SpellTotalTime`                 | 0              | the seconds of both, in place of those two where both are above 0                        |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileMinTravelTime`                            | 0              | the fewest seconds it flies                                                              |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect10Level6Amount`\* | 0              | the amounts of its effects 1 to 10 at each level                                         |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CanOnlyCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ApplyAttackDamage`, `ApplyAttackEffect`, `AmmoNotAffectedByCDR`, `MissileUnblockable`.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> In the section `SpellData` of a spell's or an attack's file. A name marked † also stands with a level from 1 to 6 after it, as in `Cooldown3`, and that level's figure is the plain one where no such name is given:
>
> | Name                                              | Default        | What it is                                                                               |
> | ------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
> | `Cooldown`\*†                                     | 10             | seconds                                                                                  |
> | `ManaCost1` to `ManaCost6`                        | 0              | its cost at each level; there is no plain `ManaCost`                                     |
> | `CastRange`\*†                                    | 400            | how far it is cast; 1 or less counts as 1                                                |
> | `CastRadius`\*†, `CastRadiusSecondary`\*†         | 0              | the area it covers                                                                       |
> | `CastConeDistance`, `CastConeAngle`               | 400, 45        | a cone's length and its angle in degrees                                                 |
> | `LineWidth`                                       | 0              | how wide a line is                                                                       |
> | `BounceRadius`                                    | 450            | how far off it finds its next target                                                     |
> | `MaxAmmo`†, `AmmoUsed`†, `AmmoRechargeTime`†      | 0, 1, 0        | charges it holds, charges a cast takes, and seconds to regain one                        |
> | `ChannelDuration`†                                | 0              | seconds it is channelled                                                                 |
> | `StartCooldown`                                   | 0              | seconds before its first cast                                                            |
> | `DelayCastOffsetPercent`, `DelayTotalTimePercent` | 0              | its wind-up lasts 0.5 × (1 + the first) seconds, and the whole cast 2 × (1 + the second) |
> | `SpellCastTime`, `SpellTotalTime`                 | 0              | the seconds of both, in place of those two where both are above 0                        |
> | `MissileSpeed`                                    | 500            | world units a second, from 0 to 5000                                                     |
> | `MissileAccel`                                    | 0              | how much faster it flies each second                                                     |
> | `MissileMinSpeed`, `MissileMaxSpeed`              | `MissileSpeed` | the limits of that                                                                       |
> | `MissileFixedTravelTime`                          | 0              | above 0, how many seconds it flies, whatever the distance                                |
> | `MissileMinTravelTime`                            | 0              | the fewest seconds it flies                                                              |
> | `MissileLifetime`                                 | 0              | seconds it lasts                                                                         |
> | `Effect1Level0Amount` to `Effect10Level6Amount`\* | 0              | the amounts of its effects 1 to 10 at each level                                         |
> | `Coefficient`, `Coefficient2`                     | 0              | the share of ability power, or of another figure, it adds                                |
> | `TargettingType`, `CastType`, `Flags`             | 1, 0, 0        | how it is aimed, what kind of cast it is, and what it can be aimed at                    |
>
> Of `Flags`, a spell with none of 1024, 2048 and 16384 set counts as having all three, and one with none of 4096, 32768, 65536 and 131072 as having the last three.
>
> These are 1 for yes and 0 for no, 0 by default save the first, which is 1: `IsDisabledWhileDead`, `CanOnlyCastWhileDead`, `CanCastWhileDisabled`, `CanOnlyCastWhileDisabled`, `CantCastWhileRooted`, `CannotBeSuppressed`, `CantCancelWhileWindingUp`, `CantCancelWhileChanneling`, `CanMoveWhileChanneling`, `DoesntBreakChannels`, `IsToggleSpell`, `ConsideredAsAutoAttack`, `ApplyAttackDamage`, `ApplyAttackEffect`, `AmmoNotAffectedByCDR`, `MissileUnblockable`.

## Levels and time down

How long a champion stays down, what a level takes and what a kill is worth are
in files of the map's folder, `LEVELS/<map>/`. A client works none of it out for
the server: it shows what the messages say.

`Constants.var` there is text, one `name = value` to a line, and a `;` starts a
comment. Of its names a server uses:

| Name                                             | What it is                                                    |
| ------------------------------------------------ | ------------------------------------------------------------- |
| `ai_StartingGold`                                | the gold a champion starts with                               |
| `ai_AmbientGoldDelay`                            | the match time, in seconds, its gold begins to grow by itself |
| `ai_AmbientGoldInterval`, `ai_AmbientGoldAmount` | how often in seconds it grows from then, and by how much      |
| `ai_ExpRadius2`                                  | how near a champion shares a kill's experience                |
| `sp_RegenRadius`, `sp_RegenTickInterval`         | how near its spawn point heals a champion, and how often      |
| `sp_HealthRegenPercent`, `sp_ManaRegenPercent`   | the share of its greatest health and resource each time gives |

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> A file named for the match's mode as well, such as `ConstantsFIRSTBLOOD.var` or `ExpCurveASCENSION.inibin`, stands in for the plain one whole.

### Time down

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A champion is down for `ai_TimeDeadPerLevel` of `Constants.var`, 4 where it is absent, times its level, in seconds.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `DeathTimes.inibin` gives the seconds a champion is down in its section `TimeDeadPerLevel`, under `Level01`, `Level02` and so on. A level it does not give takes 4 seconds times the level.
>
> From the match time `StartTime` of its section `DeathTimeScaling`, where that is there and above 0, the time grows: it is multiplied by 1 and `PercentIncrease` for each whole `IncrementTime` gone by since, and by `PercentCap` at most.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Where the section `DeathWaveRespawn` has a `WaveRespawnInterval` above 0, champions come back together, each time the match time is a whole number of those intervals.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Where the section `DeathWaveRespawn` has a `WaveRespawnInterval` above 0, as on map 8, the champions of a side that fall close together come back together. A death more than that interval after the last death that opened a wave opens one. Any other takes off its own time the seconds since that death. With an interval of 12 and a time of 26, champions that fall at 100, 105 and 112 all come back at 126, and one that falls at 113 comes back at 139.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> What the champion itself changes of its time down counts last, flat changes before percents, and the percents added together. It counts unless `AllowDeathTimeMods` of the section `DeathTimeSettings` is 0.

### Experience

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `ExpCurve.inibin` of map 1 gives, for every map, the experience each level takes in all, in its section `EXP` under `Level2` to `Level18`. A level L it does not give takes 60 × L × (L − 1).

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `ExpCurve.inibin` gives the experience each level takes in all, in its section `EXP` under `Level2`, `Level3` and so on. A level L it does not give takes 60 × L × (L − 1). The last level is 18.

<!-- holds from 0.8.13.26 up to 1.0.0.119 -->

> **In 0.8.13.26–1.0.0.118**
>
> A champion's death gives experience to the champion that killed it, those that helped, dead or alive, and any other living one of their side within `ai_ExpRadius2` of it. Each gets an even share of the experience between the dead champion's level and the next, or between 17 and 18 for level 18, times 0.35 + 0.4 ÷ max(1, 2 + its own level − the dead champion's level).

<!-- holds from 1.0.0.119 up to 1.0.0.138 -->

> **In 1.0.0.119–1.0.0.137**
>
> A champion's death gives experience to the champion that killed it, those that helped, dead or alive, and any other living one of their side within `ai_ExpRadius2` of it. Each gets an even share of the experience between the dead champion's level and the next, or between 17 and 18 for level 18, times 0.35 + 0.4 ÷ max(1, 2 + its own level − the dead champion's level).

<!-- holds from 1.0.0.138 up to 1.0.0.140 -->

> **In 1.0.0.138–1.0.0.139**
>
> A champion's death gives experience to the champion that killed it, those that helped, dead or alive, and any other living one of their side within `ai_ExpRadius2` of it. Each gets an even share of the experience between the dead champion's level and the next, or between 17 and 18 for level 18, times 0.55 + 0.08 × (the dead champion's level − its own level), and 0.15 at least.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> A champion's death gives experience to the champion that killed it, those that helped, dead or alive, and any other living one of their side within `ai_ExpRadius2` of it. Each gets an even share of the experience between the dead champion's level and the next, or between 17 and 18 for level 18, times `BaseExpMultiple` + `LevelDifferenceExpMultiple` × (the dead champion's level − its own level), and `MinimumExpMultiple` at least. Those are in the section `ExpGrantedOnDeath` of the same file, and 0.55, 0.08 and 0.15 where absent.

### What a level adds

<!-- holds from 0.8.13.26 up to 4.18.0.271 -->

> **In 0.8.13.26–4.17**
>
> A figure of a champion that grows by level is the one its [file](data.md#champions-and-other-units) gives plus the amount per level times its level, so a champion of level 1 has that amount once.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A figure of a champion that grows by level is the one its [file](data.md#champions-and-other-units) gives plus the amount per level times the sum of the factors of every level up to its own. `StatsProgression.inibin` gives the factors, in its section `PerLevelStatsFactor` under `Level1`, `Level2` and so on. A level it does not give takes the factor of the level before, and level 1 takes 1. Without the file, each factor is 1.

## Level scripts

A map's camps, its turrets and its waves of minions are in compiled scripts in
the map's `Scripts` folder, such as `LEVELS/Map1/Scripts/`. Each is Lua 5.1
bytecode in the official format, little-endian, with 4-byte integers, 4-byte
sizes, 4-byte instructions and 8-byte floating-point numbers. The length before
each string is one of those 4-byte sizes.

A script reads no file. It uses the standard `pairs`, and what the server gives
it as globals, under the names below. Numbers are in world units and seconds.

**Camps.** `NeutralMinionSpawn.luaobj` needs two functions as it runs:

- `Make3DPoint(x, y, z)` returns one value that holds the three, y the height;
- `PreloadCharacter(name)` returns nothing.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> Map 12's needs `GetGameMode()` too, which returns the match's mode, the `mode`
> of `VersionSync`.

A server runs the script, calls its `NeutralMinionInit()`, and then reads the
global `NeutralMinionCamps`, a list of camps in the order of their numbers, from

1. Each is a table:

| Field               | What it holds                                                                     |
| ------------------- | --------------------------------------------------------------------------------- |
| `Groups`            | the groups of monsters the camp can hold, each a list of character names          |
| `GroupsChance`      | the chance of each group, in percent                                              |
| `Positions`         | where the monsters stand, the first monster of a group at the first, and so on    |
| `GroupsRespawnTime` | how long after its last monster dies the camp fills again; `RespawnTime` on map 4 |

A place past the last monster has no use, and a camp without a group of monsters
is not on the map. The other camps keep their numbers.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> No field gives the time a camp takes to fill again, which is 60 seconds for
> each, nor a delay before it first fills: there is none.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `GroupDelaySpawnTime` is how long after the camps start the camp first fills,
> and none where it is absent.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> On map 4 every camp first fills as the camps start, whatever that field says.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> `FacePositions` holds, in the same order as `Positions`, a point each monster
> faces toward. One past the last monster has no use.

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> `GroupBuffSide` is the side whose part of the map the camp stands in, where it
> has one.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> `MinimapIcon` is the `icon` of the camp's `CampMarker`. `TimerType` names the
> clock shown for it: a message gives the [name hash](objects.md#name-hashes) of
> that name, or zero where it is empty.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> On map 11 each monster of a group is a list, its character name first. A server
> has no use for the rest of it.
> `SpawnDuration` is the `spawnDuration` of the camp's monsters: as the camp fills
> again, they are created that long before it is due.

[Maps](maps.md#the-camps) says when the camps start.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> **Turrets.** `CreateLevelProps.luaobj` needs the globals `TEAM_ORDER`, 100, and
> `TEAM_CHAOS`, 200. A server runs it and calls its `CreateLevelProps()`, which
> calls the server's `CreateChildTurret(name, character, side, position, lane)`
> once for each turret the map has: the name of its scene object, the character
> whose [figures](#figures-by-name) it takes, its side, its place along the lane,
> and its lane, 0 for the right, 1 for the center and 2 for the left. That function
> returns nothing. A turret of
> the scene that it does not name is not on the map. The lane it gives is the
> turret's, whatever the turret's name says.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> In the mode `TUTORIAL`, on maps 3 and 12, a server calls
> `CreateLevelPropsTutorial()` in its place.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Map 11's `CreateLevelProps.luaobj` needs two more functions: `DoLuaShared(name)`
> runs `DATA/Shared/Scripts/<name>.luaobj`, and
> `SetWorldVar(name, value)` returns nothing.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–4.21**
>
> **Waves.** `LevelScript.luaobj` gives the minions of every map but 8: what each wave holds, when it comes, how the minions grow, and what an inhibitor's fall changes. Besides `pairs` it uses the standard `type`, `math`, `table` and `os`. A server runs it with these functions as globals, then calls those of `OnLevelInit()`, `OnLevelInitServer()` and `OnPostLevelLoad()` that it has, in that order. It runs the scripts of the camps and the turrets too, so it needs their globals as well:
>
> | Function                                                                                                  | What it does                                                                                                                                                              |
> | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | `LoadScriptIntoScript(name)`, `LoadLevelScriptIntoScript(name)`                                           | runs another script, of the map's `Scripts` folder or else of `DATA/Scripts`; a name with folders is a path from the client's own folder, and `.lua` stands for `.luaobj` |
> | `InitTimer(name, seconds, repeats)`                                                                       | calls the script's function `name` once that many seconds of match time have passed, and again each time they pass where `repeats` is true                                |
> | `GetTotalTeamMinionsSpawned()`                                                                            | returns how many minions of the waves are alive                                                                                                                           |
> | `GetGameMode()`                                                                                           | returns the match's mode                                                                                                                                                  |
> | `PreloadCharacter(name)`, `PreloadSpell(name)`, `luaNeutralInitTimer(...)`, `Log(...)`                    | does nothing                                                                                                                                                              |
> | `GetTeamID(object)`, `GetLane(object)`, `GetObjectLaneId(object)`                                         | returns the object's side, and its lane                                                                                                                                   |
> | `IsDampener(object)`, `IsTurretAI(object)`                                                                | returns whether it is an inhibitor, or a turret                                                                                                                           |
> | `GetHQType(object)`                                                                                       | returns 1 for the nexus of side 100, 2 for that of side 200, and 0 for anything else                                                                                      |
> | `GetDampenerType(object)`                                                                                 | returns an inhibitor's side plus its lane, and -1 for anything else                                                                                                       |
> | `GetTurretPosition(turret)`                                                                               | returns its place along the lane                                                                                                                                          |
> | `GetLinkedBarrack(inhibitor)`                                                                             | returns the spawn point of its side and lane                                                                                                                              |
> | `GetHQ(side)`, `GetBarracks(side, lane)`, `GetDampener(side, lane)`, `GetTurret(side, lane, position)`    | returns that building or spawn point, or nil                                                                                                                              |
> | `SetDisableMinionSpawn(barracks, seconds)`                                                                | says how long the inhibitor of that spawn point stays down                                                                                                                |
> | `SetDampenerState(inhibitor, state)`                                                                      | puts an inhibitor down; `DampenerRegenerationState` is a global the server gives any value                                                                                |
> | `SetInvulnerable(object, yes)`, `SetTargetable(object, yes)`, `SetNotTargetableToTeam(object, yes, side)` | says what can be harmed and aimed at                                                                                                                                      |
>
> An object is whatever value the server gives for it. A spawn point is one of the [minion spawn points](maps.md) of the map, a lane is 0 for the right, 1 for the center and 2 for the left, and the sides are 100 and 200.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Map 8's waves come from its [capture points](objectives.md#capture-points-and-score) instead.

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> Map 12's also needs `ApplyPersistentBuffToAllChampions(...)`, which it calls one second into the match to give every champion the effect `HowlingAbyssAura`. A server sends it as an `EffectAdded` of kind 1 from the champion itself, lasting 25000 seconds, with the [package](objects.md#name-hashes) `[level]12`. Each second it gives a champion 0.00313 times its most mana on top of what it recovers.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Map 11's also needs `DoLuaLevel(name)`, which runs a script of the map's `Scripts` folder, and the two functions its `CreateLevelProps.luaobj` needs. It loads `BBLuaConversionLibrary` from `DATA/BuildingBlocks`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–4.21**
>
> The first wave comes at the match time in the script's global `INITIAL_TIME_TO_SPAWN`, in seconds, and a map where that is below 0 has no waves. As a wave comes, a server calls `GetMinionSpawnInfo(lane, wave, 0, side, call)` for each spawn point: the first wave is number 1, and `call` is the same for all the spawn points of a wave and 1 more for each wave. A timer due at the same moment goes first. What it returns gives the wave, and the next wave comes `WaveSpawnRate` milliseconds later. The first minion leaves at once, and each other `SingleMinionSpawnDelay` milliseconds after the one before.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 4.5.0.260 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–4.4**
>
> `GetMinionSpawnInfo` returns one table, with both those times and, for each sort of minion, `NumOfMeleeMinionsPerWave` of them, each the character `MeleeMinionName`, with `MeleeHPBonus` and `MeleeDamageBonus` more health and damage than its own file gives, and worth `MeleeExpGiven` and `MeleeGoldGiven`. `ExperienceRadius` is how near is near.

<!-- holds from 1.0.0.25 up to 4.5.0.260 -->

> **In 1.0.0.25–4.4**
>
> `MeleeMinionArmor` and `MeleeMinionMagicResistance` are added to its armour and spell resistance.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> The other sorts have the same fields, with `Archer` and `Caster` in place of `Melee`. `Caster` is the rider, and there are no super minions.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> The other sorts have the same fields, with `Archer`, `Caster` and `Super` in place of `Melee`. `Archer` is the caster, and `Caster` the siege minion.

<!-- holds from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 3.13, 4.4**
>
> The other sorts have the same fields, with `Caster`, `Cannon` and `Super` in place of `Melee`. `Cannon` is the siege minion.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> `GetInitSpawnInfo(lane, side)` returns a table with both those times, `WaveSpawnRate` and `SingleMinionSpawnDelay`. `GetMinionSpawnInfo` returns a table whose `MinionInfoTable` has an entry for each sort of minion, `Melee`, `Caster`, `Cannon` and `Super`, where `Cannon` is the siege minion. In an entry:
>
> | Field                      | What it holds                                                  |
> | -------------------------- | -------------------------------------------------------------- |
> | `NumPerWave`               | how many the wave has                                          |
> | `MinionName`               | their character                                                |
> | `HPBonus`, `DamageBonus`   | the health and damage added to what the character's file gives |
> | `Armor`, `MagicResistance` | the armour and spell resistance added to it                    |
> | `ExpGiven`, `GoldGiven`    | what one is worth                                              |
> | `LocalGoldGiven`           | the gold for those near its death                              |
>
> `ExperienceRadius` and `GoldRadius`, beside `MinionInfoTable`, are how near is near.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 3.14.0.700 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–3.13**
>
> The minions of a wave leave in the order melee, caster, siege, super.

<!-- holds from 3.14.0.700 up to 5.1.0.0 -->

> **In 3.14–4.21**
>
> The minions of a wave leave in the order super, melee, siege, caster.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–4.17, 4.20–4.21**
>
> Each minion is a `SpawnFromBarracks` with its [kind](units.md#kinds-of-minion) and the wave's number. Its `healthBonus` and `damageBonus` are those of the script without their fraction.

<!-- holds from 3.14.0.700 up to 5.1.0.0 -->

> **In 3.14–4.21**
>
> Its `level` is the average level of the match's champions, rounded down.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–4.21**
>
> As an inhibitor falls, a server calls `HandleDestroyedObject(inhibitor)`, and the script says with `SetDisableMinionSpawn` how long it stays down. As it comes back, a server calls `BarrackReactiveEvent(side, lane)` with the inhibitor's own. The waves the script gives in between are the changed ones.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> Where the script has `DisableSuperMinions(side, lane)`, a server calls it two waves' time before the inhibitor comes back.

## The ground grid

A grid file, `.aimesh_ngrid`, divides the ground a map covers into square cells
and says of each whether a unit can stand on it. Every number is little-endian.
Cells, and height samples, run along x first and then along z, from the lowest
corner.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> | Part                                               | Size                |
> | -------------------------------------------------- | ------------------- |
> | The lowest corner of the ground it covers: x, y, z | three 32-bit floats |
> | The highest corner: x, y, z                        | three 32-bit floats |
> | The side of a cell                                 | a 32-bit float      |
> | The cells                                          | 28 bytes each       |
> | How many height samples along x, then along z      | two of 32 bits      |
> | The step between samples along x, then along z     | two 32-bit floats   |
> | The height samples                                 | a 32-bit float each |
>
> The file does not count the cells: along x, and along z, there are as many as the
> length covered divided by the side of a cell, the fraction dropped, and one more.
>
> A cell holds its height as a 32-bit float at byte 0 and its flags in byte 21.

<!-- holds from 0.9.25.24 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.86**
>
> The file is of version 2:
>
> | Part                                               | Size                |
> | -------------------------------------------------- | ------------------- |
> | Its version                                        | 8 bits              |
> | The lowest corner of the ground it covers: x, y, z | three 32-bit floats |
> | The highest corner: x, y, z                        | three 32-bit floats |
> | The side of a cell                                 | a 32-bit float      |
> | The cells                                          | 56 bytes each       |
> | How many height samples along x, then along z      | two of 32 bits      |
> | The step between samples along x, then along z     | two 32-bit floats   |
> | The height samples                                 | a 32-bit float each |
> | Distances a server can ignore                      | 3243600 bytes       |
>
> The file does not count the cells: along x, and along z, there are as many as the
> length covered divided by the side of a cell, the fraction dropped, and one more.
>
> A cell holds its height as a 32-bit float at byte 0 and its flags in byte 49.

<!-- holds from 1.0.0.96 up to 1.0.0.111 -->

> **In 1.0.0.96–1.0.0.110**
>
> The file is of version 2:
>
> | Part                                               | Size                |
> | -------------------------------------------------- | ------------------- |
> | Its version                                        | 8 bits              |
> | The lowest corner of the ground it covers: x, y, z | three 32-bit floats |
> | The highest corner: x, y, z                        | three 32-bit floats |
> | The side of a cell                                 | a 32-bit float      |
> | How many cells along x, then along z               | two of 32 bits      |
> | The cells                                          | 56 bytes each       |
> | How many height samples along x, then along z      | two of 32 bits      |
> | The step between samples along x, then along z     | two 32-bit floats   |
> | The height samples                                 | a 32-bit float each |
> | Distances a server can ignore                      | 3243600 bytes       |
>
> A cell holds its height as a 32-bit float at byte 0 and its flags in byte 49.

<!-- holds from 1.0.0.126 up to 4.17.0.233 -->

> **In 1.0.0.126–4.16**
>
> A file of version 2 or 3 gives:
>
> | Part                                               | Size                |
> | -------------------------------------------------- | ------------------- |
> | Its version                                        | 8 bits              |
> | Marks a server can ignore, but not in version 2    | 16 bits             |
> | The lowest corner of the ground it covers: x, y, z | three 32-bit floats |
> | The highest corner: x, y, z                        | three 32-bit floats |
> | The side of a cell                                 | a 32-bit float      |
> | How many cells along x, then along z               | two of 32 bits      |
> | The cells                                          | 56 bytes each       |
> | How many height samples along x, then along z      | two of 32 bits      |
> | The step between samples along x, then along z     | two 32-bit floats   |
> | The height samples                                 | a 32-bit float each |
> | Distances a server can ignore                      | 3243600 bytes       |
>
> A cell holds its height as a 32-bit float at byte 0 and its flags in 16 bits at byte 50.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> The file is of version 2, 3 or 5:
>
> | Part                                               | Size                                  |
> | -------------------------------------------------- | ------------------------------------- |
> | Its version                                        | 8 bits                                |
> | Marks a server can ignore, but not in version 2    | 16 bits                               |
> | The lowest corner of the ground it covers: x, y, z | three 32-bit floats                   |
> | The highest corner: x, y, z                        | three 32-bit floats                   |
> | The side of a cell                                 | a 32-bit float                        |
> | How many cells along x, then along z               | two of 32 bits                        |
> | The cells                                          | 56 bytes each                         |
> | Values a server can ignore, in version 5 alone     | 16 bits for each cell, then 528 bytes |
> | How many height samples along x, then along z      | two of 32 bits                        |
> | The step between samples along x, then along z     | two 32-bit floats                     |
> | The height samples                                 | a 32-bit float each                   |
> | Distances a server can ignore                      | 3243600 bytes                         |
>
> A cell holds its height as a 32-bit float at byte 0 and its flags in 16 bits at byte 50.

A cell's other bytes are the client's own working values. These are its flags:

| Flag | Meaning                               |
| ---- | ------------------------------------- |
| 1    | brush                                 |
| 2    | not walkable, and sight does not pass |

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> Flag 64 on a cell that is not walkable lets sight pass over it.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> So does flag 256.

A point is in the cell found by taking the lowest corner from it, dividing by the
side of a cell and dropping the fraction; a point off the grid is in the nearest
cell at its edge. The height of the ground at a point is found the same way among
the height samples, blending the four around it by how near each is, and is 0
off the ground the grid covers.

Brush cells that touch, corners included, are one patch, and sight from outside a
patch stops at it.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> Flags 1024 and 2048 stand in place of 2: Order alone can walk on a cell with 1024, and Chaos alone on one with 2048. No map a client ships has either.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A client closes the ground around each inhibitor, nexus and turret: units cannot
> walk on the cells whose centers are near it, but sight passes over them. For an
> inhibitor or a nexus, near is within the `PathfindingCollisionRadius` its
> section of the map's `CFG/ObjectCFG.cfg` gives, or 0.95 times its
> `SelectionRadius` there where that is missing or below 0.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> For a turret, near is within 140 world units.

<!-- holds from 3.10.0.237 up to 4.18.0.271 -->

> **In 3.10–4.17**
>
> The grid files do not mark this ground.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Map 11's grid file marks ground under buildings as closed already; the other maps' files do not.
>
> Only the turrets a map holds close ground, `CreateTurret`'s among them. One made
> with `SpawnTurret` closes none.

<!-- holds from 3.10.0.237 up to 3.14.0.700, from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.10–3.13, 4.17–4.21**
>
> A client does not open that ground again when the building falls.

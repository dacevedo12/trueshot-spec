# The client's data

What a server needs that no message carries, and takes from the files a client
installs. A server SHOULD take its figures from these files: a client draws a
match from them, and figures from elsewhere disagree with what it shows.

## What a server reads

- **The buildings of a map**: the names a client knows its turrets, inhibitors
  and nexuses by, from which [Objects and identifiers](objects.md) works out
  the identifier of each.
- **The spawn points**: where each side's champions begin.
- **The ground**: the grid a map's units walk on, which a server needs to find
  paths, and from which a compact path takes its origin (see
  [Movement](movement.md)).
- **The figures**: each champion's base statistics, each item's price and what
  it is built from, and each spell's cooldowns, costs and ranges, which a server
  states through [replication](replication.md) and `SpellCast`.

A client installs its files under one root, with the paths below; an install
that packs them into archives keeps the same paths inside.

**Buildings.** `LEVELS/Map1/Scene/room.dsc` lists a map's scene objects, one
line each: a file name and a quality number. Each object's own file sits beside
it and gives its name.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 0.9.25.24 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.86**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client creates no object from a name holding `_Destroyed`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client creates no object from a name holding `_Destroyed`.

On map 1 the names run `Turret_T<side>_<lane>_<number>` for a lane turret,
`Barracks_T<side>_<lane>1` for an inhibitor and `HQ_T<side>` for a nexus, side 1
for Order and 2 for Chaos and lanes `L`, `C` and `R`, with a shrine turret for
each side; the numbers differ between the sides, and a server MUST take the
names from the files.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A word a name holds anywhere says what the object is, not only its opening,
> the first match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> A word a name holds anywhere says what the object is, not only its opening, the first match winning: a minion spawner's `Spawn_Barracks` is tested before `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a turret.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A word a name holds anywhere says what the object is, not only its opening,
> the first match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Where `room.dsc` lists an object as a `.sco` and a binary `.SCB` of the same
> name exists, a client reads that instead, which holds its name within it; only
> a `.sco` gives its name on its `Name=` line.
>
> A name holding `_FB` still makes an object, though not one of the kind its
> other words name.

<!-- holds from 0.9.25.24 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.86**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client creates no object from a name holding `_FB` either.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> `room.dsc` lists each object as a `.sco`. The marker of the level's size,
> `__LevelSize_`, is a text `.sco` giving its name on a `Name=` line; every other
> object's file is a binary `.SCB`, holding its name within it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A word an object's path as `room.dsc` lists it holds anywhere, matched with
> its case, says what the object is, not the name its file gives, the first
> match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret. A path holding `AIPath`, `_Destroyed` or `_FB` makes no object.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A word a name holds anywhere says what the object is, not only its opening,
> the first match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks for the binary `.SCB` form of each `.sco` that `room.dsc` lists,
> and an `.SCB` holds its name within it rather than on a `Name=` line.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A word an object's path as `room.dsc` lists it holds anywhere, matched with
> its case, says what the object is, not the name its file gives, the first
> match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret. A path holding `_Destroyed` or `_FB` makes no object.

<!-- holds from 1.0.0.140 up to 1.0.0.151 -->

> **In 1.0.0.140–1.0.0.150**
>
> A word a name holds anywhere says what the object is, not only its opening,
> the first match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Where `room.dsc` lists an object as a `.sco` and a binary `.SCB` of the same
> name exists, a client reads that instead, which holds its name within it; only
> a `.sco` gives its name on its `Name=` line.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `room.dsc` lists each object as a `.sco`. Where a binary `.SCB` of the same
> name exists, a client reads that instead, which holds its name within it;
> only a `.sco` gives its name on its `Name=` line.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `room.dsc` lists each object as a `.sco`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A word an object's path as `room.dsc` lists it holds anywhere, matched with
> its case, says what the object is, not the name its file gives, the first
> match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret. A path holding `AIPath` makes no object.
>
> `room.dsc` lists each object as a `.sco`. Where a binary `.SCB` of the same
> name exists, a client reads that instead, which holds its name within it; only
> a `.sco` gives its name on its `Name=` line.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A word an object's path as `room.dsc` lists it holds anywhere, matched with its case, says what the object is, not the name its file gives, the first match winning: a minion spawner's `Spawn_Barracks` is tested before `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a turret. A path holding `AIPath` makes no object.
>
> `room.dsc` lists each object as a `.sco`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A word an object's path as `room.dsc` lists it holds anywhere, matched with
> its case, says what the object is, not the name its file gives, the first
> match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret. A path holding `AIPath` makes no object.
>
> `room.dsc` lists each object as a `.sco`. Where a binary `.SCB` of the same
> name exists, a client reads that instead, which holds its name within it; only
> a `.sco` gives its name on its `Name=` line.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Each object's file is `.sco` as text or `.SCB` as binary, and gives its name
> on its `Name=` line.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A word a name holds anywhere says what the object is, not only its opening,
> the first match winning: a minion spawner's `Spawn_Barracks` is tested before
> `Barracks`, which makes an inhibitor, and `HQ_` makes a nexus and `Turret` a
> turret.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Each object's file is `.sco` as text, giving its name on its `Name=` line, or
> `.SCB` as binary, holding its name in its header. Where both exist, a client
> reads the `.SCB`, and the `.sco` only where there is no `.SCB`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client creates no object the map's object list below already holds.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client creates no object the map's object list below already holds.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Each object's file is `.sco` as text, giving its name on its `Name=` line,
> or `.SCB` as binary, holding its name in its header. Where both exist, a
> client reads the `.SCB`, and the `.sco` only where there is no `.SCB`.
>
> A word anywhere in the path of an object's file, case included, says what the
> object is, the first of these to match winning: `Spawn_Barracks`,
> `__Spawn_`, `__LevelSize_`, `Barracks`, `__ANIMS_`, `HQ_`, `Turret`,
> `Shop`, `Lake`, `__NAV_`, `Info`, `LevelProp_brush` and `LevelProp`.
> `Barracks` makes an inhibitor, `HQ_` a nexus and `Turret` a turret.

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

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A champion begins at its side's spawn point moved by an offset from
> `DATA/Characters/HeroSpawnOffsets.inibin`, read from the section `Order<n>`
> or
> `Chaos<n>` under the keys `Pos<i>` and `Facing<i>`, where i is one more than
> `CreateChampion`'s spawn index. A spawn index of 6 or more begins the
> champion
> on the spawn point itself.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A spawn index of 6 or more begins the champion on the spawn point itself.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> In the section's name, n is how many players and bots the side has.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> In the section's name, n is the count of the side's seats taken plus the count
> `SpawnStart` carries for that side, the same n picking both the position and
> the facing. A champion begun on the spawn point itself faces along +X.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A champion begun on the spawn point itself faces along +X.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> In the section's name, n is how many players and bots the side has.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> In the section's name, n is how many players and bots the side has.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> In the section's name, n is how many players and bots the side has. A
> champion begun on the spawn point itself faces along +X.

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

**The ground.** A client walks units on `LEVELS/Map1/AIPath.aimesh_ngrid`, a
binary grid. Its layout is unspecified.

<!-- holds from 0.8.13.26 up to 3.11.0.306 -->

> **In 0.8.13.26–3.10**
>
> No setting of the mode chooses the grid.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> No setting of the mode chooses the grid.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The grid's name is the one the mode's navigation setting gives.

**The figures.** Each is an inibin file: a champion's base statistics in
`DATA/Characters/<Champion>/<Champion>.inibin`; an item, its price among its
figures, in `DATA/Items/<id>.inibin`; and summoner, item and shared spells in
`DATA/Spells/<Spell>.inibin`.

<!-- holds from 0.8.13.26 up to 1.0.0.97 -->

> **In 0.8.13.26–1.0.0.96**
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

<!-- holds from 1.0.0.126 up to 4.18.0.271 -->

> **In 1.0.0.126–4.17**
>
> Map 1 adds `LEVELS/Map1/Items.inibin` to the items, and figures for a whole
> mode are in `DATA/Globals/`, such as `CLASSIC_Stats.inibin` and
> `HealthGain.inibin`.

<!-- holds from 1.0.0.126 up to 1.0.0.141 -->

> **In 1.0.0.126–1.0.0.140**
>
> A champion's spells and attacks are in `DATA/Spells/<Spell>.inibin` with all
> other spells.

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

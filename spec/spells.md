# Spells

Casting, levelling spells, cooldowns, and the missiles casts send out.

## Casting

A client asks to cast from one of its champion's slots with `CastSpell`, at a point or at a unit.

<!-- holds from 0.8.13.26 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110–1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150–3.13, 4.4–4.17, 4.20–4.21**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send.

<!-- holds from 0.8.13.26 up to 1.0.0.147 -->

> **In 0.8.13.26–1.0.0.146**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. `SpellCooldown` sets anew how long until the slot is ready. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.147 up to 3.8.0.226 -->

> **In 1.0.0.147–3.7**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. `SpellCooldown` sets anew how long until the slot is ready.

<!-- holds from 3.8.0.226 up to 5.1.0.0 -->

> **In 3.8–4.21**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. `SpellCooldown` sets anew how long until the slot is ready, and `SpellCharges`, for a spell with uses, how many are left.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> The casting's own `cooldown` starts the slot's cooldown, so a server need send no `SpellCooldown` with a cast. It sends one to end a cooldown early, with zero left, to shorten or lengthen one, or to start the cooldown of a spell whose casting carried zero.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A cooldown running in a slot ends where one of these reaches the slot:
> `ItemAdded` with a count above zero, `InventorySlot`, or `SpellNameChanged`.
> That is so even where the slot already holds the same spell or item. The slot
> is then ready, unless the client's data gives the spell put there an initial
> cooldown. `SpellInSlot` ends it only where the spell is another. While a
> champion casts, the client whose player plays it ignores a `SpellInSlot` for
> the slot that player last picked a spell from. A server that wants the
> cooldown to run on MUST send `SpellCooldown` after any of these messages.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> A cooldown running in a slot ends where one of these reaches the slot:
> `ItemAdded` with a count above zero, `InventorySlot`, or `SpellNameChanged`.
> `SpellInSlot` ends it only where the spell is another. While a champion casts,
> the client whose player plays it ignores a `SpellInSlot` for the slot that
> player last picked a spell from. A server that wants the cooldown to run on
> MUST send `SpellCooldown` after any of these messages.

<!-- holds from 3.8.0.226 up to 3.9.0.491, from 3.10.0.237 up to 3.11.0.306, from 3.12.0.251 up to 3.13.0.399, from 4.4.0.1858 up to 4.5.0.260, from 4.9.0.239 up to 4.10.0.369, from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.8, 3.10, 3.12, 4.4, 4.9, 4.17–4.21**
>
> A cooldown running in a slot ends where one of these reaches the slot:
> `ItemAdded` with a count above zero, `InventorySlot`, or a `SpellSlotChanged`
> that changes its `name`. That is so even where the slot already holds the same
> spell or item. The slot is then ready, unless the client's data gives the
> spell put there an initial cooldown. `SpellInSlot` ends it only where the
> spell is another. While a champion casts, the client whose player plays it
> ignores a `SpellInSlot` for the slot that player last picked a spell from. A
> server that wants the cooldown to run on MUST send `SpellCooldown` after any
> of these messages.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.147 up to 1.0.0.148, from 3.8.0.226 up to 3.9.0.491, from 3.10.0.237 up to 3.11.0.306, from 3.12.0.251 up to 3.13.0.399, from 4.4.0.1858 up to 4.5.0.260, from 4.9.0.239 up to 4.10.0.369, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.140, 1.0.0.147, 3.8, 3.10, 3.12, 4.4, 4.9, 4.17–4.21**
>
> A spell that `SpellInSlot` changes starts at level 1, so where its rank is another, a server MUST send `SpellUpgraded` after it.

<!-- holds from 3.8.0.226 up to 3.9.0.491, from 4.9.0.239 up to 4.10.0.369, from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.8, 4.9, 4.17–4.21**
>
> `Loadout` ends the cooldowns of the summoner spells too, so a server MUST send
> their `SpellCooldown` after it.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.96 up to 1.0.0.127,
     from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.96–1.0.0.126, 1.0.0.140, 3.10, 4.4–4.17, 4.20–4.21**
>
> One of the values [replication](replication.md) carries for a champion says
> which slots a client lets its player cast from at all.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 0.9.25.36 up to 1.0.0.25,
     from 1.0.0.61 up to 1.0.0.96, from 1.0.0.127 up to 1.0.0.140,
     from 1.0.0.141 up to 3.10.0.237, from 3.11.0.306 up to 4.4.0.1858,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.95, 1.0.0.127–1.0.0.139, 1.0.0.141–3.9, 3.11–4.3, 4.18–4.19**
>
> One of a champion's values says which slots a client lets its player cast from
> at all.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 1.0.0.110, 1.0.0.126–3.13, 4.4, 4.17–4.21**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client fails on a casting record whose length disagrees with its count of
> targets, and a server MUST NOT send one.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> A client fails on a casting record whose length disagrees with its count of
> targets. A server MUST NOT send one.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client fails on a casting record whose `size` differs from the bytes it takes, and a server MUST NOT send one.

<!-- holds from 1.0.0.126 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.126–3.13, 4.4, 4.17–4.21**
>
> The casting record names the spell by the hash of its name, and a client
> casts
> nothing for a spell it has not loaded.

<!-- holds from 3.14.0.700 up to 4.4.0.1858,
     from 4.5.0.260 up to 4.17.0.233 -->

> **In 3.14–4.3, 4.5–4.16**
>
> The casting record names the spell by the hash of its name.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> `SpellCastAnswer` is both the answer to the client that asked and what every client sees of the cast; there is nothing else to send it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client applies the cost and the cooldown only where the record names the caster. As the cast lets go, a client starts the slot's cooldown from the record, where that is longer than what remains, shows the record's cost as spent, and launches the record's missile itself. The caster's mana changes only as replication states it. A cast the client takes also places the caster at the record's launch point, unless the record's `overrideCastPosition` is set, so a server sends where the caster stands. A client lets its player cast from a slot only where the spell in it has a level above zero, its castable bit is set, it is off cooldown, its cost is within the champion's mana, and the champion's action state allows casting.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `ItemAdded` puts the item's spell in its slot at level 1, and `Loadout` both summoner spells at level 1. The castable bit of each starts clear, and a server sets it.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client applies the cost and the cooldown only where the record names the caster. As the cast lets go, a client starts the slot's cooldown from the record, where that is longer than what remains, shows the record's cost as spent, and launches the record's missile itself. It shows none for a basic attack, nor where the slot's spell is toggled on at that moment. The caster's mana changes only as replication states it. A cast the client takes also places the caster at the record's launch point, unless the record's `overrideCastPosition` is set, so a server sends where the caster stands. A client lets its player cast from a slot only where the spell in it has a level above zero, its castable bit is set, it is off cooldown, its cost is within the champion's mana, and the champion's action state allows casting.
>
> A record whose sync id the client takes places the caster even where its size
> is wrong or its spell is not loaded, though nothing is cast. The caster jumps
> to the launch point only where it stands more than 400 units from it, and
> otherwise moves there.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A spell in slots 45 to 63 needs no level. Some spells' own data has a client start no cooldown for them.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 4.18.0.271,
     from 4.20.0.315 up to 4.21.0.379 -->

> **In 1.0.0.140, 1.0.0.150–4.17, 4.20**
>
> A spell of the kind held down and then let go charges until its key is let go,
> where the flags of its `SpellCastAnswer` are clear. While it charges, a client
> sends `SpellCharge` with the cursor's position, and once more as the charge
> ends.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A spell of the kind held down and then let go charges until its key is let go,
> where `endCharge` in its `SpellCastAnswer` is clear. While it charges, a client
> sends `SpellCharge` with the cursor's position, and once more as the charge
> ends.

<!-- holds from 1.0.0.141 up to 1.0.0.150, from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.141–1.0.0.149, 4.18–4.19**
>
> A spell of the kind held down and then let go charges until its key is let go,
> where the flags of its `SpellCastAnswer` are clear.

<!-- holds from 0.8.13.26 up to 1.0.0.126 -->

> **In 0.8.13.26–1.0.0.125**
>
> A server sets which spells a unit casts by itself with `Autocast`.

<!-- holds from 1.0.0.126 up to 4.18.0.271 -->

> **In 1.0.0.126–4.17**
>
> A server ends a spell's aiming on a client with `CancelTargeting`, and sets which spells a unit casts by itself with `Autocast`.

<!-- holds from 4.18.0.271 up to 5.1.0.0 -->

> **In 4.18–4.21**
>
> A server ends a spell's aiming on a client with `CancelTargeting`, shows and takes away a spell's targeter on a client's own champion with `SpellTargeterShown` and `SpellTargeterHidden`, and sets which spells a unit casts by itself with `Autocast`.

## Levelling

A client asks to put a point into a spell with `UpgradeSpell`.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A server answers one with `evolve` set through `Replication`, not `SpellUpgraded`: it lowers the champion's count of points held for evolving, and sets bit n of the value that says which spells have evolved, for the spell in slot n.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> `InventorySnapshot` puts each item's spell in its slot at level 1, as `ItemAdded` does.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.4, 4.20**
>
> `InventorySnapshot` leaves the item slots above 8 as they were.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> `InventorySnapshot` empties item slots 0 to 8, then fills the ones it names, and leaves those above 8 as they were.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141,
     from 1.0.0.150 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150–3.6, 3.10, 3.13, 4.4**
>
> A server answers with `SpellUpgraded`, which carries the new level.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A server answers with `SpellUpgraded`, which carries the new level; `SpellLevel` sets a level outright.

<!-- holds from 0.8.13.26 up to 3.14.0.700, from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–3.13, 4.17–4.21**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.117 up to 5.1.0.0 -->

> **In 1.0.0.117–4.21**
>
> A champion starts at level 1 with one point to spend, and no `LevelUp` states it.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141,
     from 3.13.0.399 up to 3.14.0.700 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 3.13**
>
> A client shows the new level `SpellUpgraded` carries.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141, from 1.0.0.150 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74–1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150–3.6, 3.10, 3.13–4.21**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client also sends `UpgradeSpell` as its player types a command for it,
> whatever the spell's level and the points left.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 3.10, 3.13, 4.4–4.21**
>
> A client asks only where the champion has a point to spend, is of the level the slot requires, and the spell is below its highest level.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> A request a server never answers leaves the level as it was and the point spent, until the next `SpellUpgraded` or `LevelUp`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client also sends `UpgradeSpell` for a point of a separate kind the champion
> holds, and spends no spell point for it.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> ## What a slot holds
>
> What a spell slot holds, and how it changes.

<!-- holds from 0.9.22.14 up to 0.9.25.36 -->

> **In 0.9.22.14–0.9.25.35**
>
> `SpellTargetingChanged` changes one thing about a spell already in a slot.

<!-- holds from 0.9.25.36 up to 1.0.0.117 -->

> **In 0.9.25.36–1.0.0.116**
>
> `SpellTargetingChanged` and `SpellNameChanged` each change one thing about a spell already in a slot.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> `SpellTargetingChanged`, `SpellNameChanged` and `SpellIconChanged` each change one thing about a spell already in a slot.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> `SpellInSlot` puts a spell in a slot.

<!-- holds from 1.0.0.119 up to 1.0.0.135, from 1.0.0.138 up to 1.0.0.150 -->

> **In 1.0.0.119–1.0.0.134, 1.0.0.138–1.0.0.149**
>
> `SpellTargetingChanged`, `SpellNameChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot.

<!-- holds from 1.0.0.135 up to 1.0.0.138 -->

> **In 1.0.0.135–1.0.0.137**
>
> `SpellTargetingChanged`, `SpellNameChanged`, `SpellRangeChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from.

<!-- holds from 0.9.25.21 up to 3.7.0.328 -->

> **In 0.9.25.21–3.6**
>
> `SpellNumbers` fills in the numbers a client shows for a unit's spells.

<!-- holds from 3.7.0.328 up to 3.9.0.491 -->

> **In 3.7–3.8**
>
> `SpellNumbers` fills in the numbers a client shows for a unit's spells, and `SpellCostChanged` changes what a spell costs.

<!-- holds from 3.9.0.491 up to 3.13.0.399 -->

> **In 3.9–3.12**
>
> `SpellNumbers` fills in the numbers a client shows for a unit's spells, and `SpellCostChanged` changes what a spell costs. A server can also draw rings around its player's cursor with `CursorRings`.

<!-- holds from 4.18.0.271 up to 5.1.0.0 -->

> **In 4.18–4.21**
>
> `SpellSlotChangedForOwner` changes a slot as `SpellSlotChanged` does, for the owner's client alone.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> `SpellToggled` turns a spell on or off, `SpellNumbers` fills in the numbers a client shows for a unit's spells, and `SpellCostChanged` changes what a spell costs. A server can also draw rings around its player's cursor with `CursorRings`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client ignores a `SpellInSlot` naming a marker.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A marker has no slots.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A server MUST NOT send `SpellInSlot` naming a marker: a client fails on it, whatever the slot.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.96, 1.0.0.110**
>
> A server MUST NOT set `summonerSlots` in `SpellNameChanged` or
> `SpellTargetingChanged` for a unit with no summoner slots: a client fails on
> it.

## Missiles

A missile is named by its own id.

<!-- holds from 0.8.13.26 up to 0.9.22.16 -->

> **In 0.8.13.26–0.9.22.15**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it. A server is rid of a missile with `DestroyMissile`. A server can name in advance the units a chain missile will strike with `ChainTargets`.

<!-- holds from 0.9.22.16 up to 1.0.0.140 -->

> **In 0.9.22.16–1.0.0.139**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it. A server says what a missile struck with `MissileHits`, and is rid of it with `DestroyMissile`. A server can name in advance the units a chain missile will strike with `ChainTargets`.

<!-- holds from 1.0.0.140 up to 1.0.0.154 -->

> **In 1.0.0.140–1.0.0.153**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it. A server changes what a missile flies at with `MissileRetarget`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A server can name in advance the units a chain missile will strike with `ChainTargets`. `MissileCourse` sets where a missile starts and how fast it flies, and restarts its flight.

<!-- holds from 1.0.0.154 up to 3.9.0.491 -->

> **In 1.0.0.154–3.8**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it; `MissileLaunched` says the missile a swing or a cast prepared has left the unit. A server changes what a missile flies at with `MissileRetarget`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A server can name in advance the units a chain missile will strike with `ChainTargets`. `MissileCourse` sets where a missile starts and how fast it flies, and restarts its flight.

<!-- holds from 3.9.0.491 up to 3.14.0.700 -->

> **In 3.9–3.13**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it; `MissileLaunched` says the missile a swing or a cast prepared has left the unit. A server changes what a missile flies at with `MissileRetarget` and how fast with `MissileSpeed`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A server can name in advance the units a chain missile will strike with `ChainTargets`. `MissileCourse` sets where a missile starts and how fast it flies, and restarts its flight.

<!-- holds from 3.14.0.700 up to 5.1.0.0 -->

> **In 3.14–4.21**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it; `MissileLaunched` says the missile a swing or a cast prepared has left the unit. A server changes what a missile flies at with `MissileRetarget` and how fast with `MissileSpeed`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A missile that bounces from unit to unit does so with `BounceMissile`, and a server can name in advance the units a chain missile will strike with `ChainTargets`.

<!-- holds from 1.0.0.117 up to 5.1.0.0 -->

> **In 1.0.0.117–4.21**
>
> A casting that throws a missile gives it its id, as `missile` in the record. A
> server MUST give an id no object holds, and not zero. Where a `MissileState`
> makes a missile, a server MUST give its header and its record the same id.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A casting from slots 43 to 59 that is no attack and has `how.forced` clear lets go as it arrives, with no wind-up.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.126, 4.4**
>
> A client throws no missile for a casting whose `elapsed` covers its whole wind-up.

<!-- holds from 1.0.0.110 up to 3.11.0.306 -->

> **In 1.0.0.110–3.10**
>
> Where one casting throws a missile at each of several targets, all of them take the id its record gives, and a later message naming that id reaches only the last.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> A server gives every casting a `missile` id that no object holds and that is
> not zero, whether or not it throws a missile.

<!-- holds from 3.04.0.78 up to 5.1.0.0 -->

> **In 3.04–4.21**
>
> `SpellCastAnswer` prepares the missile, and a server sends `MissileLaunched`
> as it leaves the caster. For a missile that flies at a point, a server sends
> `MissileHits` for the units it strikes, and no `DestroyMissile` with it where
> the missile flies on. One that strikes nothing ends by itself at the end of
> its path.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> Where the strike ends a missile that flies at a point, a server MUST send `MissileHits` before `DestroyMissile`: a client can show no strike for a missile it has been told to destroy.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.20–4.21**
>
> A client launches the missile of a swing or a cast by itself as the wind-up ends. A `MissileLaunched` that comes during the wind-up launches it at once; one that comes after the launch, or before the `Attack` or `SpellCastAnswer` that names the missile, does nothing.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client flies a missile on its own and ends it as it reaches the unit it was sent at, or the end of its path. `MissileHits` plays the strike on each unit it lists, and ends nothing; `DestroyMissile` ends the missile without a strike.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A client flies a missile on its own and ends it as it reaches the unit it was sent at, or the end of its path. It ends one whose caster it does not hold. `MissileHits` plays the strike on each unit it lists, for a missile that flies straight or circles, and ends nothing; `DestroyMissile` ends the missile without a strike.

<!-- holds from 4.17.0.233 up to 4.21.0.379 -->

> **In 4.17–4.20**
>
> A missile that circles ends as the lifetime in its data runs out. Where the data gives none, it ends on `DestroyMissile`, as it has hit as many units as its data allows, or as something that blocks missiles stops it.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A missile ends as the lifetime in its data runs out. Where the data gives none, it ends on `DestroyMissile`, as it has hit as many units as its data allows at the spell's level, or as it meets terrain where its data has terrain stop it.

<!-- holds from 3.14.0.700 up to 4.11.0.386 -->

> **In 3.14–4.10**
>
> `MissileCourse` sets where a missile starts and how fast it flies, and restarts its flight.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client sends no `MissileReport`.

<!-- holds from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 3.7.0.328,
     from 3.10.0.237 up to 4.5.0.260 -->

> **In 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126–1.0.0.132, 1.0.0.140, 1.0.0.150–3.6, 3.10–4.4**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.61 up to 1.0.0.74, from 1.0.0.82 up to 1.0.0.86,
     from 1.0.0.87 up to 1.0.0.96, from 1.0.0.97 up to 1.0.0.110,
     from 1.0.0.111 up to 1.0.0.126, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 3.7.0.328 up to 3.10.0.237,
     from 4.5.0.260 up to 4.10.0.369 -->

> **In 1.0.0.61–1.0.0.73, 1.0.0.82–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 3.7–3.9, 4.5–4.9**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`.

<!-- holds from 0.9.25.24 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.86, 1.0.0.96**
>
> Only a missile that flies straight acts on `MissileHits`.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260 -->

> **In 1.0.0.150, 3.03, 3.6–3.10, 3.13, 4.4**
>
> Only a scripted missile, one its spell's own data makes so, acts on
> `MissileCourse`.

<!-- messages -->

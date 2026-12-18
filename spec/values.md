# Sides and slots

Values many systems share: which side something is on, and how a unit's spell,
item and effect slots are numbered.

## Sides

<!-- holds from 0.8.13.26 up to 0.9.25.36 -->

> **In 0.8.13.26–0.9.25.35**
>
> A side is 100 or 200, for the two sides that play, or 300 for what belongs to neither, such as a monster of no side.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A side is 100 or 200, for the two sides that play, or 300 for what belongs to neither, such as a monster of no side.

<!-- holds from 1.0.0.74 up to 4.21.0.0 -->

> **In 1.0.0.74–4.20**
>
> A side is 100 or 200, for the two sides that play, or 300 for what belongs to neither, such as a monster of no side.

Where a field takes 0, it names no side; its note says what that means. A few fields carry a side in another form, and their notes say which.

## Spell slots

A champion has two books of spells. Its own book holds these slots:

| Slot        | Holds                                                       |
| ----------- | ----------------------------------------------------------- |
| 0 to 3      | the champion's spells; 3 is its ultimate                    |
| after those | the spells of the items in the inventory, one for each slot |
| after those | spells a server places for the match's own purposes         |

<!-- holds from 0.8.13.26 up to 4.18.0.271 -->

> **In 0.8.13.26–4.17**
>
> An item's spell is in the slot four above its inventory slot, from slot 4 on.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> An item's spell is in the slot six above its inventory slot: inventory slots
> 0 to 38 take book slots 6 to 44, and the spells a server places take slots
> from 45 on.

Its summoner book holds the two summoner spells, in slots 0 and 1.

A message that names a spell slot carries a flag, set for the summoner book and
clear for the champion's own, or names the champion's own book only, except a
cast's description (`SpellCast`): it carries no flag, and the spell's own data
says whether it is a summoner spell.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A cast's slot also takes 64, for a basic attack. A client carries on after any other slot beyond the book.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> A cast's slot also takes 64 to 70, for a basic attack.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Of those, 64 is the champion's basic attack, 65 to 67 its other basic
> attacks, 68 its critical attack, 69 a miss and 70 a dodge.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A cast's slot also takes 64 to 69, for a basic attack: 64 is the champion's
> basic attack, 65 to 67 its other basic attacks, 68 its critical attack and
> 69 a miss.

<!-- holds from 3.10.0.237 up to 4.21.0.0 -->

> **In 3.10–4.20**
>
> A cast's slot also takes 64 to 72 for a basic attack and 73 to 81 for a
> critical one.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Of those, 64 is the champion's basic attack and 73 its critical attack; the
> rest are its other basic and critical attacks.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> A cast's slot also takes 255, for a cast from no slot.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 1.0.0.25 up to 1.0.0.97 -->

> **In 1.0.0.25–1.0.0.96**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 3.03.0.198 up to 3.10.0.237 -->

> **In 3.03–3.9**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 3.11.0.306 up to 3.14.0.700 -->

> **In 3.11–3.13**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server MUST NOT name a champion book slot beyond the book's last slot.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A champion's own book ends at slot 22. A client keeps an `Autocast` naming a slot above 22 all the same.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A champion's own book ends at slot 44. A client keeps an `Autocast` naming a slot above 44 all the same.

<!-- holds from 1.0.0.25 up to 1.0.0.97 -->

> **In 1.0.0.25–1.0.0.96**
>
> A champion's own book ends at slot 48. A client keeps an `Autocast` naming a slot above 48 all the same.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A champion's own book ends at slot 51. A client applies an `Autocast` or a
> `SpellInSlot` naming a slot above 51 all the same.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A champion's own book ends at slot 51. A client ignores the whole of an
> `Autocast` naming a slot above 51 in either of its slots.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A champion's own book ends at slot 51. A client ignores the whole of an `Autocast` naming a slot above 51 in either of its slots, and applies a `SpellInSlot` naming one all the same.

<!-- holds from 3.03.0.198 up to 3.10.0.237 -->

> **In 3.03–3.9**
>
> A champion's own book ends at slot 59. A client ignores an `Autocast` naming a slot above 59.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A champion's own book ends at slot 59. A client ignores an `Autocast` naming
> a slot above 59, and applies a `SpellInSlot` or a `SpellCostChanged` naming one all the same.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A champion's own book ends at slot 59. A client ignores an `Autocast` naming a slot above 59.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A champion's own book ends at slot 59. A client ignores an `Autocast` or a `SpellToggled` naming a slot above 59, and applies a `SpellInSlot` naming one to slot 0.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A champion's own book ends at slot 60. A client ignores an `Autocast` or a
> `SpellToggled` naming a slot above 60, and applies a `SpellInSlot` naming one to slot 0. It applies a `SpellCostChanged` naming a
> slot above 60, or -1, to slot 0.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> Slot 61 is using an object on the field (see `UseObject`), and slot 62 the
> champion's passive.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A champion's own book ends at slot 62.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A champion's own book ends at slot 63. A client ignores an `Autocast` or a
> `SpellToggled` naming a slot above 63, and carries on after a `SpellInSlot` or a `SpellCostChanged` naming one.

## Inventory slots

A champion's inventory holds an item a player sees and uses in each of slots 0
to 5, and further slots after them up to its last. Moving an item moves its
spell with it. A server MUST NOT name an inventory slot beyond the inventory's
last slot.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A champion's inventory ends at slot 14, and holds neither a trinket nor an
> item for recalling. An answer about an item that names a slot above 14 has no defined effect.

<!-- holds from 0.9.25.24 up to 1.0.0.87 -->

> **In 0.9.25.24–1.0.0.86**
>
> A champion's inventory ends at slot 36, and a player sees and uses only slots
> 0 to 5. A `RemoveItemAnswer` naming a slot above 36 has no defined effect.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A champion's inventory ends at slot 36, and a player sees and uses only slots 0 to 5. A `RemoveItemAnswer` naming a slot above 36 has no defined effect.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A champion's inventory ends at slot 36, and a player sees and uses only slots
> 0 to 5. A `RemoveItemAnswer` naming a slot above 36 has no defined effect.

<!-- holds from 1.0.0.96 up to 1.0.0.111 -->

> **In 1.0.0.96–1.0.0.110**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client asks to swap only slots 0 to 5 (`SwapItems`).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A champion's inventory ends at slot 37. A client ignores a `RemoveItemAnswer`, `InventorySlot`, `ItemAdded` or `ItemUsed` naming a slot above 37.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A champion's inventory ends at slot 37.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A champion's inventory ends at slot 37. A client ignores a `RemoveItemAnswer`, `InventorySlot`, `ItemAdded` or `ItemUsed` naming a slot above 37.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A champion's inventory ends at slot 37.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A champion's inventory ends at slot 37. A client ignores a `RemoveItemAnswer`, `InventorySlot`, `ItemAdded` or `ItemUsed` naming a slot above 37.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A champion's inventory ends at slot 37.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A champion's inventory ends at slot 37. A client ignores a `RemoveItemAnswer`, `InventorySlot`, `ItemAdded` or `ItemUsed` naming a slot above 37.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A champion's inventory ends at slot 37.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A champion's inventory ends at slot 37. A client ignores a `RemoveItemAnswer`, `InventorySlot`, `ItemAdded` or `ItemUsed` naming a slot above 37.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A champion's inventory ends at slot 37.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A champion's inventory ends at slot 37. A client ignores a
> `RemoveItemAnswer`, `InventorySlot`, `ItemAdded`, `ItemUsed` or `ItemCharges`
> naming a slot above 37.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A champion's inventory ends at slot 37.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A champion's inventory ends at slot 37. A client ignores a
> `RemoveItemAnswer`, `InventorySlot`, `ItemAdded`, `ItemUsed` or `ItemCharges`
> naming a slot above 37.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> Slot 6 holds the trinket, slot 7 the item recalling uses, and slots from 8 on
> items held for the match's own purposes, which nothing a player sees shows.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client asks to swap only slots 0 to 6 (`SwapItems`).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client asks to swap only slots 0 to 6 (`SwapItems`).

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A champion's inventory ends at slot 38. A client ignores a
> `RemoveItemAnswer`, `InventorySlot`, `ItemAdded`, `ItemUsed` or `ItemCharges`
> naming a slot above 38.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A champion's inventory ends at slot 39.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A champion's inventory ends at slot 38. A client ignores a
> `RemoveItemAnswer`, `InventorySlot`, `ItemAdded`, `ItemUsed` or `ItemCharges`
> naming a slot above 38, and asks to swap only two different slots, each from
> 0 to 5 (`SwapItems`).

## Effect slots

Adding an effect to a slot replaces whatever held it, and removing one empties
the slot whatever its name.

<!-- holds from 0.8.13.26 up to 1.0.0.97 -->

> **In 0.8.13.26–1.0.0.96**
>
> Each unit has 32 slots for the effects it carries, 0 to 31. A server MUST NOT name an effect slot above 31.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> Each unit has 64 slots for the effects it carries, 0 to 63. A slot outside
> that range does nothing.

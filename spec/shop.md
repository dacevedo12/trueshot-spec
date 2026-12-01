# The shop

What fills the shop, what a client asks for, and what a server answers.

## What fills it

A client's catalogue of items is its own: no message sends or changes it. A
client sets its shop up for its own champion, and filters nothing out of the
shop by the champion's level.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `Loadout` does nothing to the shop: a client fills its shop from its own data,
> and takes the items it suggests from its champion's own data.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> An item's own data says whether it can be bought.

<!-- holds from 1.0.0.25 up to 1.0.0.87 -->

> **In 1.0.0.25–1.0.0.86**
>
> The data of the map `VersionSync` names lists the items that cannot be bought,
> and can list the only items the shop holds. No mode or variant has a list of
> its own, and nothing a server sends changes what can be bought.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> The data of the map `VersionSync` names lists the items that cannot be bought, and can list the only items the shop holds.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> The data of the map `VersionSync` names lists the items that cannot be bought,
> and can list the only items the shop holds. No mode or variant has a list of
> its own, and nothing a server sends changes what can be bought.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> The data of the map `VersionSync` names lists the items that cannot be bought, and can list the only items the shop holds.

<!-- holds from 1.0.0.110 up to 1.0.0.133 -->

> **In 1.0.0.110–1.0.0.132**
>
> The data of the map `VersionSync` names lists the items that cannot be bought,
> and can list the only items the shop holds. No mode or variant has a list of
> its own, and nothing a server sends changes what can be bought.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> The data of the map `VersionSync` names lists the items that cannot be bought, and can list the only items the shop holds.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> The data of the map `VersionSync` names lists the items that cannot be bought,
> and can list the only items the shop holds. No mode or variant has a list of
> its own, and nothing a server sends changes what can be bought.

<!-- holds from 1.0.0.25 up to 1.0.0.87 -->

> **In 1.0.0.25–1.0.0.86**
>
> A client uses the map's list of the items the shop holds only where a setting
> of its own turns it on.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client uses the map's list of the items the shop holds only where a setting
> of its own turns it on.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Suggested items depend on neither the map nor the mode.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Suggested items also depend on the mode `VersionSync` names, but not on the
> map. A client uses the map's list of the items the shop holds only where a
> setting of its own turns it on.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `Loadout` does nothing to the shop.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `Loadout` does nothing to the shop.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sets its shop up from its own champion's `CreateChampion` (the one
> carrying its own client id) and then that champion's `Loadout`. Until the
> `Loadout` arrives, its shop opens empty and too big for the screen: no items,
> no suggested items, no builds. Given its own champion's `Loadout`, it shows
> every item and the items it suggests for the champion.
>
> What a match sells is settled by the client's own data for the map, the mode
> and the variants named in `VersionSync`. The map's data lists items that
> cannot be bought, with further lists for the mode and each variant; a mode
> with no list of its own removes nothing. Suggested items also depend on the
> map and the mode. Of what a server sends, only these change what can be
> bought:
>
> - `VersionSync`'s disabled items; a zero place disables nothing.
> - `ItemSubstitution`: the shop shows a substitute for an item, at the
>   substitute's price, until `SubstitutionCleared`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> What a match sells is settled by the client's own data for the map, the mode
> and the variants named in `VersionSync`. The map's data lists items that
> cannot be bought, with further lists for the mode and each variant; a mode
> with no list of its own removes nothing. Suggested items also depend on the
> map and the mode. Of what a server sends, only these change what can be
> bought:
>
> - `VersionSync`'s disabled items; a zero place disables nothing.
> - `ItemSubstitution`: the shop shows a substitute for an item, at the
>   substitute's price, until `SubstitutionCleared`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sets its shop up from its own champion's `CreateChampion` (the one
> carrying its own client id) and then that champion's `Loadout`. Until the
> `Loadout` arrives, its shop opens empty and too big for the screen: no items,
> no suggested items, no builds. Given its own champion's `Loadout`, it shows
> every item and the items it suggests for the champion.
>
> What a match sells is settled by the client's own data for the map, the mode
> and the variants named in `VersionSync`. The map's data lists items that
> cannot be bought, with further lists for the mode and each variant; a mode
> with no list of its own removes nothing. Suggested items also depend on the
> map and the mode. Of what a server sends, only these change what can be
> bought:
>
> - `VersionSync`'s disabled items; a zero place disables nothing.
> - `ItemSubstitution`: the shop shows a substitute for an item, at the
>   substitute's price, until `SubstitutionCleared`.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> What a match sells is settled by the client's own data for the map, the mode
> and the variants named in `VersionSync`. The map's data lists items that
> cannot be bought, with further lists for the mode and each variant; a mode
> with no list of its own removes nothing. Suggested items also depend on the
> map and the mode. Of what a server sends, only these change what can be
> bought:
>
> - `VersionSync`'s disabled items; a zero place disables nothing.
> - `ItemSubstitution`: the shop shows a substitute for an item, at the
>   substitute's price, until `SubstitutionCleared`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client sets its shop up from its own champion's `CreateChampion` (the one
> carrying its own client id) and then that champion's `Loadout`. Until the
> `Loadout` arrives, its shop opens empty and too big for the screen: no items,
> no suggested items, no builds. Given its own champion's `Loadout`, it shows
> every item and the items it suggests for the champion.
>
> What a match sells is settled by the client's own data for the map, the mode
> and the variants named in `VersionSync`. The map's data lists items that
> cannot be bought, with further lists for the mode and each variant; a mode
> with no list of its own removes nothing. Suggested items also depend on the
> map and the mode. Of what a server sends, only these change what can be
> bought:
>
> - `VersionSync`'s disabled items; a zero place disables nothing.
> - `ItemSubstitution`: the shop shows a substitute for an item, at the
>   substitute's price, until `SubstitutionCleared`.

## Buying and selling

A client asks to buy with `BuyItem`, to sell or throw away an item with
`RemoveItem`, and to swap two slots of its inventory with `SwapItems`. Closing
the shop sends nothing.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Opening the shop sends nothing either.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Opening the shop sends `TutorialShopOpened`, in any match, except while the
> shop is locked.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> Opening the shop sends `TutorialShopOpened`, in any match. A client opens the
> shop and asks to buy whether or not the shop is locked, except where a setting
> of its own has it heed the lock.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> Opening the shop sends `TutorialShopOpened`, in any match, except while the
> shop is locked.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Opening the shop sends `TutorialShopOpened`, in any match. A client asks to buy
> whether or not the shop is locked, except where a setting of its own has it
> heed the lock.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Opening the shop sends `TutorialShopOpened`, in any match. A client opens the
> shop and asks to buy whether or not the shop is locked, except where a setting
> of its own has it heed the lock.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Opening the shop sends `TutorialShopOpened`, in any match, except while the
> shop is locked.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> Opening the shop sends `TutorialShopOpened`, in any match, except while the
> shop is locked.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Opening the shop sends `TutorialShopOpened`, in any match, except while the
> shop is locked.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Opening the shop while the match is paused sends nothing.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Opening the shop while the match is paused sends nothing.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Opening the shop sends `TutorialShopOpened`, in any match. A client asks to
> buy whether or not the shop is locked, except where a setting of its own has
> it heed the lock.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Opening the shop while a tournament's hold (a `Paused` with `how.tournament`)
> has the match stopped sends nothing; any other hold, or `GameSpeed` 0 alone,
> does not stop it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Opening the shop sends `TutorialShopOpened`, in any match. A client asks to
> buy whether or not the shop is locked, except where a setting of its own has
> it heed the lock.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> Opening the shop sends nothing, except in the tutorial, where it sends
> `TutorialShopOpened`.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> Opening the shop sends nothing, except in the tutorial, where it sends
> `TutorialShopOpened`.

A client asks for an item not built from others only where it is one the match
sells.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client asks for an item a player holds only one of even where the player
> holds it already, and an item that can be used in the shop needs a slot as
> any other does.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client asks for an item a player holds only one of even where the player
> holds it already, and an item that can be used in the shop needs a slot as
> any other does.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client asks for an item a player holds only one of even where the player
> holds it already, and an item that can be used in the shop needs a slot as
> any other does.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> For an item built from others, a client asks only where a slot is free or
> holds one of its parts, and where the champion's gold covers what remains
> after the parts it holds, whether or not the item can be bought.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client asks for an item built from others only where it is one the match
> sells too.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> A client asks only with the champion dead or near a shop of its side.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and a slot is free or holds the same item below its
> stack limit, an item that can be used in the shop as any other.
>
> A client asks only with the champion dead or near a shop of its side.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and a slot is free or holds the same item below its
> stack limit, an item that can be used in the shop as any other.
>
> A client asks only with the champion dead or near a shop of its side.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop and the
> champion is alive, where a slot is free or holds the same item below its stack
> limit.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks only with the shop open.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client asks for an item not built from others only where its price is within
> the champion's gold and, unless the item can be used in the shop and the
> champion is alive, where a slot is free or holds the same item below its stack
> limit.
>
> A client asks only with the champion dead or near a shop of its side.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and, unless the item can be used in the shop,
> where a slot is free or holds the same item below its stack limit.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client asks only with the champion dead or near a shop of its side.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client asks only while its own champion exists, with the champion dead or
> near a shop of its side.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client asks for an item not built from others only where its price is within
> the champion's gold and, unless the item can be used in the shop and the
> champion is alive, where a slot is free or holds the same item below its stack
> limit.
>
> A client never asks for an item not built from others that a player holds only
> one of and holds already, but asks for one built from others even where the
> player holds it already.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client never asks for an item a player holds only one of and holds already.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client asks for an item not built from others only where its price is within
> the champion's gold and, unless the item can be used in the shop and the
> champion is alive, where a slot is free or holds the same item below its stack
> limit.
>
> A client asks only with the champion dead or near a shop of its side or a
> neutral shop. Outside the tutorial it asks whatever the shop lock says. It
> asks whatever `ShopEnabled` says.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client asks only while the shop is not locked, with the champion dead or
> near a shop of its side.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client asks for an item not built from others only where its price is
> within the champion's gold and a slot is free or holds the same item below its
> stack limit; an item that can be used in the shop needs neither while the
> champion is alive. For an item built from others, a client asks only where the
> champion holds a free slot or a part of it, everything the item requires, and
> gold for what remains.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client asks for an item built from others that a player holds only one of
> even where the player holds it already.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client asks to buy only where shopping is allowed (`ShopEnabled`), with the
> champion dead or near a shop of its side or a neutral shop. It never asks for
> an item not built from others that a player holds only one of and holds
> already. For an item built from others, it asks only where the champion holds
> a free slot or a part of it, everything the item requires, and gold for what
> remains. Outside the tutorial it asks whatever the shop lock says; in the
> tutorial it does not ask while its shop is locked ([The
> interface](interface.md)).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client asks to buy only where shopping is allowed (`ShopEnabled`), with the
> champion near its side's shop, dead, or allowed to shop from anywhere. It
> never asks for an item not built from others that a player holds only one of
> and holds already. For an item built from others, it asks only where the
> champion holds a free slot or a part of it, everything the item requires, and
> gold for what remains.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client asks to buy only where shopping is allowed (`ShopEnabled`), with the
> champion near its side's shop, dead, or allowed to shop from anywhere. It
> never asks for an item not built from others that a player holds only one of
> and holds already. For an item built from others, it asks only where the
> champion holds a free slot or a part of it, everything the item requires, and
> gold for what remains.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> For an item not built from others, a client asks only where:
>
> - `VersionSync` does not disable it, judging a substituted item by its
>   substitute;
> - the champion's gold covers its price, and, under a substitution, the
>   substitute's price as well;
> - a slot is free, or holds the same item below its stack limit; an item that
>   can be used in the shop needs neither while the champion is alive.
>
> In the tutorial, it does not ask while its shop is locked
> ([The interface](interface.md)).

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> For an item not built from others, a client asks only where:
>
> - `VersionSync` does not disable it;
> - the champion's gold covers its price, and, under a substitution, the
>   substitute's price as well;
> - a slot is free, or holds the same item below its stack limit.
>
> Where an item's group sets a delay between purchases, a client asks for no
> item of that group until the delay has passed since it last asked for one,
> answered or not. In the tutorial, it does not ask while its shop is locked
> ([The interface](interface.md)).

A client never places an item itself: an item enters its inventory only as a
server answers with `ItemAdded`, leaves it with `RemoveItemAnswer`, and moves
with `SwapItemsAnswer`. A server can also set a slot (`InventorySlot`), set the
whole inventory (`InventorySnapshot`), change an item's charges
(`ItemCharges`), or report an item used (`ItemUsed`).

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `ItemAdded` places the item and removes nothing: a server sends a
> `RemoveItemAnswer` for each part an item built from others takes up. Gold
> falls only as replication states the champion's gold, and a purchase a server
> never answers places nothing and spends nothing.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A purchase a server never answers still plays the sound of buying.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A purchase a server never answers still lists the item among recent
> purchases.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A purchase a server never answers still lists the item among recent
> purchases.

## Undo

Where `VersionSync`'s features set shopUndo, the shop has an undo button, which
is enabled while `ShopUndoCount` gives the champion undos to spend. Pressing it
sends `ShopUndo`, whatever the count.

## Closing

`CloseShop` closes the shop where it is open. Input locks close it too (see
[The interface](interface.md#input)).

<!-- messages -->

# Vision

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> What a client can see, and how a server tells it. A client draws what a server says it sees and nothing else.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> What a client can see, and how a server tells it. A client draws what a server says it sees and nothing else: the fog of war a client draws is only a picture, and what lies inside it is whatever the server has brought into view.

## Bringing a unit into view

A server brings a unit into what a client's side can see with `EnterSight`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `EnterSight` only marks the unit it names as in view.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> `EnterSight` states where the unit stands or which path it walks, and nothing
> of its looks, shields, health or resource.

<!-- holds from 1.0.0.110 up to 3.7.0.328 -->

> **In 1.0.0.110–3.6**
>
> `EnterSight` states the unit's items.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `EnterSight` states the unit's items.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> `EnterSight` states the unit's items.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `EnterSight` states the unit's items.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `EnterSight` states the unit's items.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `EnterSight` states the unit's shields and where it stands or which path it
> walks, and nothing of its health or resource. A client reads every part of the
> body whatever its length, so a server MUST NOT end one early. For a turret, an
> inhibitor, a nexus or a prop it reads no body at all.

<!-- holds from 1.0.0.140 up to 3.7.0.328 -->

> **In 1.0.0.140–3.6**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `EnterSight` states the unit's items. `EnterSight` and `EnterLocalSight` can carry whole messages of the game family, such as the `CreateTurret` or `CreateNeutral` that makes the unit, each taking effect as though it had arrived on its own.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `EnterSight` states the unit's items. `EnterSight` and `EnterLocalSight` can carry whole messages of the game family, such as the `CreateTurret` or `CreateNeutral` that makes the unit, each taking effect as though it had arrived on its own.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `EnterSight` states the unit's items. `EnterSight` and `EnterLocalSight` can carry whole messages of the game family, such as the `CreateTurret` or `CreateNeutral` that makes the unit, each taking effect as though it had arrived on its own.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `EnterSight` states the unit's items. `EnterSight` and `EnterLocalSight` can carry whole messages of the game family, such as the `CreateTurret` or `CreateNeutral` that makes the unit, each taking effect as though it had arrived on its own.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `EnterSight` and `EnterLocalSight` can carry whole messages of the game
> family,
> such as the `CreateTurret` or `CreateNeutral` that makes the unit, each
> taking
> effect as though it had arrived on its own.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `EnterSight` states the unit's shields and looks and, for a champion or a
> minion, where it stands or which path it walks, and nothing of its health or
> resource. A client reads every part of the body whatever its length, so a
> server MUST NOT end one early.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `EnterSight` states the unit's shields and looks and, for a champion or a minion, where it stands or which path it walks, and nothing of its health or resource. For a prop of the map or a building (a nexus, an inhibitor, a shop or a spawn point) a client reads nothing after the messages carried.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `EnterSight` states the unit's shields and looks and, for a champion or a
> minion, where it stands or which path it walks, and nothing of its health or
> resource. For an inhibitor or a nexus a client reads nothing after the
> messages carried.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client does not draw a champion that no `EnterSight` has placed. One `EnterSight` after the `CreateChampion` draws it, with its name over it.

<!-- holds from 0.9.25.24 up to 4.21.0.0 -->

> **In 0.9.25.24–4.20**
>
> The `EnterSight` that draws a champion also puts its health bar over it.

`EnterLocalSight` brings a unit into what one client alone can see.

<!-- holds from 1.0.0.120 up to 4.21.0.0 -->

> **In 1.0.0.120–4.20**
>
> `EnterTeamSight` brings an object into the view of a whole side.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> `EnterLocalSight` states nothing of the unit.

<!-- holds from 1.0.0.96 up to 4.21.0.0 -->

> **In 1.0.0.96–4.20**
>
> `EnterLocalSight` states the unit's maximum health and its health, and nothing
> of its resource.

## Losing sight

<!-- holds from 0.8.13.26 up to 1.0.0.120 -->

> **In 0.8.13.26–1.0.0.119**
>
> `LeaveSight` takes a unit out of view, and leaves it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.120 up to 1.0.0.126 -->

> **In 1.0.0.120–1.0.0.125**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleLeaveTeamSight` as a particle leaves a side's view.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleLeaveTeamSight` as a particle leaves a side's view.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 3.10.0.237 up to 4.5.0.260 -->

> **In 3.10–4.4**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)).

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `LeaveSight` and `LeaveTeamSight` take a unit out of the matching view, and leave it held (see [Objects and identifiers](objects.md)). A server sends `ParticleEnterTeamSight` as a particle comes into a side's view and `ParticleLeaveTeamSight` as one leaves it.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client draws no health bar over a unit not in its local sight, its own
> champion included: one no `EnterLocalSight` has brought in, or one
> `LeaveLocalSight` has taken out, until an `EnterLocalSight` brings it back.

<!-- holds from 0.9.25.21 up to 0.9.25.24 -->

> **In 0.9.25.21–0.9.25.23**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 0.9.22.16 up to 0.9.25.21 -->

> **In 0.9.22.16–0.9.25.20**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 0.9.22.14 up to 0.9.22.16 -->

> **In 0.9.22.14–0.9.22.15**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `LeaveLocalSight` changes nothing a client shows, whichever unit it names.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client shows no `FloatingText` in slot 0 over a unit not in its local sight,
> its own champion included: one no `EnterLocalSight` has brought in, or one
> `LeaveLocalSight` has taken out, until an `EnterLocalSight` brings it back.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> `LeaveLocalSight` changes nothing a client shows, whichever unit it names.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows no `FloatingText` in slot 0, no `UnitText` and no healing
> numbers over a unit not in its local sight, its own champion included: one no
> `EnterLocalSight` has brought in, or one `LeaveLocalSight` has taken out,
> until an `EnterLocalSight` brings it back. A client playing a replay ignores
> `LeaveLocalSight`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 3.12.0.251 up to 3.13.0.399 -->

> **In 3.12**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 3.11.0.306 up to 3.12.0.251 -->

> **In 3.11**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and leaves it held.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `LeaveLocalSight` takes a unit out of what one client alone can see, and
> leaves it held.

## Regions

A region is a patch of ground with sight of its own.

<!-- holds from 0.8.13.26 up to 1.0.0.96 -->

> **In 0.8.13.26–1.0.0.95**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 1.0.0.132 up to 3.04.0.78 -->

> **In 1.0.0.132–3.03**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 3.11.0.306 up to 4.1.0.171 -->

> **In 3.11–3.15**
>
> A server places one with `RegionAdded` or fastens one to a unit with `RegionAttached`, and takes it away with `RegionRemoved`.

<!-- holds from 4.1.0.171 up to 4.4.0.1858 -->

> **In 4.1–4.3**
>
> A server places one with `RegionAdded`, and takes it away with `RegionRemoved`.

<!-- holds from 4.4.0.1858 up to 4.11.0.386 -->

> **In 4.4–4.10**
>
> A server places one with `RegionAdded`, and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 4.11.0.386 up to 4.18.0.271 -->

> **In 4.11–4.17**
>
> A server places one with `RegionAdded`, moves it with `RegionMoved` and takes it away with `RegionRemoved`; [Objects and identifiers](objects.md) says how regions are named and when one ends.

<!-- holds from 4.18.0.271 up to 4.21.0.0 -->

> **In 4.18–4.20**
>
> A server places one with `RegionAdded`, moves it with `RegionMoved` and takes it away with `RegionRemoved`.

<!-- holds from 0.8.13.26 up to 1.0.0.111 -->

> **In 0.8.13.26–1.0.0.110**
>
> A region can reveal hidden units within it. A region granting sight has a
> client clear its map's cover over it.

<!-- holds from 1.0.0.125 up to 1.0.0.126 -->

> **In 1.0.0.125**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.123 up to 1.0.0.124 -->

> **In 1.0.0.123**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.122 up to 1.0.0.123 -->

> **In 1.0.0.122**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.120 up to 1.0.0.122 -->

> **In 1.0.0.120–1.0.0.121**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.119 up to 1.0.0.120 -->

> **In 1.0.0.119**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.116 up to 1.0.0.117 -->

> **In 1.0.0.116**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.113 up to 1.0.0.116 -->

> **In 1.0.0.113–1.0.0.115**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.111 up to 1.0.0.113 -->

> **In 1.0.0.111–1.0.0.112**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A region can reveal hidden units within it. A region granting sight has a
> client clear its map's cover over it.

<!-- holds from 1.0.0.132 up to 3.14.0.700 -->

> **In 1.0.0.132–3.13**
>
> A region can reveal hidden units within it. A region granting sight has a
> client clear its map's cover over it.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A region can reveal hidden units within it. A region granting sight has a
> client clear its map's cover over it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Whether a region can reveal hidden units within it is not recorded. Whether a
> region granting sight has a client clear its map's cover over it is not
> recorded.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client makes only circular regions.

<!-- holds from 1.0.0.132 up to 3.14.0.700 -->

> **In 1.0.0.132–3.13**
>
> A client makes only circular regions.

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client makes only circular regions.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A region fastened to a unit with a radius of 3000 or less is blocked by walls,
> and any other sees over them; nothing in a region chooses this.

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> A region can reveal hidden units within it. A region granting sight has a client clear its map's cover over it.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client's regions see over walls or not as the region says.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## Drawing the fog

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> How a client's fog of war is drawn.

<!-- holds from 0.9.22.14 up to 1.0.0.98 -->

> **In 0.9.22.14–1.0.0.97**
>
> `FogToggled` changes how a client draws its fog of war.

<!-- holds from 1.0.0.98 up to 4.21.0.0 -->

> **In 1.0.0.98–4.20**
>
> `FogSet` and `FogToggled` change how a client draws its fog of war.

## Who is told what

A client acts on a message about whichever unit it names, its own champion or
another, so what a client knows is whatever a server sends it.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `UnitDiedOnMap` and `FloatingTextOnMap` do not exist, so a server sends both audiences of `UnitDied` and `FloatingText` under the one command each.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `UnitDiedOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of `UnitDied`, `FloatingText` and `SpellSlotChanged` under the one command each.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `UnitDiedOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `UnitDiedOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of `UnitDied`, `FloatingText` and `SpellSlotChanged` under the one command each.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `UnitDiedOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `UnitDiedOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of `UnitDied`, `FloatingText` and `SpellSlotChanged` under the one command each.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and
> `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of
> `UnitDied`, `InventorySnapshot`, `FloatingText` and `SpellSlotChanged` under
> the one command each.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and
> `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of
> `UnitDied`, `InventorySnapshot`, `FloatingText` and `SpellSlotChanged` under
> the one command each.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and
> `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of
> `UnitDied`, `InventorySnapshot`, `FloatingText` and `SpellSlotChanged` under
> the one command each.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and `SpellSlotChangedForOwner` do not exist.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `UnitDiedOnMap`, `InventorySnapshotOnMap`, `FloatingTextOnMap` and
> `SpellSlotChangedForOwner` do not exist, so a server sends both audiences of
> `UnitDied`, `InventorySnapshot`, `FloatingText` and `SpellSlotChanged` under
> the one command each.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Some messages exist in more than one form, each for its own audience, laid
> out alike:
>
> | For every client    | For the clients that can see the unit | For the unit's own client  |
> | ------------------- | ------------------------------------- | -------------------------- |
> | `UnitDied`          | `UnitDiedOnMap`                       |                            |
> | `InventorySnapshot` | `InventorySnapshotOnMap`              |                            |
> | `FloatingText`      | `FloatingTextOnMap`                   |                            |
> | `SpellSlotChanged`  |                                       | `SpellSlotChangedForOwner` |
>
> A server sends the narrower audience as a message of its own, and sends the
> wider form only where every client is to know.

<!-- holds from 0.8.13.26 up to 1.0.0.141 -->

> **In 0.8.13.26–1.0.0.140**
>
> Messages about a champion's own state, its inventory and its spells' levels and cooldowns are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 1.0.0.141 up to 3.8.0.226 -->

> **In 1.0.0.141–3.7**
>
> Messages about a champion's own state, its inventory, its spells' levels and cooldowns, and whether it can shop, are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 3.8.0.226 up to 4.21.0.0 -->

> **In 3.8–4.20**
>
> Messages about a champion's own state, its inventory, its spells' levels, cooldowns and charges, and whether it can shop, are applied to the champion they name on any client that receives them, but a client shows some of them only for its own champion.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds floats over it, where the player's
> floating-text settings allow, the gold gained, or lost where the amount is
> below 0, and nothing for 0.

<!-- holds from 0.9.25.21 up to 0.9.25.24 -->

> **In 0.9.25.21–0.9.25.23**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source. Any other `GoldGained` naming a unit the client holds floats over it, where the player's floating-text settings allow, the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 0.9.22.16 up to 0.9.25.21 -->

> **In 0.9.22.16–0.9.25.20**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source. Any other `GoldGained` naming a unit the client holds floats over it, where the player's floating-text settings allow, the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 0.9.22.14 up to 0.9.22.16 -->

> **In 0.9.22.14–0.9.22.15**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source. Any other `GoldGained` naming a unit the client holds floats over it, where the player's floating-text settings allow, the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds floats over it, where the player's
> floating-text settings allow, the gold gained, or lost where the amount is
> below 0, and nothing for 0.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `ItemAdded` announces no purchase, a client's own or another's.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source the client holds, shows the gold over the source.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `LevelUp` shows its effect over any champion the client can see, and does
> nothing for another unit.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `ItemAdded` announces no purchase, a client's own or another's. `LevelUp` shows its effect over any champion the client can see, and does nothing for another unit.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> `LevelUp` shows its effect over any champion the client can see, and does
> nothing for another unit.
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a champion, a minion or a turret the client holds shows over it the
> gold gained, or lost where the amount is below 0, and nothing for 0.
> `ItemAdded` announces no purchase, a client's own or another's.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> `LevelUp` shows its effect over any champion the client can see, and does
> nothing for another unit.
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a champion, a minion or a turret the client holds shows over it the
> gold gained, or lost where the amount is below 0, and nothing for 0; naming
> any other unit, it has no defined effect. `ItemAdded` announces no purchase, a
> client's own or another's.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `ItemAdded` announces a purchase only for the client's own champion.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds shows over it the gold gained, or lost where
> the amount is below 0, and nothing for 0.

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> `ItemAdded` announces a purchase only for the client's own champion.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> `ItemAdded` announces a purchase only for the client's own champion.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `ItemAdded` announces a purchase only for the client's own champion; an ally's
> purchase is called out where the message asks for it. `InventorySlot`
> announces no purchase.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.139 up to 1.0.0.140 -->

> **In 1.0.0.139**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.138 up to 1.0.0.139 -->

> **In 1.0.0.138**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.136 up to 1.0.0.138 -->

> **In 1.0.0.136–1.0.0.137**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.135 up to 1.0.0.136 -->

> **In 1.0.0.135**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.134 up to 1.0.0.135 -->

> **In 1.0.0.134**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.133 up to 1.0.0.134 -->

> **In 1.0.0.133**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.02.0.30 up to 3.03.0.198 -->

> **In 3.02**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.01.0.1 up to 3.02.0.30 -->

> **In 3.01**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.154 up to 3.01.0.1 -->

> **In 1.0.0.154**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.152 up to 1.0.0.154 -->

> **In 1.0.0.152–1.0.0.153**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.151 up to 1.0.0.152 -->

> **In 1.0.0.151**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.5.0.68 up to 3.6.0.388 -->

> **In 3.5**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.04.0.78 up to 3.5.0.68 -->

> **In 3.04**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.9.0.491 up to 3.10.0.237 -->

> **In 3.9**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.8.0.226 up to 3.9.0.491 -->

> **In 3.8**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.7.0.328 up to 3.8.0.226 -->

> **In 3.7**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own
> champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `LevelUp` shows its effect over any champion the client can see, and does
> nothing for another unit.
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source. Any other `GoldGained`
> naming a unit the client holds shows over it the gold gained, or lost where
> the amount is below 0, and nothing for 0.

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds other than its own player, shows the gold over the
> source. Any other `GoldGained` naming a champion the client holds shows over
> it the gold gained, or lost where the amount is below 0, and nothing for 0.

<!-- holds from 1.0.0.149 up to 1.0.0.150 -->

> **In 1.0.0.149**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.148 up to 1.0.0.149 -->

> **In 1.0.0.148**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.146 up to 1.0.0.147 -->

> **In 1.0.0.146**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.145 up to 1.0.0.146 -->

> **In 1.0.0.145**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.144 up to 1.0.0.145 -->

> **In 1.0.0.144**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.143 up to 1.0.0.144 -->

> **In 1.0.0.143**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.142 up to 1.0.0.143 -->

> **In 1.0.0.142**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 1.0.0.141 up to 1.0.0.142 -->

> **In 1.0.0.141**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a
> source the client holds, shows the gold over the source, or over the champion
> where the source cannot show text. Any other `GoldGained` naming a unit the
> client holds shows over that unit the gold gained, or lost where the amount
> is below 0, and nothing for 0.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `GoldGained` naming a unit the client holds other than its own champion shows
> over that unit the gold gained, or lost where the amount is below 0, and
> nothing for 0.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> `GoldGained` naming the client's own champion, with an amount above 0.5 and a source in the client's view, shows the gold over the source. Any other `GoldGained` naming a unit the client holds floats over it, where the player's floating-text settings allow, the gold gained, or lost where the amount is below 0, and nothing for 0. With those settings at their defaults, a client shows only gold that involves its own champion, except in a replay, where it shows all of it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> `ItemAdded` and `InventorySlot` announce a purchase only for the client's own champion; an ally's purchase is called out where the message asks for it. `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> `LevelUp` shows its effect over any unit the client can see.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server SHOULD send `SpellCooldown` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server SHOULD send `SpellCooldown`, `SpellCharges` and `GoldGained` about a champion only to the client whose champion it is.

A client also acts on what it is told about a unit it holds but cannot see:

- a particle on a hidden unit is created but not drawn until the unit comes
  into view, unless the particle is bound to a target the client can see;
- floating text over a hidden unit is dropped;
- an animation plays on a hidden unit, which comes into view part way through
  it.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> A client drops `UnitText`, and `FloatingText` other than errors, over a unit
> `LeaveLocalSight` has taken out of its local sight, its own champion included,
> until an `EnterLocalSight` brings it back, and shows no healing numbers over
> its own champion while that champion is out. A client playing a replay
> ignores `LeaveLocalSight`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> While `LeaveLocalSight` has its own champion out of its local sight, until an
> `EnterLocalSight` brings it back, a client drops `UnitText` naming that
> champion and shows no healing numbers over it. A client playing back a stream
> ignores `LeaveLocalSight`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client shows no new `UnitText`, `FloatingText` in slot 0 or healing numbers
> over a unit `LeaveLocalSight` has taken out of its local sight, its own
> champion included, until an `EnterLocalSight` brings it back. Text already
> shown stays.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client drops `FloatingText` and `UnitText` over a unit not in its local
> sight, even one it can see: one no `EnterLocalSight` has brought in, or one
> `LeaveLocalSight` has taken out. It drops the healing numbers it would show for
> its own champion while that champion is out of local sight.

A server SHOULD NOT send a
client what its side cannot see, beyond what keeps its world consistent.

<!-- messages -->

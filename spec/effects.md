# Effects and looks

The lasting effects units carry, the particles a client draws, and how units
look and move on screen.

## Lasting effects

A lasting effect sits in one of a unit's effect slots and shows on its icon row. A server puts one on with `EffectAdded`, updates the effect in a slot that already holds one with `EffectReplaced`, restates how many are stacked with `EffectCount`, and takes it off with `EffectRemoved`. The unit carrying an effect can differ from the unit that cast it.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> An effect with no end of its own is given a time far past any match, such as 25000 seconds.

<!-- holds from 1.0.0.82 up to 3.9.0.491 -->

> **In 1.0.0.82–3.8**
>
> A server can do each of these for several units at once (`EffectAddedGroup`, `EffectReplacedGroup`, `EffectCountGroup`, `EffectRemovedGroup`).

<!-- holds from 3.9.0.491 up to 5.1.0.0 -->

> **In 3.9–4.21**
>
> A server can do each of these for several units at once (`EffectAddedGroup`, `EffectReplacedGroup`, `EffectCountGroup`, `EffectRemovedGroup`), and set the number an effect shows on its icon with `EffectCounter`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> `EffectReplaced` carries no effect: it re-times the effect already in the
> slot
> and names its caster again, and does nothing where the slot is empty.
> `EffectReplacedGroup` does the same for each unit.

## Particles

`ParticlesCreated` starts a client drawing particles, and `KillParticle` stops one.

<!-- holds from 1.0.0.124 up to 3.04.0.78 -->

> **In 1.0.0.124–3.03**
>
> A server can also drive a value of a unit's lasting particles from something that changes, such as a capture point or the unit's resource, with `ParticleSource`.

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> A server can also pause or resume a named group of emitters with `EmitterPause`, and drive a value of a unit's lasting particles from something that changes, such as a capture point or the unit's resource, with `ParticleSource`.

<!-- holds from 3.6.0.388 up to 4.20.0.315 -->

> **In 3.6–4.19**
>
> The groups are the ones a map's own particles belong to: `highWinds` and
> `snow` on map 12. A client matches the name in any letter case.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The groups are the ones a map's own particles belong to, matched in any
> letter case. Map 12 has `highWinds` and `snow`. Map 11 has `SOG_LASER`,
> `SOG_NEXUS`, and one `SOG_` and one `RUNETIMER_` group for each side and lane,
> as in `SOG_ORDER_TOP` and `RUNETIMER_CHAOS_MID`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `ParticlesCreated` starts one particle, named by the id its body carries rather
> than by its header.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `ParticlesCreated` starts sets of particles, each particle named by its own id.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client takes `EmitterPause` as an emitter pause where `groupOperation` is 0,
> and then, whatever `groupOperation` says, as a `ChatAllowance` too, the first
> four bytes of the group's name standing as the lines left. A server MUST NOT
> send `EmitterPause`.

## Looks and animation

<!-- holds from 0.8.13.26 up to 1.0.0.135 -->

> **In 0.8.13.26–1.0.0.134**
>
> A server lays a new look over a unit's own with `AppearancePushed`; looks stack, the newest showing, and `AppearancePopped` takes them away.

<!-- holds from 1.0.0.135 up to 5.1.0.0 -->

> **In 1.0.0.135–4.21**
>
> A server lays a new look over a unit's own with `AppearancePushed`; looks stack, the newest showing, and `AppearancePopped` and `AppearanceCleared` take them away.

<!-- holds from 1.0.0.61 up to 5.1.0.0 -->

> **In 1.0.0.61–4.21**
>
> `AnimationOverrides` has a unit play one set of movements wherever it would have played another.

<!-- holds from 0.8.13.26 up to 1.0.0.135 -->

> **In 0.8.13.26–1.0.0.134**
>
> `AppearancePopped` takes away every look laid over the unit's own, not only the newest.

A server can also:

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> - play and stop a unit's animations (`PlayAnimation`, `StopAnimation`).

<!-- holds from 0.9.22.14 up to 0.9.25.36 -->

> **In 0.9.22.14–0.9.25.35**
>
> - play and stop a unit's animations (`PlayAnimation`, `StopAnimation`);
> - fade a unit (`FadeTo`, `FadeRemoved`).

<!-- holds from 0.9.25.36 up to 1.0.0.106 -->

> **In 0.9.25.36–1.0.0.105**
>
> - play and stop a unit's animations (`PlayAnimation`, `StopAnimation`);
> - fade a unit or a side's minions (`FadeTo`, `FadeRemoved`, `FadeMinions`);
> - set how each nexus looks (`NexusIdle`, `NexusSkin`).

<!-- holds from 1.0.0.106 up to 1.0.0.113 -->

> **In 1.0.0.106–1.0.0.112**
>
> - play, stop and pause a unit's animations (`PlayAnimation`, `StopAnimation`, `PauseAnimation`);
> - fade a unit or a side's minions (`FadeTo`, `FadeRemoved`, `FadeMinions`);
> - set how each nexus looks (`NexusIdle`, `NexusSkin`).

<!-- holds from 1.0.0.113 up to 1.0.0.125 -->

> **In 1.0.0.113–1.0.0.124**
>
> - play, stop and pause a unit's animations (`PlayAnimation`, `StopAnimation`, `PauseAnimation`);
> - fade a unit or a side's minions (`FadeTo`, `FadeRemoved`, `FadeMinions`);
> - set how each nexus looks (`NexusIdle`, `NexusSkin`);
> - tint a side's screens (`ScreenTint`).

<!-- holds from 1.0.0.125 up to 3.6.0.388 -->

> **In 1.0.0.125–3.5**
>
> - play, stop and pause a unit's animations (`PlayAnimation`, `StopAnimation`, `PauseAnimation`);
> - fade a unit or a side's minions (`FadeTo`, `FadeRemoved`, `FadeMinions`);
> - set how each nexus looks (`NexusIdle`, `NexusSkin`);
> - tint a side's screens (`ScreenTint`);
> - change the voice a unit speaks with (`VoiceOverride`).

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> - play, stop, pause and advance a unit's animations (`PlayAnimation`, `StopAnimation`, `PauseAnimation`, `AnimationAdvanced`);
> - fade a unit or a side's minions (`FadeTo`, `FadeRemoved`, `FadeMinions`);
> - set how each nexus looks (`NexusIdle`, `NexusSkin`);
> - tint a side's screens (`ScreenTint`);
> - change the voice a unit speaks with (`VoiceOverride`).

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `UnitFaded` fades a unit as well, and `FadeRemoved` does not undo it.

<!-- messages -->

# Combat

Attacks, damage, death and coming back. Spells are in [Spells](spells.md).

## Attacking

A server says a unit is swinging at another with `Attack`, or with `AttackFrom`, which also says where the swinging unit stands. `StopAttack` breaks an attack off.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> `AttackSpeedBounds` puts a ceiling or a floor on how fast a unit attacks.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.127, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.14.0.700,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74–1.0.0.126, 1.0.0.150, 3.03–3.6, 3.10–3.13, 4.17–4.21**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's flags ask besides, except that with `forceStop` clear, a spell of a unit the client can see can go on where its own data forbids the stop.

<!-- holds from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 3.11.0.306, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110–1.0.0.126, 1.0.0.132, 1.0.0.140–3.10, 4.17–4.21**
>
> Where the place `AttackFrom` gives is on the map, a client takes it as where the attacker stands, however far off, and draws the attacker there at once only where it was drawn more than 400 units away.

<!-- holds from 0.8.13.26 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 5.1.0.0 -->

> **In 0.8.13.26–1.0.0.132, 1.0.0.140, 1.0.0.150–4.21**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit (see [Movement](movement.md)).

<!-- holds from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit.

A server then plays the attack with `Attack`, and reports what each blow does with `Damage`.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> A server gives every swing an id no object holds as its `missile`, whether or not it throws one.

<!-- holds from 1.0.0.154 up to 5.1.0.0 -->

> **In 1.0.0.154–4.21**
>
> Where the swing throws a missile, `MissileLaunched` follows as it leaves the unit, and `Damage` as it lands; where it throws none, `Damage` follows as the blow lands.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> A server sends no `UnitStopped` before a swing or a cast of a unit that walks.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.20–4.21**
>
> A swing or a cast ends the unit's path, and the unit stands where it is until a server sends it another. A forced move goes on, and so does the path under a spell whose own data makes it instant.

<!-- holds from 0.8.13.26 up to 0.9.25.24, from 3.11.0.306 up to 3.13.0.399, from 3.14.0.700 up to 4.4.0.1858 -->

> **In 0.8.13.26–0.9.25.23, 3.11–3.12, 3.14–4.3**
>
> How long a swing takes comes from the champion's data and its attack speed.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> How long a swing takes comes from the unit's data and its attack speed:
>
> - the swing takes 1.6 × (1 + d) / s seconds, no less than 0.4 and no more than 5, where s is the unit's replicated multiplier on how fast it strikes (see [Replication](replication.md));
> - its wind-up, until the blow lands or the missile leaves, takes (0.3 + c) times that, where 0.3 + c is never below 0.
>
> The unit's own inibin gives d as `AttackDelayOffsetPercent` and c as `AttackDelayCastOffsetPercent`, each 0 where the file has none. A unit's further attacks have figures of their own, each under a fixed label and one of the names above, such as `ExtraAttack1_AttackDelayOffsetPercent` or `CritAttack_AttackDelayOffsetPercent`, and take the first attack's where they have none.
>
> `Constants.var` in the map's folder gives the four numbers: `gcd_AttackDelay` (1.6), `gcd_AttackDelayCastPercent` (0.3), `gcd_AttackMinDelay` (0.4) and `gcd_AttackMaxDelay` (5).

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> How long a swing takes comes from the unit's data and its attack speed:
>
> - the swing takes 1.6 × (1 + d) / s seconds, no less than 0.4 and no more than 5, where s is the unit's replicated multiplier on how fast it strikes (see [Replication](replication.md));
> - its wind-up, until the blow lands or the missile leaves, takes (0.3 + c) × (t₁ + r × (t - t₁)) seconds and never longer than the swing, where t is the swing's length and t₁ the length it would have were s 1. Where r is 1, that is (0.3 + c) × t.
>
> The unit's own inibin gives d as `AttackDelayOffsetPercent`, c as `AttackDelayCastOffsetPercent` and r as `AttackDelayCastOffsetPercentAttackSpeedRatio`, which is 1 where the file has none. A unit's further attacks have figures of their own, each under a fixed label and one of the names above, such as `ExtraAttack1_AttackDelayOffsetPercent` or `CritAttack_AttackDelayOffsetPercent`, and take the first attack's where they have none.
>
> `Constants.var` in the map's folder gives the four numbers: `gcd_AttackDelay` (1.6), `gcd_AttackDelayCastPercent` (0.3), `gcd_AttackMinDelay` (0.4) and `gcd_AttackMaxDelay` (5).

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> How long a swing takes comes from the unit's data and its attack speed:
>
> - the swing takes 1.6 × (1 + d) / s seconds, no less than 0.4 and no more than 5, where s is the unit's replicated multiplier on how fast it strikes (see [Replication](replication.md));
> - its wind-up, until the blow lands or the missile leaves, takes (0.3 + c) × (t₁ + r × (t - t₁)) seconds and never longer than the swing, where t is the swing's length and t₁ the length it would have were s 1. Where r is 1, that is (0.3 + c) × t.
>
> The unit's own inibin gives d as `AttackDelayOffsetPercent`, c as `AttackDelayCastOffsetPercent` and r as `AttackDelayCastOffsetPercentAttackSpeedRatio`, which is 1 where the file has none. A unit's further attacks have figures of their own, each under a fixed label and one of the names above, such as `ExtraAttack1_AttackDelayOffsetPercent` or `CritAttack_AttackDelayOffsetPercent`, and take the first attack's where they have none.
>
> `Constants.var` in the map's folder gives the four numbers: `gcd_AttackDelay` (1.6), `gcd_AttackDelayCastPercent` (0.3), `gcd_AttackMinDelay` (0.4) and `gcd_AttackMaxDelay` (5). `AttackSpeedBounds` replaces the last two: a swing takes no less than 1 over its ceiling, and no more than 1 over its floor.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> Where the unit's inibin gives both `AttackTotalTime` and `AttackCastTime` above 0, those stand in place of the three: d is the total over 1.6, less 1; c is the cast time over the total, less 0.3; and r is 1. A cast time longer than the total counts as the total. A further attack has its own pair under its label, and takes what the first attack comes to where it has none.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The swing starts as its `Attack` arrives, moved by the timing the message carries, which changes neither length.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> A server draws the attack of each swing afresh, whatever the swing before it was, so the same one often comes twice in a row. The unit's own inibin gives a weight for each slot: `BaseAttack_Probability` for 64, `ExtraAttack1_Probability` for 65 and so on. The server draws a number from 0 to 1 and adds the weights up from slot 64: the swing takes the first slot at which the sum passes the number. A further attack without a weight has 2, so it takes whatever chance is left, and a unit with no weights at all keeps to slot 64. An attack of weight 0 is never drawn: only the unit's own spells call for it.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A unit whose inibin gives `SequentialAutoAttacks` as 1, in the section `Data`, takes its attacks in turn instead: 64, 65 and so on, then 64 again. It has as many as it has files `<Name>BasicAttack`, `<Name>BasicAttack2` and so on without a gap.

<!-- holds from 0.9.25.24 up to 3.01.0.1 -->

> **In 0.9.25.24–1.0.0.154**
>
> Whether a swing is critical is settled as it starts: a critical one takes slot 68, and its `Damage` is critical too.

<!-- holds from 3.01.0.1 up to 5.1.0.0 -->

> **In 3.01–4.21**
>
> Whether a swing is critical is settled as it starts: a critical one takes slot 73, and its `Damage` is critical too.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126, 4.17, 4.20–4.21**
>
> The swing shows the animation that `AnimationName` names in the attack's own [file](data.md), or `Attack1` where it names none. A client swaps in no other where the unit lacks that animation.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client plays the attack of any slot from 64 to 70, whatever its weight, and takes any other as 64. For a slot 68 the unit has no attack for, it plays that of 64.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A client plays the attack of any slot from 64 to 81, whatever its weight, and takes any other as 64.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.126, 4.17–4.21**
>
> `Attack` and `AttackFrom` each play one swing of a champion or a turret, and start a minion striking the same target again and again on its own. Each swing it makes on its own draws its slot by the rule above, is never critical, and keeps the timing of slot 64.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 4.17.0.233 up to 5.1.0.0 -->

> **In 1.0.0.126, 4.17–4.21**
>
> A server still sends an `Attack` or `AttackFrom` for every swing of a minion,
> each with a `missile` id of its own.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126–3.03, 3.6, 3.10**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.126 up to 3.11.0.306 -->

> **In 1.0.0.126–3.10**
>
> A swing starts later by the timing byte of its `Attack` less 128, in
> hundredths of a second.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> Each `Attack` cuts off any swing still under way. `TargetUnit` and
> `TargetHeldChampion` are not needed for a swing to show.

<!-- holds from 3.11.0.306 up to 4.18.0.271 -->

> **In 3.11–4.17**
>
> A swing starts as its `Attack` arrives.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A swing that nothing interrupts finishes by itself.

<!-- holds from 4.5.0.260 up to 4.18.0.271 -->

> **In 4.5–4.17**
>
> A client launches the missile of a ranged swing by itself as the swing lets go, with no further message.

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> It launches none where it holds the attacker no more, or where the target is gone or dead; whether the attacker is in view does not matter.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A turret out of view launches none until it is in view again; any other attacker the client holds launches it seen or not.

`TargetUnit` draws a unit's targeting beam at what it is attacking, where the
target and the unit's own settings allow.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.96**
>
> Only a turret takes `TargetUnit`; every other unit ignores it.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears it
> for any other. The mark and the beam `TargetUnit` draws do not affect each
> other.

<!-- holds from 0.9.25.36 up to 1.0.0.25, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 3.7.0.328 up to 3.10.0.237 -->

> **In 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 3.7–3.9**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a client sets the mark only where the message names that champion, and clears it for any other.

<!-- holds from 1.0.0.126 up to 1.0.0.141, from 3.03.0.198 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 4.5.0.260,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126–1.0.0.140, 3.03–3.6, 3.10, 3.13–4.4, 4.20–4.21**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A champion, a minion, a turret, a follower or a level prop takes
> `TargetUnit`, whatever it is attacking.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A champion, a minion, a monster, a pet, a prop or a turret takes `TargetUnit`, whatever it is attacking; a nexus or an inhibitor does not.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sets the mark of `TargetHeldChampion` only for a unit on the other
> side.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> `TargetHeldChampion` says that a unit is attacking a champion: it marks the
> unit's health bar with an indicator, and clears the mark when it names no
> champion.

<!-- holds from 1.0.0.154 up to 3.6.0.388 -->

> **In 1.0.0.154–3.5**
>
> `HoverTarget` and `HoverIndicator` set and show the unit a unit's hover indicator points at.

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> `HoverTarget` and `HoverIndicator` set and show the unit a unit's hover indicator points at, and `AttackIndicators` shows or hides a unit's attack indicators.
>
> A champion's clicks can be made to attack the ground with `GroundAttackMode`.

## Damage

A server reports damage with `Damage`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> For result 0 of `Damage`, a client shows a notice, but only for one in every
> thirty such messages naming a unit it holds, counted across all units. For
> result 5 it shows a miss over the unit hurt. Results 3, 4 and any above 5 show
> a figure, and for them a client lowers the hurt unit's health by the amount
> itself, without waiting for replication. Whether a notice or a figure shows
> also depends on the player's floating-text settings.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `Damage` shows a figure for the results that carry one, normal and critical;
> zero is the result that shows the unit as invulnerable, not a plain hit.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 1.0.0.140, 3.10, 4.4–4.21**
>
> The health bar moves as [replication](replication.md) states the health.

<!-- holds from 0.9.25.24 up to 1.0.0.58, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.150 up to 3.11.0.306 -->

> **In 0.9.25.24–1.0.0.57, 1.0.0.126, 1.0.0.150–3.10**
>
> Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3
> is critical, and 4 and any above 5 are normal.

<!-- holds from 1.0.0.58 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.58–1.0.0.96, 1.0.0.110, 1.0.0.132, 1.0.0.140**
>
> A client reads only the low seven bits of a `Damage` result, so 128 and up act as that value less 128.

<!-- holds from 1.0.0.58 up to 1.0.0.111, from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.58–1.0.0.110, 1.0.0.132–1.0.0.140**
>
> Of the other results, 1 shows nothing, 2 a dodge and 5 a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.10, 3.13, 4.4, 4.17–4.21**
>
> A client shows nothing at all for `Damage` unless it holds both the unit hurt
> and the unit dealing it.

## Death

<!-- holds from 0.8.13.26 up to 1.0.0.103 -->

> **In 0.8.13.26–1.0.0.102**
>
> A unit's death is `UnitDied`, and a building's `BuildingDied`.

<!-- holds from 1.0.0.103 up to 1.0.0.107 -->

> **In 1.0.0.103–1.0.0.106**
>
> A unit's death is `UnitDied`, and a building's `BuildingDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 1.0.0.107 up to 3.01.0.1, from 3.04.0.78 up to 5.1.0.0 -->

> **In 1.0.0.107–1.0.0.154, 3.04–4.21**
>
> A unit's death is `UnitDied`, a champion's `ChampionDied`, and a building's `BuildingDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 3.01.0.1 up to 3.04.0.78 -->

> **In 3.01–3.03**
>
> A unit's death is `UnitDied`, a champion's `ChampionDied`, a building's `BuildingDied`, and an inhibitor's `InhibitorDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 1.0.0.117 up to 5.1.0.0 -->

> **In 1.0.0.117–4.21**
>
> A turret's death is `UnitDied`, not `BuildingDied`.

<!-- holds from 1.0.0.119 up to 3.04.0.78 -->

> **In 1.0.0.119–3.03**
>
> No event tells of a turret's fall: a server sends `StopAttack` for the turret, `TargetUnit` naming no target, and then `UnitDied`.

<!-- holds from 1.0.0.119 up to 5.1.0.0 -->

> **In 1.0.0.119–4.21**
>
> A server sends the `Damage` that kills a unit first, then the unit's death, and the batch that states its health after that.

<!-- holds from 1.0.0.145 up to 3.12.0.251 -->

> **In 1.0.0.145–3.11**
>
> As one champion kills another, a server sends in order:
>
> 1. the `Damage` of the last blow;
> 2. the events [Objectives](objectives.md#events) lists, with a `GoldGained` after each helper's event and one for the killer after its own;
> 3. `ChampionDied`;
> 4. `DeathHistory`, to the client whose champion died, and the batch that states the champion's health.

<!-- holds from 3.12.0.251 up to 5.1.0.0 -->

> **In 3.12–4.21**
>
> As one champion kills another, a server sends in order:
>
> 1. the `Damage` of the last blow;
> 2. the events [Objectives](objectives.md#events) lists, with a `GoldGained` after each helper's event and one for the killer after its own;
> 3. `DeathTimer`;
> 4. `ChampionDied`;
> 5. `DeathHistory`, to the client whose champion died, and the batch that states the champion's health.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141, from 1.0.0.147 up to 1.0.0.151, from 1.0.0.154 up to 3.01.0.1, from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.147–1.0.0.150, 1.0.0.154, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.17, 4.20–4.21**
>
> For a champion's death that nobody caused, a server names as the killer the champion itself or an id the client does not hold: a client then counts the death and credits no one with the kill.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140, 3.10**
>
> A client counts a champion's death, and the kill where its killer is an enemy champion, from the `ChampionDied` that puts the champion down.

<!-- holds from 4.4.0.1858 up to 4.5.0.260, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.4, 4.20–4.21**
>
> A client counts champion kills, deaths and minion kills from the deaths themselves. A `ClientEvent` `died`, `championKillCounted`, `minionKilled` or `monsterKilled` about the same death counts it again, so a server SHOULD NOT send any of them. It counts an assist only from `deathAssist`, and `MinionKillCount` adds one minion kill. `ChampionStats` replaces the counts.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A server sends a client `MinionKillCount` only for a kill whose death it does not send that client.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client counts a champion's death, and the kill where its killer is an enemy champion or, for its owner, an enemy champion's pet, from the `UnitDied` or `ChampionDied` that puts the champion down. A `ClientEvent` `died`, `championKillCounted`, `minionKilled` or `monsterKilled` about the same death counts it again, so a server SHOULD NOT send any of them. `ChampionStats` replaces the count of kills, but not the count of kills in a row.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 1.0.0.58 up to 5.1.0.0 -->

> **In 1.0.0.58–4.21**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server MUST NOT send `BuildingDied` for the nexus: a client removes the
> nexus some 4 seconds later while still using it, and fails.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead.

<!-- holds from 1.0.0.132 up to 5.1.0.0 -->

> **In 1.0.0.132–4.21**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 3.12.0.251 up to 5.1.0.0 -->

> **In 3.12–4.21**
>
> `DeathTimer` and the `ChampionDied` after it both say how long a champion stays down, and a server MUST give both the same time.

<!-- holds from 0.9.25.36 up to 5.1.0.0 -->

> **In 0.9.25.36–4.21**
>
> A server asks a client to draw the world without colour while its champion is down with `GreyscaleWhenDead`.

<!-- holds from 0.9.22.14 up to 5.1.0.0 -->

> **In 0.9.22.14–4.21**
>
> What led to a death is `DeathHistory`.

An inhibitor's state, and how long it lasts, is `InhibitorState`.

<!-- holds from 1.0.0.124 up to 5.1.0.0 -->

> **In 1.0.0.124–4.21**
>
> As an inhibitor falls, a server sends `BuildingDied` and then `InhibitorState` with the time until it returns. As it returns, a server sends `InhibitorState` stating that it stands.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A server SHOULD set `atOnce` in an `InhibitorState` for an inhibitor already down, as for a client that starts afresh. Without it a fallen inhibitor changes 1.2 seconds later.

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> `InhibitorState` alone puts an inhibitor down for a client that starts afresh, with the time left; `BuildingDied` does not.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A minion's or a monster's death is `UnitDiedOnMap` instead, which a client takes as it takes `UnitDied`. A server sends one of the two for a death, not both.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client ignores a death naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client honours `GreyscaleWhenDead` whatever its display settings are.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client honours `GreyscaleWhenDead` whatever its display settings, and
> restores colour at once as it clears.

## Coming back

`Revived` puts a champion back on the field.

<!-- holds from 1.0.0.117 up to 5.1.0.0 -->

> **In 1.0.0.117–4.21**
>
> A server sends `Revived` as the champion's [time down](data.md#time-down) ends.

<!-- holds from 1.0.0.145 up to 4.18.0.271 -->

> **In 1.0.0.145–4.17**
>
> After `Revived`, a server sends the batch that states the champion's health and resource, and a `WaypointGroup` that stands it where it came back.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The champion's other values are back at their base until a batch states them, so a server states those too.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `Revived` stands the champion where it says at once, or on the nearest open ground, and clears its path. The champion needs no movement to stand there.
>
> Its greatest health and resource, its level, its experience, its spells and its gold stay as they were. Its other values are back at their base until a batch states them, so a server SHOULD state those after `Revived`.

<!-- holds from 4.15.0.238 up to 4.20.0.315 -->

> **In 4.15–4.19**
>
> Just before `Revived`, a server states the champion's items again with `InventorySnapshot`.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Just before `Revived`, a server states the champion's items again with `InventorySnapshotOnMap`.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> `Revived` brings the champion back with full health and the resource the
> message carries, and the champion keeps its level, experience, spells and
> gold.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the champion
> back where it stands.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A client reads nothing from `Revived` or `Respawned`. Each stands the champion
> at once at the first spawn point of its side, without the offset its place in
> the match gives it, on the open ground nearest that point. The champion has no
> path, its health and resource are full, and it keeps its level, experience,
> gold, items and spell ranks. Its other values are back at their base until a
> batch states them. `Revived` brings back a champion that is not dead too, first
> stopping it.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `Revived` and `Respawned` each place the champion where they say and restore
> its health and mana. `Respawned` also acts on a living champion, first
> stopping its movement, cast and attack.

<!-- holds from 0.8.13.26 up to 5.1.0.0 -->

> **In 0.8.13.26–4.21**
>
> What a server gave a champion with a message of its own stays through its death and its return: the looks laid over its own, its buffs, its items, and the cooldowns of its spells and items, which run on. A server takes back itself what is not to outlast the death.

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> So does a fade.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> So do its shields and the spells put in its slots.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> So do the bounds `AttackSpeedBounds` sets.

<!-- holds from 0.8.13.26 up to 1.0.0.97 -->

> **In 0.8.13.26–1.0.0.96**
>
> Its first four spells keep their ranks, save that one above 5 comes back as 5.

<!-- holds from 1.0.0.110 up to 3.14.0.700 -->

> **In 1.0.0.110–3.13**
>
> Its first four spells keep their ranks, save that one above 6 comes back as 6.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13–4.4, 4.17, 4.20–4.21**
>
> ## Using a unit
>
> How a player uses a unit that can be used.
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends `UseObject` at no other time.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> As a unit changes side, a client also sends `UseObject` for each unit it holds whose target that unit is.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> As a champion, a minion or another acting unit (see [Objects and
> identifiers](objects.md#what-a-client-holds)) changes side, a client sends
> `UseObject` naming it for every acting unit it holds that targets it, with
> that unit in the header. An inhibitor or a nexus changing side sends none.

<!-- holds from 3.10.0.237 up to 3.11.0.306,
     from 4.17.0.233 up to 5.1.0.0 -->

> **In 3.10, 4.17–4.21**
>
> As a unit changes side, a client sends `UseObject` naming it for every unit it
> holds that targets it, whether or not that one can be used, and clears the
> target of each.

<!-- messages -->

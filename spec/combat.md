# Combat

Attacks, damage, death and coming back. Spells are in [Spells](spells.md).

## Attacking

A server says a unit is swinging at another with `Attack`, or with `AttackFrom`, which also says where the swinging unit stands. `StopAttack` breaks an attack off.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> `AttackSpeedBounds` puts a ceiling or a floor on how fast a unit attacks.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 1.0.0.74 up to 1.0.0.127 -->

> **In 1.0.0.74–1.0.0.126**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's
> flags ask besides.

<!-- holds from 3.10.0.237 up to 3.14.0.700 -->

> **In 3.10–3.13**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's flags ask besides.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's flags ask besides, except that with `forceStop` clear, a spell of a unit the client can see can go on where its own data forbids the stop.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> After `StopAttack`, a client clears the unit's attack whatever the message's flags ask besides.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client draws the attacker at the place `AttackFrom` gives only where it stands more than 400 units from it.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 1.0.0.140 up to 3.11.0.306 -->

> **In 1.0.0.140–3.10**
>
> A client moves the attacker to the place `AttackFrom` gives only where it
> stands more than 400 units from it.

<!-- holds from 0.8.13.26 up to 1.0.0.133 -->

> **In 0.8.13.26–1.0.0.132**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit (see [Movement](movement.md)).

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit (see [Movement](movement.md)).

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit.

<!-- holds from 1.0.0.150 up to 4.21.0.0 -->

> **In 1.0.0.150–4.20**
>
> A client asks its champion to attack with a `MoveOrder` naming the unit (see [Movement](movement.md)).

A server then plays the attack with `Attack`, and reports what each blow does with `Damage`.

<!-- holds from 0.8.13.26 up to 4.18.0.271 -->

> **In 0.8.13.26–4.17**
>
> How long a swing takes comes from the champion's data and its attack speed.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.126 up to 3.04.0.78 -->

> **In 1.0.0.126–3.03**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client ignores an `Attack` whose target it does not hold.

<!-- holds from 1.0.0.126 up to 3.04.0.78 -->

> **In 1.0.0.126–3.03**
>
> A swing starts later by the timing byte of its `Attack` less 128, in
> hundredths of a second.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A swing starts as its `Attack` arrives. The timing byte less 128, in
> hundredths of a second, moves only when the unit can next attack.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A swing starts later by the timing byte of its `Attack` less 128, in
> hundredths of a second.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Each `Attack` plays one swing, cutting off any swing still under way.
> `TargetUnit` and `TargetHeldChampion` are not needed for a swing to show.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> Each `Attack` plays one swing, cutting off any swing still under way. `TargetUnit` and `TargetHeldChampion` are not needed for a swing to show.

<!-- holds from 3.13.0.399 up to 4.18.0.271 -->

> **In 3.13–4.17**
>
> Each `Attack` plays one swing, cutting off any swing still under way.
> `TargetUnit` and `TargetHeldChampion` are not needed for a swing to show.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A melee swing carries a missile id of zero. A ranged swing carries an id no
> object holds, which the client gives the missile it launches itself as the
> swing lets go, with no further message while the attacker is in view. A swing
> that nothing interrupts finishes by itself.

`TargetUnit` draws a unit's targeting beam at what it is attacking, where the
target and the unit's own settings allow.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Only a turret takes `TargetUnit`; every other unit ignores it.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Only a turret takes `TargetUnit`; every other unit ignores it.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a client sets the mark only where the message names that champion, and clears it for any other.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `TargetHeldChampion` marks a unit as attacking the client's own champion: a
> client sets the mark only where the message names that champion, and clears
> it for any other. A client takes it apart from `TargetUnit`.

<!-- holds from 1.0.0.126 up to 1.0.0.141 -->

> **In 1.0.0.126–1.0.0.140**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A champion, a minion, a turret, a follower or a level prop takes
> `TargetUnit`, whatever it is attacking.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A champion, a minion, a monster, a pet, a prop or a turret takes `TargetUnit`, whatever it is attacking; a nexus or an inhibitor does not.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Any unit takes `TargetUnit`, whatever it is attacking.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sets the mark of `TargetHeldChampion` only for a unit on the other
> side.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> That a unit is attacking a champion is `TargetHeldChampion`, which marks the
> unit's health bar with an indicator, and clears the mark when it names no
> such
> champion.

<!-- holds from 1.0.0.154 up to 3.6.0.388 -->

> **In 1.0.0.154–3.5**
>
> `HoverTarget` and `HoverIndicator` set and show the unit a unit's hover indicator points at.

<!-- holds from 3.6.0.388 up to 4.21.0.0 -->

> **In 3.6–4.20**
>
> `HoverTarget` and `HoverIndicator` set and show the unit a unit's hover indicator points at, and `AttackIndicators` shows or hides a unit's attack indicators.

<!-- holds from 3.6.0.388 up to 4.21.0.0 -->

> **In 3.6–4.20**
>
> A champion's clicks can be made to attack the ground with `GroundAttackMode`.

## Damage

A server reports damage with `Damage`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client shows nothing for `Damage` unless it holds the unit hurt; it need not
> hold the unit dealing it.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Result 0 of `Damage` is a notice a client shows for only one in every thirty
> naming a unit it holds, counted across all units, and result 5 a miss, shown
> over the unit hurt. Results 3, 4 and any above 5 show a figure, and for them a
> client lowers the hurt unit's health by the amount itself, without waiting for
> replication. Whether a notice or a figure shows also depends on the player's
> floating-text settings.

<!-- holds from 0.9.25.24 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.140**
>
> `Damage` shows a figure for the results that carry one, normal and critical;
> zero is the result that shows the unit as invulnerable, not a plain hit.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> `Damage` shows a figure for the results that carry one, normal and critical;
> zero is the result that shows the unit as invulnerable, not a plain hit.

<!-- holds from 3.10.0.237 up to 4.18.0.271 -->

> **In 3.10–4.17**
>
> `Damage` shows a figure for the results that carry one, normal and critical;
> zero is the result that shows the unit as invulnerable, not a plain hit.

<!-- holds from 0.9.25.24 up to 1.0.0.58 -->

> **In 0.9.25.24–1.0.0.57**
>
> Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3
> is critical, and 4 and any above 5 are normal.

<!-- holds from 1.0.0.58 up to 1.0.0.97 -->

> **In 1.0.0.58–1.0.0.96**
>
> A client reads only the low seven bits of a `Damage` result, so 128 and up act
> as that value less 128. Of the other results, 1 shows nothing, 2 a dodge and 5
> a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> Of the other results, 1 shows nothing, 2 a dodge and 5 a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client reads only the low seven bits of a `Damage` result, so 128 and up act
> as that value less 128. Of the other results, 1 shows nothing, 2 a dodge and 5
> a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3
> is critical, and 4 and any above 5 are normal.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client reads only the low seven bits of a `Damage` result, so 128 and up act
> as that value less 128. Of the other results, 1 shows nothing, 2 a dodge and 5
> a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> Of the other results, 1 shows nothing, 2 a dodge and 5 a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> The health bar moves as [replication](replication.md) states the health.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `Damage` shows a figure for the results that carry one, normal and critical; zero is the result that shows the unit as invulnerable, not a plain hit.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `Damage` shows a figure for the results that carry one, normal and critical; zero is the result that shows the unit as invulnerable, not a plain hit. Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3 is critical, and 4 and any above 5 are normal.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> The health bar moves as [replication](replication.md) states the health.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> The health bar moves as [replication](replication.md) states the health.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client reads only the low seven bits of a `Damage` result, so 128 and up act
> as that value less 128. Of the other results, 1 shows nothing, 2 a dodge and 5
> a miss; 3 is critical, and 4 and 6 to 127 are normal.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3
> is critical, and 4 and any above 5 are normal.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Of the other results of `Damage`, 1 shows nothing, 2 a dodge and 5 a miss; 3
> is critical, and 4 and any above 5 are normal.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client shows nothing at all for `Damage` unless it holds both the unit hurt
> and the unit dealing it.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client shows nothing at all for `Damage` unless it holds both the unit hurt
> and the unit dealing it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client shows nothing at all for `Damage` unless it holds both the unit hurt
> and the unit dealing it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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

<!-- holds from 1.0.0.107 up to 3.01.0.1 -->

> **In 1.0.0.107–1.0.0.154**
>
> A unit's death is `UnitDied`, a champion's `ChampionDied`, and a building's `BuildingDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 3.01.0.1 up to 3.04.0.78 -->

> **In 3.01–3.03**
>
> A unit's death is `UnitDied`, a champion's `ChampionDied`, a building's `BuildingDied`, and an inhibitor's `InhibitorDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 3.04.0.78 up to 4.21.0.0 -->

> **In 3.04–4.20**
>
> A unit's death is `UnitDied`, a champion's `ChampionDied`, and a building's `BuildingDied`. `ForceDeath` puts a unit into its death.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client ignores `UnitDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client ignores `ChampionDied` naming a champion already dead. For a
> `UnitDied` naming a unit already dead, it still announces the kill where it
> holds the killer, and does nothing more. It puts a unit down only where a
> killer is named.

<!-- holds from 1.0.0.154 up to 3.01.0.1 -->

> **In 1.0.0.154**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named. A death that credits no killer
> still stops the unit's cast and attack.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and
> puts a unit down only where a killer is named.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and puts a unit down only where a killer is named.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client ignores `ChampionDied` naming a champion already dead, and puts a
> unit down only where a killer is named.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client ignores `UnitDied` or `ChampionDied` naming a unit already dead, and puts a unit down only where a killer is named. For a champion's death that nobody caused, a server names as the killer the champion itself or an id the client does not hold: a client then counts the death and credits no one with the kill.
>
> A client counts a champion's kill from the `UnitDied` or `ChampionDied` that puts the champion down. A `ClientEvent` `died` or `championKillCounted` about the same death counts it again, so a server SHOULD NOT send either. `ChampionStats` replaces the count of kills, but not the count of kills in a row.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> Every unit `UnitDied` puts down dies.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server MUST NOT send `BuildingDied` for the nexus: a client removes the
> nexus some 4 seconds later while still using it, and fails.

<!-- holds from 1.0.0.58 up to 1.0.0.61 -->

> **In 1.0.0.58–1.0.0.60**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.72 up to 1.0.0.74 -->

> **In 1.0.0.72–1.0.0.73**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.72 up to 1.0.0.74 -->

> **In 1.0.0.72–1.0.0.73**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.70 up to 1.0.0.72 -->

> **In 1.0.0.70–1.0.0.71**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.70 up to 1.0.0.72 -->

> **In 1.0.0.70–1.0.0.71**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.63 up to 1.0.0.70 -->

> **In 1.0.0.63–1.0.0.69**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.63 up to 1.0.0.70 -->

> **In 1.0.0.63–1.0.0.69**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.61 up to 1.0.0.63 -->

> **In 1.0.0.61–1.0.0.62**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.61 up to 1.0.0.63 -->

> **In 1.0.0.61–1.0.0.62**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.82 up to 1.0.0.83 -->

> **In 1.0.0.82**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.82 up to 1.0.0.83 -->

> **In 1.0.0.82**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.81 up to 1.0.0.82 -->

> **In 1.0.0.81**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.81 up to 1.0.0.82 -->

> **In 1.0.0.81**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.79 up to 1.0.0.81 -->

> **In 1.0.0.79–1.0.0.80**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.79 up to 1.0.0.81 -->

> **In 1.0.0.79–1.0.0.80**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.75 up to 1.0.0.79 -->

> **In 1.0.0.75–1.0.0.78**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.75 up to 1.0.0.79 -->

> **In 1.0.0.75–1.0.0.78**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A killer a client does not hold still puts the unit down.

<!-- holds from 1.0.0.87 up to 1.0.0.97 -->

> **In 1.0.0.87–1.0.0.96**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.125 up to 1.0.0.126 -->

> **In 1.0.0.125**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.123 up to 1.0.0.124 -->

> **In 1.0.0.123**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.122 up to 1.0.0.123 -->

> **In 1.0.0.122**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.120 up to 1.0.0.122 -->

> **In 1.0.0.120–1.0.0.121**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.119 up to 1.0.0.120 -->

> **In 1.0.0.119**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.116 up to 1.0.0.117 -->

> **In 1.0.0.116**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.113 up to 1.0.0.116 -->

> **In 1.0.0.113–1.0.0.115**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.111 up to 1.0.0.113 -->

> **In 1.0.0.111–1.0.0.112**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead.

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A killer a client does not hold still puts the unit down. A death that credits no killer still stops the unit's cast and attack.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.151 up to 1.0.0.154 -->

> **In 1.0.0.151–1.0.0.153**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 1.0.0.154 up to 3.01.0.1 -->

> **In 1.0.0.154**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 3.01.0.1 up to 3.03.0.198 -->

> **In 3.01–3.02**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A death that credits no killer still stops the unit's cast and attack. Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk rather than dead, without its death animation or death screen.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Either `UnitDied` or `ChampionDied` can leave the unit standing as a husk
> rather than dead, without its death animation or death screen.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> An inhibitor's state, and how long it lasts, is `InhibitorState`.

<!-- holds from 0.9.22.14 up to 0.9.25.36 -->

> **In 0.9.22.14–0.9.25.35**
>
> What led to a death is `DeathHistory`. An inhibitor's state, and how long it lasts, is `InhibitorState`.

<!-- holds from 0.9.25.36 up to 3.12.0.251 -->

> **In 0.9.25.36–3.11**
>
> A server asks a client to draw the world without colour while its champion is down with `GreyscaleWhenDead`. What led to a death is `DeathHistory`. An inhibitor's state, and how long it lasts, is `InhibitorState`.

<!-- holds from 3.12.0.251 up to 4.20.0.315 -->

> **In 3.12–4.19**
>
> How long a champion stays down is `DeathTimer`. A server asks a client to draw the world without colour while its champion is down with `GreyscaleWhenDead`. What led to a death is `DeathHistory`. An inhibitor's state, and how long it lasts, is `InhibitorState`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> How long a champion stays down is `DeathTimer`. A server asks a client to draw the world without colour while its champion is down with `GreyscaleWhenDead`. What led to a death is `DeathHistory`. An inhibitor's state, and how long it lasts, is `InhibitorState`. A server also reports a death for what a client draws on its map with `UnitDiedOnMap`.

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

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the
> champion
> back where it stands.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the
> champion
> back where it stands.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the
> champion
> back where it stands.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the champion
> back at the first spawn point of its side, on the open ground nearest it.
> `Revived` brings back a champion that is not dead too, first stopping it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client reads nothing from `Revived` or `Respawned`: each brings the
> champion
> back where it stands.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server can also bring a dead champion back at a place of its choosing
> with `Respawned`, which keeps the champion's level, gold and spell ranks and
> restores its health.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A server can also bring a dead champion back at a place of its choosing with `Respawned`, which keeps the champion's level, gold and spell ranks and restores its health.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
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

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> ## Using a unit

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> ## Using a unit

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> ## Using a unit

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> ## Using a unit

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> ## Using a unit

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> ## Using a unit

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> ## Using a unit

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> ## Using a unit

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## Using a unit

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> ## Using a unit

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> How a player uses a unit that can be used.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> How a player uses a unit that can be used.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> How a player uses a unit that can be used.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> How a player uses a unit that can be used.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> How a player uses a unit that can be used.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> How a player uses a unit that can be used.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> How a player uses a unit that can be used.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> How a player uses a unit that can be used.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> How a player uses a unit that can be used.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> How a player uses a unit that can be used.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client sends `UseObject` as its player right-clicks a unit that can be used.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends `UseObject` at no other time.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client also sends `UseObject` for a unit its champion is attacking, as that
> unit changes side.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> A client also sends `UseObject` for a unit its champion is attacking, as that
> unit changes side.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client also sends `UseObject` for a unit its champion is attacking, as that
> unit changes side.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> As a champion, a minion or another unit with a mind changes side, a client
> sends `UseObject` naming it for every unit with a mind it holds that targets
> it, with that unit in the header. A building changing side sends none.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> As a unit changes side, a client sends `UseObject` naming it for every unit it
> holds that targets it, whether or not it can be used, and clears that target.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> As a unit changes side, a client sends `UseObject` naming it for every unit it
> holds that targets it, whether or not it can be used, and clears that target.

<!-- messages -->

# Spells

Casting, levelling spells, cooldowns, and the missiles casts send out.

## Casting

A client asks to cast from one of its champion's slots with `CastSpell`, at a point or at a unit.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.141 up to 1.0.0.147 -->

> **In 1.0.0.141–1.0.0.146**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A client reports a cooldown it sets by itself with `CooldownSet`.

<!-- holds from 1.0.0.147 up to 1.0.0.150 -->

> **In 1.0.0.147–1.0.0.149**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`, and, for a spell with uses, how many are left with `SpellCharges`.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`, and, for a spell with uses, how many are left with `SpellCharges`.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`, and, for a spell with uses, how many are left with `SpellCharges`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`, and, for a spell with uses, how many are left with `SpellCharges`.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server answers with `SpellCastAnswer`, which says the unit is casting and carries the whole casting: the spell, its level, its target, its timings and the missile it will send. `SpellCastAnswer` answers a cast; `CastSpell` alone shows nothing. A server then sets how long until the slot is ready with `SpellCooldown`, and, for a spell with uses, how many are left with `SpellCharges`.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 1.0.0.150 up to 3.14.0.700 -->

> **In 1.0.0.150–3.13**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client shows the cast from `SpellCastAnswer`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 1.0.0.61 up to 1.0.0.96 -->

> **In 1.0.0.61–1.0.0.95**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 1.0.0.127 up to 1.0.0.140 -->

> **In 1.0.0.127–1.0.0.139**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 1.0.0.141 up to 3.10.0.237 -->

> **In 1.0.0.141–3.9**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 3.11.0.306 up to 4.4.0.1858 -->

> **In 3.11–4.3**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> Which slots a client lets its player cast from at all is a value of the champion's.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Which slots a client lets its player cast from at all is a value of the champion's that [replication](replication.md) carries.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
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
> targets, and casts nothing. A server MUST NOT send one.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client fails on a casting record whose `size` differs from the bytes it takes, and a server MUST NOT send one.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 1.0.0.126 up to 3.7.0.328 -->

> **In 1.0.0.126–3.6**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client casts nothing for a casting record whose `size` differs from the bytes it takes.

<!-- holds from 1.0.0.126 up to 3.14.0.700 -->

> **In 1.0.0.126–3.13**
>
> The casting record names the spell by the hash of its name, and a client
> casts
> nothing for a spell it has not loaded.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The casting record names the spell by the hash of its name, and a client
> casts
> nothing for a spell it has not loaded.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The casting record names the spell by the hash of its name, and a client
> casts
> nothing for a spell it has not loaded.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `SpellCastAnswer` is both the answer to the client that asked and what every
> client sees of the cast; there is nothing else to send it. A client applies
> the cost and the cooldown only where the record names the caster. As the cast
> lets go, a client starts the slot's cooldown from the record, where that is
> longer than what remains, spends the record's cost, and launches the record's
> missile itself while the caster is in view.
>
> A cast the client takes also places the caster at the record's launch point,
> unless the record says to keep it, so a server sends where the caster stands.
>
> A client lets its player cast from a slot only where the spell in it has a
> level above zero, its castable bit is set, it is off cooldown, its cost is
> within the champion's mana, and the champion's action state allows casting.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `SpellCastAnswer` is both the answer to the client that asked and what every client sees of the cast; there is nothing else to send it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `SpellCastAnswer` is both the answer to the client that asked and what every
> client sees of the cast; there is nothing else to send it. A client applies
> the cost and the cooldown only where the record names the caster. As the cast
> lets go, a client starts the slot's cooldown from the record, where that is
> longer than what remains, spends the record's cost, and launches the record's
> missile itself while the caster is in view.
>
> A cast the client takes also places the caster at the record's launch point,
> unless the record says to keep it, so a server sends where the caster stands.
>
> A client lets its player cast from a slot only where the spell in it has a
> level above zero, its castable bit is set, it is off cooldown, its cost is
> within the champion's mana, and the champion's action state allows casting.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A record whose sync id the client takes places the caster even where its size
> is wrong or its spell is not loaded, though nothing is cast. The caster jumps
> to the launch point only where it stands more than 400 units from it, and
> otherwise moves there.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A spell held down before it is let go charges where the cast answer leaves its flags clear. While it charges, a client sends `SpellCharge` with the cursor's position, and once more as the charge ends.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A spell held down before it is let go charges where the cast answer leaves its flags clear.

<!-- holds from 1.0.0.150 up to 4.18.0.271 -->

> **In 1.0.0.150–4.17**
>
> A spell held down before it is let go charges where the cast answer leaves its flags clear. While it charges, a client sends `SpellCharge` with the cursor's position, and once more as the charge ends.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A spell held down before it is let go charges where the cast answer leaves its flags clear.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A spell held down before it is let go charges where the cast answer leaves its flags clear. While it charges, a client sends `SpellCharge` with the cursor's position, and once more as the charge ends.

<!-- holds from 0.8.13.26 up to 1.0.0.126 -->

> **In 0.8.13.26–1.0.0.125**
>
> A server sets which spells a unit casts by itself with `Autocast`.

<!-- holds from 1.0.0.126 up to 4.20.0.315 -->

> **In 1.0.0.126–4.19**
>
> A server ends a spell's aiming on a client with `CancelTargeting`, and sets which spells a unit casts by itself with `Autocast`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server ends a spell's aiming on a client with `CancelTargeting`, shows and takes away a spell's targeter on a client's own champion with `SpellTargeterShown` and `SpellTargeterHidden`, and sets which spells a unit casts by itself with `Autocast`.

## Levelling

A client asks to put a point into a spell with `UpgradeSpell`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> The spell points a champion has to spend are what `LevelUp` carries.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers with `SpellUpgraded`, which carries the new level. The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server answers with `SpellUpgraded`, which carries the new level. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server answers with `SpellUpgraded`, which carries the new level; `SpellLevel` sets a level outright. The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server answers with `SpellUpgraded`, which carries the new level; `SpellLevel` sets a level outright. The spell points a champion has to spend are what `LevelUp` carries. A server can set how far each spell can be raised, and at which champion levels, with `SpellRankLimits`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> A server answers with `SpellUpgraded`, and a client shows the new level. A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A server answers with `SpellUpgraded`, and a client shows the new level. A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 3.13.0.399 up to 4.18.0.271 -->

> **In 3.13–4.17**
>
> A client spends the point as it sends `UpgradeSpell`.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A command its player types sends `UpgradeSpell` without checking anything.

<!-- holds from 1.0.0.72 up to 1.0.0.74 -->

> **In 1.0.0.72–1.0.0.73**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.70 up to 1.0.0.72 -->

> **In 1.0.0.70–1.0.0.71**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.63 up to 1.0.0.70 -->

> **In 1.0.0.63–1.0.0.69**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 1.0.0.61 up to 1.0.0.63 -->

> **In 1.0.0.61–1.0.0.62**
>
> A server answers with `SpellUpgraded`, and a client shows the new level.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client asks only where the champion has a point to spend, is of the level
> the slot requires, and the spell is below its highest level. A request a
> server never answers leaves the level as it was and the point spent, until
> the next `SpellUpgraded` or `LevelUp`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client asks only where the champion has a point to spend, is of the level
> the slot requires, and the spell is below its highest level. A request a
> server never answers leaves the level as it was and the point spent, until
> the next `SpellUpgraded` or `LevelUp`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client asks only where the champion has a point to spend, is of the level
> the slot requires, and the spell is below its highest level. A request a
> server never answers leaves the level as it was and the point spent, until
> the next `SpellUpgraded` or `LevelUp`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A client asks only where the champion has a point to spend, is of the level the slot requires, and the spell is below its highest level.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client asks only where the champion has a point to spend, is of the level
> the slot requires, and the spell is below its highest level. A request a
> server never answers leaves the level as it was and the point spent, until
> the next `SpellUpgraded` or `LevelUp`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client also sends `UpgradeSpell` for a point of a separate kind the champion
> holds, and spends no spell point for it.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## What a slot holds

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> What a spell slot holds, and how it changes.

<!-- holds from 0.9.22.14 up to 0.9.25.21 -->

> **In 0.9.22.14–0.9.25.20**
>
> `SpellTargetingChanged` changes one thing about a spell already in a slot.

<!-- holds from 0.9.25.21 up to 0.9.25.36 -->

> **In 0.9.25.21–0.9.25.35**
>
> `SpellTargetingChanged` changes one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 0.9.25.36 up to 1.0.0.117 -->

> **In 0.9.25.36–1.0.0.116**
>
> `SpellTargetingChanged` and `SpellNameChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> `SpellTargetingChanged`, `SpellNameChanged` and `SpellIconChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.119 up to 1.0.0.124 -->

> **In 1.0.0.119–1.0.0.123**
>
> `SpellTargetingChanged`, `SpellNameChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.124 up to 1.0.0.135 -->

> **In 1.0.0.124–1.0.0.134**
>
> `SpellInSlot` puts a spell in a slot. `SpellTargetingChanged`, `SpellNameChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.135 up to 1.0.0.138 -->

> **In 1.0.0.135–1.0.0.137**
>
> `SpellInSlot` puts a spell in a slot. `SpellTargetingChanged`, `SpellNameChanged`, `SpellRangeChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.138 up to 1.0.0.150 -->

> **In 1.0.0.138–1.0.0.149**
>
> `SpellInSlot` puts a spell in a slot. `SpellTargetingChanged`, `SpellNameChanged`, `SpellIconChanged` and `SpellOffsetTargetChanged` each change one thing about a spell already in a slot. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> `SpellInSlot` puts a spell in a slot. `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from. `SpellNumbers` fills in the numbers a client shows beside a unit's spells.

<!-- holds from 3.7.0.328 up to 3.9.0.491 -->

> **In 3.7–3.8**
>
> `SpellInSlot` puts a spell in a slot. `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from. `SpellNumbers` fills in the numbers a client shows beside a unit's spells, and `SpellCostChanged` changes what a spell costs.

<!-- holds from 3.9.0.491 up to 3.13.0.399 -->

> **In 3.9–3.12**
>
> `SpellInSlot` puts a spell in a slot. `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from. `SpellNumbers` fills in the numbers a client shows beside a unit's spells, and `SpellCostChanged` changes what a spell costs. A server can also draw rings around its player's cursor with `CursorRings`.

<!-- holds from 3.13.0.399 up to 4.20.0.315 -->

> **In 3.13–4.19**
>
> `SpellInSlot` puts a spell in a slot. `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from. `SpellToggled` turns a spell on or off, `SpellNumbers` fills in the numbers a client shows beside a unit's spells, and `SpellCostChanged` changes what a spell costs. A server can also draw rings around its player's cursor with `CursorRings`.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `SpellInSlot` puts a spell in a slot. `SpellSlotChanged` changes one thing about a spell already there: how it is aimed, its name, its ranges, its icon, or the units it is cast from. `SpellSlotChangedForOwner` changes a slot as `SpellSlotChanged` does, for the owner's client alone. `SpellToggled` turns a spell on or off, `SpellNumbers` fills in the numbers a client shows beside a unit's spells, and `SpellCostChanged` changes what a spell costs. A server can also draw rings around its player's cursor with `CursorRings`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client ignores a `SpellInSlot` naming a marker.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A marker has no slots. A server MUST NOT send `SpellInSlot` naming a marker: a
> client fails on it, whatever the slot.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A marker has no slots.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A marker has no slots. A server MUST NOT send `SpellInSlot` naming a marker: a
> client fails on it, whatever the slot.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server MUST NOT set `summonerSlots` in `SpellNameChanged` or
> `SpellTargetingChanged` for a unit with no summoner slots: a client fails on
> it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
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

<!-- holds from 3.14.0.700 up to 4.11.0.386 -->

> **In 3.14–4.10**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it; `MissileLaunched` says the missile a swing or a cast prepared has left the unit. A server changes what a missile flies at with `MissileRetarget` and how fast with `MissileSpeed`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A missile that bounces from unit to unit does so with `BounceMissile`, and a server can name in advance the units a chain missile will strike with `ChainTargets`. `MissileCourse` sets where a missile starts and how fast it flies, and restarts its flight.

<!-- holds from 4.11.0.386 up to 4.21.0.0 -->

> **In 4.11–4.20**
>
> `MissileState` says where one is and what it is doing, with the casting that sent it; `MissileLaunched` says the missile a swing or a cast prepared has left the unit. A server changes what a missile flies at with `MissileRetarget` and how fast with `MissileSpeed`, says what it struck with `MissileHits`, and is rid of it with `DestroyMissile`. A missile that bounces from unit to unit does so with `BounceMissile`, and a server can name in advance the units a chain missile will strike with `ChainTargets`.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client sends no `MissileReport`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.126 up to 1.0.0.133 -->

> **In 1.0.0.126–1.0.0.132**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`, which a server MAY ignore. Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`, which a server MAY ignore. Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`, which a server MAY ignore. Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client reports where a missile that flies straight is, and where it is
> going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`, which a server MAY ignore. Only a scripted missile acts on `MissileCourse`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client reports where a missile that flies straight is, and where it is going, with `MissileReport`, which a server MAY ignore.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> Only a missile that flies straight acts on `MissileHits`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.6.0.388 up to 3.11.0.306 -->

> **In 3.6–3.10**
>
> Only a scripted missile acts on `MissileCourse`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Only a scripted missile acts on `MissileCourse`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Only a scripted missile acts on `MissileCourse`.

<!-- messages -->

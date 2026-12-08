# Ordering and acknowledgement

What arrives in what order, which numbers say that one statement supersedes
another, and what a client answers with.

## Across channels

<!-- holds from 0.8.13.26 up to 4.21.0.0 -->

> **In 0.8.13.26–4.20**
>
> The transport delivers a channel's reliable messages in the order they were sent, and drops an unreliable message that arrives after a later one on the same channel.

Nothing orders one channel against another.

<!-- holds from 0.8.13.26 up to 1.0.0.150 -->

> **In 0.8.13.26–1.0.0.149**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on, and holds none back for later but the paths [Objects and identifiers](objects.md) names.

<!-- holds from 1.0.0.151 up to 3.10.0.237 -->

> **In 1.0.0.151–3.9**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on, and holds none back for later but the paths [Objects and identifiers](objects.md) names.

<!-- holds from 3.11.0.306 up to 4.4.0.1858 -->

> **In 3.11–4.3**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> A client acts on game messages in the order they arrive, whichever channel they arrive on, and holds none back for later but the paths [Objects and identifiers](objects.md) names.

A message that arrives before the message creating what it names is lost, but for what [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says. So:

- A server MUST send the message creating an object before any message naming
  it.
- A server MUST NOT rely on a message on one channel arriving before a message
  sent later on another. Where one depends on the other, a server sends both
  on one reliable channel, or sends the second once the transport has
  acknowledged the first.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client does not hold is not simply lost. A client leaves that record's path unread, so every later record in that group is read from the wrong place. The group's `WaypointAck` is still sent.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client does not hold is not simply lost. A client leaves that record's path unread, so every later record in that group is read from the wrong place. The group's `WaypointAck` is still sent.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client does not hold is not simply lost. A client leaves that record's path unread, so every later record in that group is read from the wrong place. The group's `WaypointAck` is still sent.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client does not hold is not simply lost. A client leaves that record's path unread, so every later record in that group is read from the wrong place. The group's `WaypointAck` is still sent.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client does not hold is not simply lost. A client leaves that record's path unread, so every later record in that group is read from the wrong place. The group's `WaypointAck` is still sent.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A `WaypointGroup` or `WaypointGroupAtSpeed` record naming a unit the client
> does not hold is not simply lost. A client leaves that record's path unread,
> so every later record in that group is read from the wrong place. The group's
> `WaypointAck` is still sent.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 1.0.0.86 up to 1.0.0.127 -->

> **In 1.0.0.86–1.0.0.126**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The messages creating a unit travel reliably on the events channel, while `Replication` and `WaypointGroup` travel unreliably on the transient channel, so either can overtake the message creating the unit it names. A `Replication` batch skips a unit the client does not hold, and goes unanswered (see below), so a server sends a newly created unit's values again until a batch naming it is answered.

## Numbers that supersede

Several messages carry a `syncId`: a number that lets a client tell a newer
statement from an older one, or a server tell which statement an answer is
for. Each family keeps its own numbers, and compares them in its own way.

<!-- holds from 0.8.13.26 up to 0.9.25.24 -->

> **In 0.8.13.26–0.9.25.23**
>
> | Family | Carried by              | Counted                                   | A client takes a statement |
> | ------ | ----------------------- | ----------------------------------------- | -------------------------- |
> | View   | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)    |

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> | Family      | Carried by              | Counted                                   | A client takes a statement                                                                              |
> | ----------- | ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
> | Replication | `Replication`           | per unit and per group of values, from 0  | whose number is greater than the last taken for that unit and group, with no wrapping: 0 is never taken |
> | View        | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)                                                                                 |

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> | Family | Carried by              | Counted                                   | A client takes a statement |
> | ------ | ----------------------- | ----------------------------------------- | -------------------------- |
> | View   | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)    |

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> | Family      | Carried by              | Counted                                   | A client takes a statement                                                                              |
> | ----------- | ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
> | Replication | `Replication`           | per unit and per group of values, from 0  | whose number is greater than the last taken for that unit and group, with no wrapping: 0 is never taken |
> | View        | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)                                                                                 |

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> | Family | Carried by              | Counted                                   | A client takes a statement |
> | ------ | ----------------------- | ----------------------------------------- | -------------------------- |
> | View   | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)    |

<!-- holds from 1.0.0.86 up to 4.18.0.271 -->

> **In 1.0.0.86–4.17**
>
> | Family      | Carried by              | Counted                                   | A client takes a statement                                                                              |
> | ----------- | ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
> | Replication | `Replication`           | per unit and per group of values, from 0  | whose number is greater than the last taken for that unit and group, with no wrapping: 0 is never taken |
> | View        | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)                                                                                 |

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> | Family | Carried by              | Counted                                   | A client takes a statement |
> | ------ | ----------------------- | ----------------------------------------- | -------------------------- |
> | View   | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)    |

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> | Family      | Carried by              | Counted                                   | A client takes a statement                                                                              |
> | ----------- | ----------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
> | Replication | `Replication`           | per unit and per group of values, from 0  | whose number is greater than the last taken for that unit and group, with no wrapping: 0 is never taken |
> | View        | `Camera`, from a client | per client, counting up as the view moves | (a client's own report)                                                                                 |

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client compares no numbers on movements: it takes every path as it
> arrives, whatever `syncId` it carries.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`,
> `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and
> `SpellCastAnswer` where they carry one, share one count per unit, from -1. A
> client takes a statement whose number is equal to the unit's or ahead of it;
> a number 2<sup>30</sup> or more behind counts as ahead, so the count can
> wrap. A group of movements carries one `syncId` for every unit in it. A
> server MUST give each statement about a unit a number equal to or ahead of
> the last it gave that unit.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A group of movements carries one `syncId` for every unit in it.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`,
> `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and
> `SpellCastAnswer` where they carry one, share one count per unit, from -1. A
> client takes a statement whose number is equal to the unit's or ahead of it;
> a number 2<sup>30</sup> or more behind counts as ahead, so the count can
> wrap. A group of movements carries one `syncId` for every unit in it. A
> server MUST give each statement about a unit a number equal to or ahead of
> the last it gave that unit.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A group of movements carries one `syncId` for every unit in it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`,
> `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and
> `SpellCastAnswer` where they carry one, share one count per unit, from -1. A
> client takes a statement whose number is equal to the unit's or ahead of it;
> a number 2<sup>30</sup> or more behind counts as ahead, so the count can
> wrap. A group of movements carries one `syncId` for every unit in it. A
> server MUST give each statement about a unit a number equal to or ahead of
> the last it gave that unit.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A group of movements carries one `syncId` for every unit in it.

<!-- holds from 1.0.0.110 up to 1.0.0.127 -->

> **In 1.0.0.110–1.0.0.126**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A client takes a statement whose number is equal to the unit's or ahead of it; a number 2<sup>30</sup> or more behind counts as ahead, so the count can wrap. A group of movements carries one `syncId` for every unit in it. A server MUST give each statement about a unit a number equal to or ahead of the last it gave that unit.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A group of movements carries one `syncId` for every unit in it.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` where it carries one, share one count per unit, from -1. A client takes a statement whose number is equal to the unit's or ahead of it; a number 2<sup>30</sup> or more behind counts as ahead, so the count can wrap. A group of movements carries one `syncId` for every unit in it. A server MUST give each statement about a unit a number equal to or ahead of the last it gave that unit.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A group of movements carries one `syncId` for every unit in it.

<!-- holds from 1.0.0.140 up to 4.5.0.260 -->

> **In 1.0.0.140–4.4**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A client takes a statement whose number is equal to the unit's or ahead of it; a number 2<sup>30</sup> or more behind counts as ahead, so the count can wrap. A group of movements carries one `syncId` for every unit in it. A server MUST give each statement about a unit a number equal to or ahead of the last it gave that unit.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A group of movements carries one `syncId` for every unit in it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`,
> `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and
> `SpellCastAnswer` where they carry one, share one count per unit, from -1. A
> client takes a statement whose number is equal to the unit's or ahead of it;
> a number 2<sup>30</sup> or more behind counts as ahead, so the count can
> wrap. A group of movements carries one `syncId` for every unit in it. A
> server MUST give each statement about a unit a number equal to or ahead of
> the last it gave that unit.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`, `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and `SpellCastAnswer` where they carry one, share one count per unit, from -1. A group of movements carries one `syncId` for every unit in it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `WaypointGroup`, `WaypointGroupAtSpeed`,
> `Path`, `PathWithSpeed`, `EnterSight`, and `UnitStopped` and
> `SpellCastAnswer` where they carry one, share one count per unit, from -1. A
> client takes a statement whose number is equal to the unit's or ahead of it;
> a number 2<sup>30</sup> or more behind counts as ahead, so the count can
> wrap. A group of movements carries one `syncId` for every unit in it. A
> server MUST give each statement about a unit a number equal to or ahead of
> the last it gave that unit.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client compares a `PathWithSpeed`'s number with its unit's count but does
> not advance the count to it.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client compares a `PathWithSpeed`'s number with its unit's count.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client compares a `PathWithSpeed`'s number with its unit's count.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client compares a `PathWithSpeed`'s number with its unit's count but does
> not advance the count to it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A view report's number is one byte, and goes from 255 back to 0.

A statement a client does not take changes nothing; what follows it still
applies.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 1.0.0.86 up to 1.0.0.127 -->

> **In 1.0.0.86–1.0.0.126**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> For replication, a server MUST give each batch carrying a unit a number greater than the last batch carrying that unit, and MUST NOT give one 0. A server SHOULD give every batch a number of its own, so that a `TransientAck` names one batch.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> ## What a client answers

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> ## What a client answers

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> ## What a client answers

<!-- holds from 1.0.0.86 up to 1.0.0.127 -->

> **In 1.0.0.86–1.0.0.126**
>
> ## What a client answers

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> ## What a client answers

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> ## What a client answers

<!-- holds from 1.0.0.150 up to 3.11.0.306 -->

> **In 1.0.0.150–3.10**
>
> ## What a client answers

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> ## What a client answers

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## What a client answers

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> ## What a client answers

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `ClockSync`         | `ClockReply`, on the clock channel                                       |

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `Replication`       | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`         | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `Replication`       | `TransientAck`, only where every unit the batch names is held            |

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `Replication`       | `TransientAck`, only where every unit the batch names is held            |

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> | A server sends | A client answers                                              |
> | -------------- | ------------------------------------------------------------- |
> | `Replication`  | `TransientAck`, only where every unit the batch names is held |

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `ClockSync`         | `ClockReply`, on the clock channel                                       |

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `ClockSync`         | `ClockReply`, on the clock channel                                       |

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> | A server sends | A client answers                   |
> | -------------- | ---------------------------------- |
> | `ClockSync`    | `ClockReply`, on the clock channel |

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> | A server sends      | A client answers                                                         |
> | ------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer` | nothing; it asks again with `QueryStatus` until told the server is ready |

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> | A server sends                          | A client answers                                                         |
> | --------------------------------------- | ------------------------------------------------------------------------ |
> | `QueryStatusAnswer`                     | nothing; it asks again with `QueryStatus` until told the server is ready |
> | `WaypointGroup`, `WaypointGroupAtSpeed` | `WaypointAck` for each group, taken or not (see [Movement](movement.md)) |
> | `Replication`                           | `TransientAck`, only where every unit the batch names is held            |
> | `ClockSync`                             | `ClockReply`, on the clock channel                                       |

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client sends the answers above when it plays a match.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client sends the answers above when it plays a match.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client sends the answers above when it plays a match.

<!-- holds from 1.0.0.86 up to 1.0.0.126 -->

> **In 1.0.0.86–1.0.0.125**
>
> A client sends the answers above when it plays a match.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.150 up to 3.11.0.306 -->

> **In 1.0.0.150–3.10**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A client sends the answers above when it plays a match, not while it plays back a stream.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it plays a match.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match, not while it plays back a stream.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match, not while it plays back a stream.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), when it
> plays a match, not while it plays back a stream.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), sent
> before it decides whether to take the path, and sent while it plays back a
> stream too.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client also answers each `Path` and `PathWithSpeed` for a unit it holds,
> taken or not, with a `WaypointAck` carrying its `syncId` (see
> [Movement](movement.md)), sent before it decides whether to take the path.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client also answers each `Path` and `PathWithSpeed`, taken or not, with a
> `WaypointAck` carrying its `syncId` (see [Movement](movement.md)), sent
> before it decides whether to take the path.

## What a server answers

Answers to a client's view reports.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client sends its latest view report again and again, without waiting for a
> round trip or for its view to move, until a server answers it with
> `CameraAck` carrying its number.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0, and sends its
> report numbered 0 again until its view moves on and a later report is
> answered.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0, and sends its
> report numbered 0 again until its view moves on and a later report is
> answered.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0, and sends its
> report numbered 0 again until its view moves on and a later report is
> answered.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0, and sends its
> report numbered 0 again until its view moves on and a later report is
> answered.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.
> After a `CameraAck` carrying 255 it never takes one carrying 0, and sends its
> report numbered 0 again until its view moves on and a later report is
> answered.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a second apart, until a server answers it with `CameraAck`, carrying its number.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client sends a view report again, twice the round trip time plus 1/30 of a
> second apart, until a server answers it with `CameraAck`, carrying its number.

# Time

Which clocks a match runs on, and which of them each time on the wire is
measured against.

## How a time is carried

A time is in seconds, as a 32-bit float, unless its definition says otherwise.
A field is either a moment, read against a clock, or a duration, which starts
when the message arrives. Every definition says which.

<!-- holds from 3.03.0.198 up to 3.04.0.78, from 3.12.0.251 up to 5.1.0.0 -->

> **In 3.03, 3.12–4.21**
>
> A stream's chunk and key frame intervals (`StreamMetadata`) are in
> milliseconds.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> The time between two of a stream's records (`StreamRecord`) is in
> milliseconds.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> `MapPropChanged` gives when its change begins in milliseconds of match time.

## The match clock

The match runs on a server's clock, which counts seconds from 0 as play begins.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150, 3.03–3.10, 3.13, 4.4–4.17, 4.20–4.21**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03–3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96,
     from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.127 up to 1.0.0.132, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.11.0.306 up to 3.13.0.399,
     from 3.14.0.700 up to 4.4.0.1858, from 4.18.0.271 up to 4.20.0.315 -->

> **In 0.9.22.14–0.9.25.23, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.87–1.0.0.95, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.11–3.12, 3.14–4.3, 4.18–4.19**
>
> `ClockSync` states where it stands.

A server can report the round trip it measured with `ClockConvergence`.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36,
     from 1.0.0.25 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 1.0.0.127,
     from 1.0.0.132 up to 3.11.0.306, from 3.13.0.399 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96–1.0.0.126, 1.0.0.132–3.10, 3.13–4.17, 4.20**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.127, from 1.0.0.132 up to 3.11.0.306, from 4.20.0.315 up to 4.21.0.379 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96–1.0.0.126, 1.0.0.132–3.10, 4.20**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.11.0.306, from 4.20.0.315 up to 4.21.0.379 -->

> **In 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150, 3.03–3.10, 4.20**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a
> client that has had none takes `ClockSync` as it stands. A server SHOULD send
> `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the
> time it took to arrive.

<!-- holds from 1.0.0.97 up to 1.0.0.110, from 1.0.0.111 up to 1.0.0.126,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150, 3.03–3.10, 3.13, 4.4–4.17, 4.20–4.21**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client's match clock starts at 0 as the client finishes loading, and runs
> on the client's own timer from then; a `ClockSync` sets it wherever it
> stands.

<!-- holds from 0.9.25.24 up to 1.0.0.141, from 3.03.0.198 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 0.9.25.24–1.0.0.140, 3.03–4.17, 4.20**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.141–1.0.0.149, 1.0.0.151–3.02**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and each later `ClockSync` sets it again, however long a server leaves between them.

<!-- holds from 0.9.25.36 up to 1.0.0.25, from 1.0.0.61 up to 1.0.0.74,
     from 1.0.0.75 up to 1.0.0.86, from 1.0.0.97 up to 1.0.0.110,
     from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.7.0.328 up to 3.10.0.237 -->

> **In 0.9.25.36–1.0.0.24, 1.0.0.61–1.0.0.73, 1.0.0.75–1.0.0.85, 1.0.0.97–1.0.0.109, 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Once a `StartGame` sets `rules.fixedStep`, a client's match clock instead runs in steps of 0.0333433 seconds a frame. A `ClockSync` still sets the clock to the time it carries, plus the allowance.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.97,
     from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client holds the speed `GameSpeed` gives to between 0 and 10 times normal,
> except while it plays back a stream.

<!-- holds from 4.17.0.233 up to 4.21.0.379 -->

> **In 4.17–4.20**
>
> `GameSpeed` sets the pace of the match clock. A server that runs a match at
> other than normal speed MUST send `GameSpeed` with that speed, or a client's
> match clock runs apart from its own.

A client shows the match's time counted from the moment on the match clock at
which the match began.

<!-- holds from 0.8.13.26 up to 0.9.22.14, from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.8.13.26–0.9.22.13, 0.9.25.24–0.9.25.35**
>
> A client takes that moment from its own match clock, once, as it starts to run
> the match.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.140 up to 1.0.0.141,
     from 3.03.0.198 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.126, 1.0.0.140, 3.03–3.6, 3.10**
>
> `MatchStarted` gives that moment. Until it arrives, a client uses the match
> clock's current reading for that moment, and a `MatchStarted` arriving later
> replaces it. While the match clock is before that moment, a client shows a
> negative time.

<!-- holds from 1.0.0.127 up to 1.0.0.132, from 1.0.0.133 up to 1.0.0.140,
     from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 4.4.0.1858 up to 5.1.0.0 -->

> **In 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 4.4–4.21**
>
> `MatchStarted` gives that moment.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.132, 1.0.0.150**
>
> `MatchStarted` gives that moment. Until it arrives, a client uses the match
> clock's reading for that moment, taken once as it starts to run the match, and
> a `MatchStarted` arriving later replaces it. While the match clock is before
> that moment, a client shows a negative time.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `MatchStarted` gives that moment. Until it arrives, a client uses the match
> clock's current reading for that moment, and a `MatchStarted` arriving later
> replaces it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Until `MatchStarted` arrives, a client uses the match clock's reading for that
> moment, taken once as it starts to run the match. While the match clock is
> before that moment, a client shows a negative time.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Until `MatchStarted` arrives, a client uses the match clock's current reading
> for that moment, and a `MatchStarted` arriving later replaces it. While the
> match clock is before that moment, a client shows a negative time.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> Moments on the match clock include:

<!-- holds from 1.0.0.110 up to 3.10.0.237,
     from 3.11.0.306 up to 4.4.0.1858 -->

> **In 1.0.0.110–3.9, 3.11–4.3**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one).

<!-- holds from 3.10.0.237 up to 3.11.0.306, from 4.4.0.1858 up to 4.9.0.239,
     from 4.18.0.271 up to 4.20.0.315, from 4.21.0.379 up to 5.1.0.0 -->

> **In 3.10, 4.4–4.8, 4.18–4.19, 4.21**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see
>   [Replication](replication.md)), counted as said below.

<!-- holds from 4.9.0.239 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.9–4.17, 4.20**
>
> - when a monster arrives (`CreateNeutral`'s `spawnAt`, where it carries one),
>   counted as said below;
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see
>   [Replication](replication.md)), counted as said below.

<!-- holds from 1.0.0.110 up to 5.1.0.0 -->

> **In 1.0.0.110–4.21**
>
> When an assisting unit last dealt damage (`ClientEvent`) is a moment on the match clock too.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700 -->

> **In 1.0.0.110, 1.0.0.126, 1.0.0.132–1.0.0.140, 1.0.0.150, 3.03–3.10, 3.13**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client reads when a champion's passive comes off cooldown as match time, counted from the moment `MatchStarted` gives, and a server MUST state it so.

<!-- holds from 4.9.0.239 up to 5.1.0.0 -->

> **In 4.9–4.21**
>
> A client reads when a monster arrives as match time, counted from the moment
> `MatchStarted` gives, and a server MUST state it so.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## The game clock
>
> A client also runs a game clock of its own, whose pace `GameSpeed` sets,
> from 0 to 10 times normal, and which `ClockSync` does not set. How long a
> unit
> stays dead, how long an object lives, and how long a client waits before
> removing a dead unit (see [Objects and identifiers](objects.md)) run on it. A
> server that runs a match at other than normal speed MUST send `GameSpeed`
> with that speed, or those durations run apart from its own. It MUST NOT send a speed of 0: the clock stops, and a later `GameSpeed` does not start it again.

<!-- holds from 4.17.0.233 up to 4.21.0.379 -->

> **In 4.17–4.20**
>
> ## The game clock
>
> A client also runs a game clock of its own, whose pace `GameSpeed` sets,
> from 0 to 10 times normal, and which `ClockSync` does not set. How long a
> unit
> stays dead, how long an object lives, and how long a client waits before
> removing a dead unit (see [Objects and identifiers](objects.md)) run on it. A
> server that runs a match at other than normal speed MUST send `GameSpeed`
> with that speed, or those durations run apart from its own. It MUST NOT send a speed of 0: the clock stops, and neither a later `GameSpeed` nor `Resumed` alone starts it again.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The limit holds only in a match a client plays: while it watches a match,
> from a stream or a replay, it takes whatever speed `GameSpeed` gives.

<!-- holds from 4.17.0.233 up to 4.21.0.379 -->

> **In 4.17–4.20**
>
> The limit of 0 to 10 holds in a match a client plays: while it plays back a
> stream, it takes whatever speed `GameSpeed` gives.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> ## A stream's clock
>
> A watching client plays a stream against a clock of the stream's own, which
> the stream's records set (see [Watching a match](spectating.md)).

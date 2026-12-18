# Time

Which clocks a match runs on, and which of them each time on the wire is
measured against.

## How a time is carried

A time is in seconds, as a 32-bit float, unless its definition says otherwise.
A field is either a moment, read against a clock, or a duration, which starts
when the message arrives. Every definition says which.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> Exceptions:
>
> A stream's chunk and key frame intervals (`StreamMetadata`) are in
> milliseconds.

<!-- holds from 3.12.0.251 up to 4.21.0.0 -->

> **In 3.12–4.20**
>
> Exceptions:
>
> A stream's chunk and key frame intervals (`StreamMetadata`) are in
> milliseconds.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> The time between two of a stream's records (`StreamRecord`) is in
> milliseconds.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `MapPropChanged` gives when its change begins in milliseconds of match time.

## The match clock

The match runs on a server's clock, which counts seconds from 0 as play begins.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> `ClockSync` states where it stands.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `ClockSync` states where it stands.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `ClockSync` states where it stands.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> `ClockSync` states where it stands.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `ClockSync` states where it stands.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `ClockSync` states where it stands.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `ClockSync` states where it stands, and a client sets its own clock to that, plus its allowance for how late the statement arrived. A server measures the round trip from the client's answers (see [Ordering](ordering.md)).

A server can report the round trip it measured with `ClockConvergence`.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 1.0.0.132 up to 3.11.0.306 -->

> **In 1.0.0.132–3.10**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A client takes the round trip `ClockConvergence` reports into its allowance for lateness.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client takes the round trip `ClockConvergence` reports into its allowance
> for lateness.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.132 up to 3.11.0.306 -->

> **In 1.0.0.132–3.10**
>
> Each `ClockConvergence` sets a client's allowance to 0.8 times what it was
> plus 0.1 times the round trip it reports.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a
> client that has had none takes `ClockSync` as it stands. A server SHOULD send
> `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the
> time it took to arrive.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a
> client that has had none takes `ClockSync` as it stands. A server SHOULD send
> `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the
> time it took to arrive.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a
> client that has had none takes `ClockSync` as it stands. A server SHOULD send
> `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the
> time it took to arrive.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a client that has had none takes `ClockSync` as it stands. A server SHOULD send `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the time it took to arrive.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a client that has had none takes `ClockSync` as it stands. A server SHOULD send `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the time it took to arrive.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it.

<!-- holds from 3.03.0.198 up to 3.11.0.306 -->

> **In 3.03–3.10**
>
> The allowance starts at 0, and nothing but `ClockConvergence` changes it: a client that has had none takes `ClockSync` as it stands. A server SHOULD send `ClockConvergence`, or each `ClockSync` sets a client's clock behind by the time it took to arrive.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 3.03.0.198 up to 3.11.0.306 -->

> **In 3.03–3.10**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server sends `ClockSync` with 0 as play begins, and again whenever it means a client's clock to catch up with its own.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client's match clock starts at 0 as the client finishes loading, and runs
> on the client's own timer from then; a `ClockSync` sets it wherever it
> stands.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and each later `ClockSync` sets it again, however long a server leaves between them.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them. `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A client's match clock does not run until the first `ClockSync` arrives,
> which
> sets it. After that it runs on the client's own timer, and a later
> `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> Once a `StartGame` sets `rules.fixedStep`, a client's match clock instead runs in steps of 0.0333433 seconds a frame. A `ClockSync` still sets the clock to the time it carries, plus the allowance.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A client's match clock does not run until the first `ClockSync` arrives, which sets it. After that it runs on the client's own timer, and a later `ClockSync` only corrects it, however long a server leaves between them.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `GameSpeed` sets the pace of the match clock ([The match](match.md#holding-and-resuming) says what a hold does to it).

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `GameSpeed` sets the pace of the match clock
> ([The match](match.md#holding-and-resuming) says what a hold does to it). A
> server that runs a match at other than normal speed
> MUST send `GameSpeed` with that speed, or a client's match clock runs apart
> from its own.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client runs no clock but the match clock, and takes whatever speed
> `GameSpeed` gives.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client holds the speed `GameSpeed` gives to between 0 and 10 times normal,
> except while it plays back a stream.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `GameSpeed` sets the pace of the match clock. A server that runs a match at
> other than normal speed MUST send `GameSpeed` with that speed, or a client's
> match clock runs apart from its own.

A client shows the match's time counted from the moment on the match clock at
which the match began.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client takes that moment from its own match clock, once, as its game loop
> runs.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client takes that moment from its own match clock, once, as its game loop
> runs.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading as its game loop runs, and a `MatchStarted` arriving later
> replaces it. While the match clock is before that moment, a client shows a
> negative time.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `MatchStarted` gives that moment.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading once, as its game loop begins, and a `MatchStarted` arriving
> later replaces it. While the match clock is before that moment, a client shows
> a negative time.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `MatchStarted` gives that moment.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading as its game loop runs, and a `MatchStarted` arriving later
> replaces it. While the match clock is before that moment, a client shows a
> negative time.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `MatchStarted` gives that moment.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading once, as its game loop begins, and a `MatchStarted` arriving
> later replaces it. While the match clock is before that moment, a client
> shows a negative time.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `MatchStarted` gives that moment.

<!-- holds from 3.03.0.198 up to 3.7.0.328 -->

> **In 3.03–3.6**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading as its game loop runs, and a `MatchStarted` arriving later
> replaces it. While the match clock is before that moment, a client shows a
> negative time.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match clock's reading as its game loop runs, and a `MatchStarted` arriving later replaces it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `MatchStarted` gives that moment. Until it arrives, a client takes the match
> clock's reading as its game loop runs, and a `MatchStarted` arriving later
> replaces it. While the match clock is before that moment, a client shows a
> negative time.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> `MatchStarted` gives that moment.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Until `MatchStarted` arrives, a client takes the match clock's reading once,
> as its game loop runs. While the match clock is before that moment, a client
> shows a negative time.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Until `MatchStarted` arrives, a client takes the match clock's reading as its
> game loop runs, and a `MatchStarted` arriving later replaces it. While the
> match clock is before that moment, a client shows a negative time.

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> Moments on the match clock include:

<!-- holds from 1.0.0.110 up to 3.10.0.237 -->

> **In 1.0.0.110–3.9**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see [Replication](replication.md)).

<!-- holds from 3.11.0.306 up to 4.4.0.1858 -->

> **In 3.11–4.3**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one).

<!-- holds from 4.4.0.1858 up to 4.9.0.239 -->

> **In 4.4–4.8**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see [Replication](replication.md)).

<!-- holds from 4.9.0.239 up to 4.18.0.271 -->

> **In 4.9–4.17**
>
> - when a monster arrives (`CreateNeutral`'s `spawnAt`, where it carries one);
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see [Replication](replication.md)).

<!-- holds from 4.18.0.271 up to 4.21.0.0 -->

> **In 4.18–4.20**
>
> - when a prop's animation starts (`MapPropChanged`, where it carries one);
> - when a champion's passive comes off cooldown, where a client is told it (see [Replication](replication.md)).

<!-- holds from 1.0.0.110 up to 4.21.0.0 -->

> **In 1.0.0.110–4.20**
>
> When an assisting unit last dealt damage (`ClientEvent`) is a moment on the match clock too.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 3.03.0.198 up to 3.11.0.306 -->

> **In 3.03–3.10**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server MUST state each of these on the clock it sends in `ClockSync`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client reads when a monster arrives and when a champion's passive comes off
> cooldown as match time, counted from the moment `MatchStarted` gives, and a
> server MUST state them so.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## The game clock
>
> A client also runs a game clock of its own, whose pace `GameSpeed` sets,
> from 0 to 10 times normal, and which `ClockSync` does not set. How long a
> unit
> stays dead, how long an object lives, and how long a client waits before
> removing a dead unit (see [Objects and identifiers](objects.md)) run on it. A
> server that runs a match at other than normal speed MUST send `GameSpeed`
> with that speed, or those durations run apart from its own.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The limit holds only in a match a client plays: while it watches a match,
> from a stream or a replay, it takes whatever speed `GameSpeed` gives.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The limit of 0 to 10 holds in a match a client plays: while it plays back a
> stream, it takes whatever speed `GameSpeed` gives.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> ## A stream's clock

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> A watching client plays a stream against a clock of the stream's own, which
> the stream's records set (see [Watching a match](spectating.md)).

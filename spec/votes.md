# Votes

<!-- holds from 0.9.22.16 up to 3.01.0.1 -->

> **In 0.9.22.16–1.0.0.154**
>
> Surrender votes.

<!-- holds from 3.01.0.1 up to 4.21.0.0 -->

> **In 3.01–4.20**
>
> Surrender votes, and a vote on evening out a match.

<!-- holds from 0.9.22.16 up to 4.21.0.0 -->

> **In 0.9.22.16–4.20**
>
> ## Surrender
>
> How a side votes to surrender.
>
> A server tells a side a surrender vote has been called with `SurrenderVoteCalled`.

<!-- holds from 0.9.25.24 up to 0.9.25.36, from 1.0.0.25 up to 1.0.0.61,
     from 1.0.0.74 up to 1.0.0.75, from 1.0.0.86 up to 1.0.0.87,
     from 1.0.0.96 up to 1.0.0.97, from 1.0.0.110 up to 1.0.0.111,
     from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133,
     from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 4.21.0.0 -->

> **In 0.9.25.24–0.9.25.35, 1.0.0.25–1.0.0.60, 1.0.0.74, 1.0.0.86, 1.0.0.96, 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> A client answers with `SurrenderVote`, and a server tells the side with `SurrenderStatus` how the vote ended, or why none opens.

<!-- holds from 1.0.0.151 up to 4.21.0.0 -->

> **In 1.0.0.151–4.20**
>
> A server sends `SurrenderVoteCalled` for each vote as it is cast, the first with `openTheMenu` set and the rest with it clear, and `SurrenderStatus` once the vote is settled. Where the vote is agreed, the nexus of that side falls about five seconds later, and the match ends as it does when any nexus falls (see [The match](match.md#the-end)).

<!-- holds from 1.0.0.119 up to 4.21.0.0 -->

> **In 1.0.0.119–4.20**
>
> The `BuildingDied` of a nexus that falls to a vote carries an attacker of zero.

<!-- holds from 3.9.0.491 up to 4.21.0.0 -->

> **In 3.9–4.20**
>
> `SurrenderAllowed` says whether a champion's player can call a vote, turning the choice in the client's menu on or off.

<!-- holds from 3.10.0.237 up to 4.21.0.0 -->

> **In 3.10–4.20**
>
> A player can call a vote by typing the command whatever `SurrenderAllowed` says, so a server MUST refuse one that comes too early.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The command is `/surrender`. A vote against that comes with no vote open, from `/nosurrender`, opens none, and a server ignores it.

<!-- holds from 0.9.22.16 up to 0.9.25.21 -->

> **In 0.9.22.16–0.9.25.20**
>
> A client has no panel for the vote. `SurrenderVoteCalled` only announces a
> vote, as just cast or as cast already, and a client's player votes by typing.

<!-- holds from 0.9.25.24 up to 4.21.0.0 -->

> **In 0.9.25.24–4.20**
>
> `SurrenderVoteCalled` shows the caller's vote to that side and, where it says
> the vote opens, opens the vote's panel for that side.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client given `SurrenderVoteCalled`, or `SurrenderStatus` with reason 1,
> before its own champion exists fails on it, so a server MUST NOT send either
> before then. `SurrenderStatus` with reason 0, 2, 3 or 4 does not depend on that
> champion.

<!-- holds from 1.0.0.25 up to 1.0.0.58 -->

> **In 1.0.0.25–1.0.0.57**
>
> A client ignores `SurrenderVoteCalled` that arrives before its interface is
> up. Once it is up, a client given `SurrenderVoteCalled`, or `SurrenderStatus`
> with reason 1, before its own champion exists fails, so a server MUST NOT send
> either once the client's interface is up and before its own champion exists.

<!-- holds from 1.0.0.58 up to 1.0.0.61, from 1.0.0.74 up to 1.0.0.75,
     from 1.0.0.86 up to 1.0.0.127, from 1.0.0.132 up to 4.18.0.271 -->

> **In 1.0.0.58–1.0.0.60, 1.0.0.74, 1.0.0.86–1.0.0.126, 1.0.0.132–4.17**
>
> A client ignores `SurrenderVoteCalled` that arrives before its own champion
> is
> on the field.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client opens no panel for a vote called while the match is paused.

<!-- holds from 3.01.0.1 up to 4.21.0.0 -->

> **In 3.01–4.20**
>
> ## Evening out a match
>
> How a match is evened out between the sides.

<!-- holds from 3.01.0.1 up to 3.02.0.30 -->

> **In 3.01**
>
> A server can hold a vote on giving the side behind gold, experience and turrets. `BalanceVoteAnswer` carries a client's answer from the vote's panel.

<!-- holds from 3.02.0.30 up to 4.21.0.0 -->

> **In 3.02–4.20**
>
> A server can hold a vote on giving the side behind gold, experience and turrets. Each `BalanceVote` adds one voter to the vote's panel for the voting side, and `BalanceVoteAnswer` carries a client's answer from the panel. `BalanceResult` says how the vote ended, or why it could not be held.

<!-- holds from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 4.21.0.0 -->

> **In 3.6, 3.10, 3.13, 4.4, 4.17, 4.20**
>
> A client also answers as its player types `/equalize`; either way it answers
> once per vote.

<!-- holds from 3.10.0.237 up to 3.14.0.700, from 4.17.0.233 up to 4.21.0.0 -->

> **In 3.10–3.13, 4.17–4.20**
>
> `BalanceVote` opens the panel where it says the vote opens.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client takes `/equalize` only where the version answer's features turn the commands on. There, outside the tutorial, it also sends `BalanceVoteRefused`, a vote against, as its player types `/noequalize`.

<!-- holds from 3.13.0.399 up to 3.14.0.700, from 4.20.0.315 up to 4.21.0.0 -->

> **In 3.13, 4.20**
>
> A client takes `/equalize`, as the panel's vote for, only where the version answer's features turn the commands on, and outside the tutorial. There, outside the tutorial, it also sends `BalanceVoteRefused`, a vote against, as its player types `/noequalize`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client takes `/equalize` only where the version answer's features turn the commands on, outside the tutorial, and while the vote's panel is up. There, outside the tutorial, it also sends `BalanceVoteRefused`, a vote against, as its player types `/noequalize`.

<!-- messages -->

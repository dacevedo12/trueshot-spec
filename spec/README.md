# The specification

A wire protocol specification for League of Legends game servers: what a server
sends for a client to connect, load a match and play, and what the client does
with it. The chapters are meant to be enough to build a conforming server. Each
builds on the ones before it, so read them in order.

A chapter holds for every client build covered, except a passage set apart and
headed with ranges, which holds for those alone. What a chapter says of a
message holds wherever that message has a layout: a build with no layout for a
message has no such message, and nothing said of it applies there. Where it
says a client fails, the client stops running. Field layouts are not restated in
prose: they live in [schema/](../schema/), machine readable, and in the books
each system's chapter is followed by its messages with every layout each has.
Where a field's meaning is not recorded, its note says so. Where a chapter's
passages on a point leave out the build you serve, the specification does not
say what that build does there.

The rules of the game are out of scope: how much a spell deals, what an item
costs, how fast a champion levels. A server decides those; the specification
says how it tells a client the results.

Check your work against [conformance/](../conformance/) as you go; its vectors
are this specification's measure of a conforming server.

If the specification does not answer something you need, do not guess: report
it as a defect, as [CONTRIBUTING.md](../CONTRIBUTING.md) explains.

## Reading order

The foundations come first, since everything else is written in their terms:

1. [Transport](transport.md), which carries everything else.
2. [Messages](messages.md), which defines how a message is recorded, what a
   family puts in front of one, and how to read a file in `schema/messages`.
3. [Encoding](encoding.md), how the body of a message that has selectors is
   written.

Then what every system shares, which keeps the messages a server sends
consistent with one another:

4. [Objects and identifiers](objects.md): how players, clients and objects are
   named, and when an object enters and leaves a client's world.
5. [Ordering and acknowledgement](ordering.md): what arrives in what order, the
   numbers that say one statement supersedes another, and the answers a client
   sends.
6. [Space](space.md): positions, directions and the ground of each map.
7. [Maps](maps.md): what stands on each map, and when its camps start.
8. [Time](time.md): the clocks a match runs on, and which each time on the wire
   is measured against.
9. [Sides and slots](values.md): sides, and how spell, item and effect slots
   are numbered.
10. [The client's data](data.md): what a server takes from the files a client
    installs.

Then a match from end to end, which is enough for a client to join and play:

11. [Joining a match](joining.md), from registering until play begins,
    including what the loading screen shows.
12. [Units](units.md): putting champions, minions, monsters, turrets and props
    on the field.
13. [Vision](vision.md): bringing units into a client's view.
14. [Movement](movement.md): orders, paths and what their coordinates mean.
15. [Replication](replication.md): the values of units a server keeps current,
    whose encoding that chapter gives, since no definition in `schema/` does.
16. [The match](match.md): its clock, holding it, its end, and players leaving
    and coming back.

Then the systems a match is played with, in any order:

17. [Combat](combat.md): attacks, damage, death and coming back.
18. [Spells](spells.md): casting, levelling spells, and missiles.
19. [Effects and looks](effects.md): lasting effects, particles and how units
    look.
20. [The shop](shop.md): what fills it, buying and selling.
21. [Objectives](objectives.md): camps, capture points and score, and the
    events a match tells its clients about.
22. [Communication](communication.md): chat, pings, emotes and sound.
23. [Votes](votes.md): surrender, and evening out a match.
24. [The interface](interface.md): the view, input, the minimap and text on
    screen.
25. [Tutorial and guidance](guidance.md): tips, quests, objectives, highlights
    and the tutorial.
26. [Watching a match](spectating.md): streaming a match to a client that
    watches over its connection.

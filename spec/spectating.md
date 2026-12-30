# Watching a match

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> How a client is started to watch a match rather than play in it, and how the match reaches it.

<!-- holds from 0.8.13.26 up to 1.0.0.97 -->

> **In 0.8.13.26–1.0.0.96**
>
> A client cannot watch a match: no start-up word or message makes it watch.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A client cannot watch a live match: no start-up word or message makes it
> watch one. Started with the path of a recording, holding `.rep`, as its whole
> command line, it connects to nothing and plays the recorded match back.

<!-- holds from 1.0.0.126 up to 1.0.0.141 -->

> **In 1.0.0.126–1.0.0.140**
>
> A watching client takes the match over HTTP from a spectator service, not
> over
> a game connection.

<!-- holds from 1.0.0.150 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.150–3.6, 3.10**
>
> A watching client can take the match over HTTP from a spectator service.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A watching client started with an address and a port takes the match instead
> from a server that streams it over that connection.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> A client can watch a match that a server streams to it over the same
> connection a player uses, rather than playing in it.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> ## What marks a watching client
>
> Nothing a client registers with marks it as watching. A watching client was
> started to watch, given the word `spectator` where a player's client is given
> its server's address. Its key can be given as more than 16 characters of
> base64: the first 24 bytes it encodes, deciphered as Blowfish ECB under the
> match number written out, give the key as their first 16 bytes. A player's key
> is as [Transport](transport.md) says.

<!-- holds from 1.0.0.126 up to 1.0.0.141 -->

> **In 1.0.0.126–1.0.0.140**
>
> The word, or the word `replay` in its place, is followed by the spectator
> service's address, with no port of its own, the key, a match number and a
> platform name; there is no player number. The match number a key is
> deciphered under is the low 32 bits of the match number, written out as a
> signed decimal.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The match number a key is deciphered under is the low 32 bits of the match
> number, written out as a signed decimal.

<!-- holds from 1.0.0.150 up to 3.11.0.306 -->

> **In 1.0.0.150–3.10**
>
> The word, or the word `replay` in its place, is followed either by the
> spectator service's address, with no port of its own, the key, a match number
> and a platform name, or by an address, a port, the key, a match number and a
> further number. The match number a key is deciphered under is the low 32 bits
> of the match number, written out as a signed decimal.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> The word is followed by the address, the port, the key, a match number and a
> player number.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> The word `replay` serves as `spectator` does, and either counts wherever it
> stands in the argument. Besides the form above, the word can be followed by an
> address with no port of its own, the key, a match number and one further
> word, with no player number.
>
> The match number a key is deciphered under is the low 32 bits of the match
> number, written out as a signed decimal. A key that encodes only 16 bytes
> serves too: those 16 bytes, deciphered so, are the key.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> In that form the address is a spectator service's, and a client started so takes the match over HTTP from that service. The further word goes just before the match number in the path of every request that names the match; only the first request, for the service's version, names none.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> The further word is a platform name.

<!-- holds from 1.0.0.126 up to 1.0.0.133, from 1.0.0.140 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.126–1.0.0.132, 1.0.0.140–3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> ## The order of the stream
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A watching client registers as a player's client does (see
> [Joining a match](joining.md)), and is answered the same way, save for the
> client id. From then on it takes only `StreamMetadata`, `StreamChunkRange` and
> `StreamChunk`, on any channel, and drops every other message a server sends it
> directly, `VersionSync` included. Of what a player's
> client sends while joining, it sends only `JoinSide`, once the stream's own
> `VersionSync` has played, then `CharacterSelected` and `ClientReady`, with or without a `GameOptions` before them: no
> `ClientVersion`, no `QueryStatus` and no `LoadingProgress`.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A watching client registers as a player's client does (see
> [Joining a match](joining.md)), and is answered the same way, save for the
> client id. A server MUST answer a watching client with a client id that no
> player in the streamed match holds: a watching client given a player's client
> id takes that player's champion as its own, and fails as soon as it has caught
> up with the stream. From then on it takes only `StreamMetadata`,
> `StreamChunkRange` and `StreamChunk`, on any channel, and drops every other
> message a server sends it directly, `VersionSync` included. Of what a player's
> client sends while joining, it sends only `JoinSide`, once the stream's own
> `VersionSync` has played, then `CharacterSelected` and `ClientReady`, with or
> without a `GameOptions` before them: no `ClientVersion`, no `QueryStatus` and
> no `LoadingProgress`.
>
> A server answers a watching client with a `Registered` naming the player
> number the client was started with as its player id: the client takes no
> other answer as its own.

<!-- holds from 1.0.0.150 up to 3.04.0.78, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 4.5.0.260 -->

> **In 1.0.0.150–3.03, 3.10, 3.13–4.4**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> 1. A client answered on registration sends `StreamRequest`.
> 2. A server sends `StreamMetadata`, within 30 seconds: until it arrives the
>    client waits.
> 3. A server sends `StreamChunkRange`, with the match's end left at zero while
>    it runs.
> 4. A server sends the chunks, each cut into `StreamChunk` fragments sent in
>    order and not mixed with another chunk's. It either sends every chunk from
>    chunk 1 upward, or joins the client late:
>    - the chunks of setting up, from 1 to the last of them (the chunk of kind
>      3), and no chunk after it;
>    - then the key frame nearest the present, the first key frame sent on the
>      connection;
>    - then the chunks from the one that key frame leads to.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Either way it skips none after that. A client takes a key frame only where it
> is the first one sent and arrives before the chunk after the last chunk of
> setting up; otherwise it keeps it but plays on from that chunk.
>
> 5. As the match ends, a server sends `StreamChunkRange` again naming its last
>    chunk, then that chunk. Once it has arrived the client takes no more of the
>    stream.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client asks once for each connection it makes, and sets `jumpToLatest` on its first. It plays the chunks in the order of their numbers, from 1. Where one is missing it waits, and does not ask again.
>
> It joins late only at a key frame whose number is above 1, which arrives after the last chunk of setting up, the one of kind 3, and before the chunk that follows it. It goes on from the chunk that key frame names. Where the key frame names none, the client works it out from `StreamMetadata` and `StreamChunkRange`, so a server sends both before it.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server sends `StreamChunkRange`, with the match's end left at zero while it
> runs.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A server SHOULD join a client late once a match is more than a few minutes in:
> a client sent every chunk from 1 fails partway through a long catch-up.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> The stream's chunks run for `StreamMetadata`'s `chunkTimeInterval` each and
> its key frames for its `keyFrameTimeInterval` (see
> [Time](time.md#how-a-time-is-carried)).

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client fails on a `StreamChunk` fragment other than 0 that arrives with no
> chunk begun, and a server MUST NOT send one.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A watching client asks the spectator service for the match under
> `/observer-mode/rest/consumer/`, each request naming the platform and the
> match number: `getGameMetaData` for the match's metadata, `getLastChunkInfo`
> for how far the match has come, and `getGameDataChunk` and `getKeyFrame` for a
> chunk or a key frame by number. It gives up on the metadata after a time,
> fetches the chunks of setting up, then catches up to the last chunk on offer
> and waits there for the next. Chunks and key frames arrive compressed. The
> metadata gives `gameKey.gameId`, `gameEnded` and `chunkTimeInterval`; the last
> chunk's information gives `chunkId`, `duration`, `availableSince`,
> `nextAvailableChunk` and `endGameChunkId`, and the last key frame's
> information gives `chunkId`, `nextChunkId`, `availableSince` and
> `endStartupChunkId`.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> Chunks and key frames arrive compressed.

<!-- holds from 1.0.0.126 up to 1.0.0.127, from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.126, 1.0.0.132**
>
> A client asks `getLastKeyFrameInfo` for the last key frame.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A watching client asks the spectator service for the match under
> `/observer-mode/rest/consumer/`, each request naming the platform and the
> match number: `getGameMetaData` for the match's metadata, `getLastChunkInfo`
> for how far the match has come, and `getGameDataChunk` and `getKeyFrame` for a
> chunk or a key frame by number. It gives up on the metadata after a time,
> fetches the chunks of setting up, then catches up to the last chunk on offer
> and waits there for the next. Chunks and key frames arrive compressed. The
> metadata gives `gameKey.gameId`, `gameEnded`, `chunkTimeInterval` and
> `keyFrameTimeInterval`, a whole multiple of `chunkTimeInterval`; the last
> chunk's information gives `chunkId`, `duration`, `availableSince`,
> `nextAvailableChunk`, `startGameChunkId` and `endGameChunkId`, and the last
> key frame's information gives `chunkId`, `nextChunkId`, `availableSince` and
> `endStartupChunkId`.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10**
>
> A watching client asks the spectator service for the match under
> `/observer-mode/rest/consumer/`, each request naming the platform and the
> match number: `getGameMetaData` for the match's metadata, `getLastChunkInfo`
> for how far the match has come, and `getGameDataChunk` and `getKeyFrame` for
> a
> chunk or a key frame by number. It gives up on the metadata after a time,
> fetches the chunks of setting up, then catches up to the last chunk on offer
> and waits there for the next. Key frames arrive compressed. The metadata
> gives
> `gameKey.gameId`, `gameEnded` and `chunkTimeInterval`; the last chunk's
> information gives `chunkId`, `nextChunkId`, `availableSince`,
> `nextAvailableChunk`, `endStartupChunkId` and `endGameChunkId`.

<!-- holds from 1.0.0.141 up to 1.0.0.150, from 1.0.0.151 up to 3.03.0.198,
     from 3.04.0.78 up to 3.6.0.388, from 3.7.0.328 up to 3.10.0.237 -->

> **In 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9**
>
> Key frames arrive compressed.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A watching client first asks the service for its version. The metadata also
> gives `keyFrameTimeInterval`, a whole multiple of `chunkTimeInterval`; the
> last chunk's information also gives `keyFrameId`, `duration` and
> `startGameChunkId`. A client fetches the first key frame's information after
> the chunks of setting up.

<!-- holds from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306 -->

> **In 1.0.0.150, 3.03, 3.6, 3.10**
>
> A watching client first asks the service for its version, and ends by asking
> it to stop. The metadata also gives `keyFrameTimeInterval`, a whole multiple
> of `chunkTimeInterval`, and `clientAddedLag`; the last chunk's information
> also gives `keyFrameId`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client takes the key frame to fetch from `keyFrameId`. The metadata also gives `clientBackFetchingEnabled` and `clientBackFetchingFreq`.
>
> Its requests, under `/observer-mode/rest/consumer/`, are:
>
> | Asks for                   | Path                                                  |
> | -------------------------- | ----------------------------------------------------- |
> | The service's version      | `version`                                             |
> | The metadata               | `getGameMetaData/{platform}/{match}/{viewer}/token`   |
> | How far the match has come | `getLastChunkInfo/{platform}/{match}/{number}/token`  |
> | A chunk                    | `getGameDataChunk/{platform}/{match}/{chunkId}/token` |
> | A key frame                | `getKeyFrame/{platform}/{match}/{keyFrameId}/token`   |
> | To stop                    | `end/{platform}/{match}/{viewer}/token`               |
>
> `token` is that word itself. `{viewer}` is a 64-bit number of the client's own. A service whose version is below 1.56 is asked for the metadata without it, and is not asked to stop. `{number}` is the least time a chunk has been out for the client to want it, in whole milliseconds: `clientAddedLag` of the metadata from a service of version 1.58 on, and the client's own setting from an older one. It is 0 from the first key frame the client plays on, or the first chunk at or past `startGameChunkId`.
>
> A chunk and a key frame are each compressed with gzip, to at most 1048576 bytes unpacked, and then enciphered with Blowfish ECB under the watching client's key. A last block shorter than 8 bytes is left as it is. The other answers are neither compressed nor enciphered.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> ## What a chunk holds
>
> A chunk is the messages a server sent the players of the match, one record
> after another.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A message is the command, the object and the body (see
> [Messages](messages.md)).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Where a client's setting for packed records is on, as it is unless changed, each record is a
> [`StreamRecord`](../schema/types/StreamRecord.json), written against the one
> before it. A reader keeps the last record's time, command and
> object, and recovers a record's own:
>
> - its time, from a time difference, as the last record's time plus that many
>   milliseconds;
> - its command, where the record leaves it out, as the last record's;
> - its object, from an object difference, as the last record's object plus
>   that signed difference.
>
> A message is the command, the object and the body (see
> [Messages](messages.md)).

<!-- holds from 3.11.0.306 up to 4.17.0.233 -->

> **In 3.11–4.16**
>
> Where a chunk's records are
> [`StreamRecord`](../schema/types/StreamRecord.json)s, each is written against the
> one before it. A reader keeps the last
> record's time, command and object, and recovers a record's own:
>
> - its time, from a time difference, as the last record's time plus that many
>   milliseconds;
> - its command, where the record leaves it out, as the last record's;
> - its object, from an object difference, as the last record's object plus
>   that signed difference.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> Each record is a [`StreamRecord`](../schema/types/StreamRecord.json),
> written against the one before it to save space. A reader keeps the last
> record's time, command and object, and recovers a record's own:
>
> - its time, from a time difference, as the last record's time plus that many
>   milliseconds;
> - its command, where the record leaves it out, as the last record's;
> - its object, from an object difference, as the last record's object plus
>   that signed difference.

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A message is the command, the object and the body, laid out as a game message
> is (see [Messages](messages.md)).
>
> Over the connection a chunk's bytes are its records as they stand: not
> compressed, and enciphered only as every payload on the connection is (see
> [Transport](transport.md#the-cipher)).

<!-- holds from 4.17.0.233 up to 5.1.0.0 -->

> **In 4.17–4.21**
>
> A record never holds a container.

<!-- holds from 4.4.0.1858 up to 5.1.0.0 -->

> **In 4.4–4.21**
>
> For a message whose header is a command alone, as on the roster and chat channels, a record's object is the first four bytes of that message's body, and the record's body begins after them.

<!-- holds from 1.0.0.126 up to 4.21.0.379 -->

> **In 1.0.0.126–4.20**
>
> A client plays records as the stream's clock reaches their time, records of
> time zero at once, and the first record with a time above zero sets its clock.
> It skips a record of command 0 on the events channel.
>
> The chunks of setting up carry what a player's client is sent from
> `VersionSync` on.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A client plays records as the stream's clock reaches their time, records of
> time zero at once, and the first record with a time above zero sets its clock.
> It skips a record of command 185 on the events channel.
>
> The chunks of setting up carry what a player's client is sent from
> `VersionSync` on.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client takes nothing more of the stream after `VersionSync` until it begins to load, and nothing after `SpawnStart` until it has built the world, and goes on by itself afterwards.

<!-- holds from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271,
     from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client holds the stream back after `VersionSync` until it has loaded the map, and goes on by itself afterwards.

<!-- holds from 3.10.0.237 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.21.0.379 -->

> **In 3.10–3.13, 4.4, 4.17–4.20**
>
> A client leaves where `VersionSync`'s `agreement.buildMatches` is clear, after showing its player the build `VersionSync` names. It does not compare that build with its own.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A client leaves where `VersionSync`'s `buildMatches` is clear, after showing its player the build `VersionSync` names. It does not compare that build with its own.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> A key frame is laid out as a chunk is, and holds the whole world as it stands
> at that point.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client that has begun to play the match removes every object it was sent, and sets the map's own back as they were, before it plays a key frame. One that joins late has not, and removes nothing.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client that has played a record with a time above zero removes the units and nearly every other object with a net id before it plays a key frame. One that has not removes nothing.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client that joined late goes on after a key frame from the chunk the key
> frame names, or, where it names none, from the chunk its number implies (see
> `StreamChunk`).

<!-- holds from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.17, 4.20–4.21**
>
> A client that joined late goes on after a key frame from the chunk the key
> frame names.

<!-- messages -->

# Watching a match

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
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

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A watching client can take the match over HTTP from a spectator service.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A watching client can take the match over HTTP from a spectator service.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A watching client started with an address and a port takes the match instead
> from a server that streams it over that connection.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> A client can watch a match that a server streams to it over the same
> connection a player uses, rather than playing in it.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> ## What marks a watching client

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> Nothing on the wire does. A watching client was started to watch, given the
> word `spectator` where a player's client is given its server's address. Its key
> can be given as more than 16 characters of base64: the first 24 bytes it
> encodes, deciphered as Blowfish ECB under the match number written out, give
> the key as their first 16 bytes. A player's key is as [Transport](transport.md)
> says.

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

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> The word is followed by the address, the port, the key, a match number and a
> player number.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> The word `replay` serves as `spectator` does, and either counts wherever it
> stands in the argument. Besides the form above, the word can be followed by an
> address with no port of its own, the key, a match number and one further
> word, with no player number.
>
> The match number a key is deciphered under is the low 32 bits of the match
> number, written out as a signed decimal. A key that encodes only 16 bytes
> serves too: those 16 bytes, deciphered so, are the key.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> In that form the address is a spectator service's and the further word goes
> in the path of every request to that service, just before the match number; a
> client started so takes the match over HTTP from that service.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> In that form the address is a spectator service's and the further word a
> platform name; a client started so takes the match over HTTP from that
> service.

<!-- holds from 1.0.0.126 up to 1.0.0.133 -->

> **In 1.0.0.126–1.0.0.132**
>
> ## The order of the stream

<!-- holds from 1.0.0.140 up to 3.11.0.306 -->

> **In 1.0.0.140–3.10**
>
> ## The order of the stream

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> ## The order of the stream

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> ## The order of the stream

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> ## The order of the stream

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> ## The order of the stream

<!-- holds from 1.0.0.126 up to 1.0.0.133 -->

> **In 1.0.0.126–1.0.0.132**
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 1.0.0.140 up to 3.11.0.306 -->

> **In 1.0.0.140–3.10**
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The order in which a streamed match reaches a watching client.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> 1. A client answered on registration sends `StreamRequest`.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Either way it skips none after that. A client takes a key frame only where it
> is the first one sent and arrives before the chunk after the last chunk of
> setting up; otherwise it keeps it but plays on from that chunk.
>
> 5. As the match ends, a server sends `StreamChunkRange` again naming its last
>    chunk, then that chunk. Once it has arrived the client takes no more of the
>    stream.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server sends `StreamChunkRange`, with the match's end left at zero while it
> runs.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client asks `getLastKeyFrameInfo` for the last key frame.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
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

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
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

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Key frames arrive compressed.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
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

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> Key frames arrive compressed.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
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

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> Key frames arrive compressed.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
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

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> Key frames arrive compressed.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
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

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A watching client first asks the service for its version. The metadata also
> gives `keyFrameTimeInterval`, a whole multiple of `chunkTimeInterval`; the
> last chunk's information also gives `keyFrameId`, `duration` and
> `startGameChunkId`. A client fetches the first key frame's information after
> the chunks of setting up.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A watching client first asks the service for its version, and ends by asking
> it to stop. The metadata also gives `keyFrameTimeInterval`, a whole multiple
> of `chunkTimeInterval`, and `clientAddedLag`; the last chunk's information
> also gives `keyFrameId`.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A watching client first asks the service for its version, and ends by asking
> it to stop. The metadata also gives `keyFrameTimeInterval`, a whole multiple
> of `chunkTimeInterval`, and `clientAddedLag`; the last chunk's information
> also gives `keyFrameId`.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A watching client first asks the service for its version, and ends by asking
> it to stop. The metadata also gives `keyFrameTimeInterval`, a whole multiple
> of `chunkTimeInterval`, and `clientAddedLag`; the last chunk's information
> also gives `keyFrameId`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A watching client first asks the service for its version, and ends by asking
> it to stop. The metadata also gives `keyFrameTimeInterval`, a whole multiple
> of `chunkTimeInterval`, and `clientAddedLag`; the last chunk's information
> also gives `keyFrameId`.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client takes the key frame to fetch from `keyFrameId`, and chunks arrive
> compressed too. The metadata request carries a further number where the
> service's version is 1.56 or later, and `getLastChunkInfo` carries one too.
> The metadata also gives `clientBackFetchingEnabled` and
> `clientBackFetchingFreq`.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> ## What a chunk holds

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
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
> Where a client's setting for packed records is on, each record is a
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

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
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
>
> A message is the command, the object and the body, laid out as a game message
> is (see [Messages](messages.md)).
>
> Over the connection a chunk's bytes are its records as they stand: not
> compressed, and enciphered only as every payload on the connection is (see
> [Transport](transport.md#the-cipher)).

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> Each record is a [`StreamRecord`](../schema/types/StreamRecord.json), written against the one before it to save space.
>
> A message is the command, the object and the body, laid out as a game message is (see [Messages](messages.md)).
>
> Over the connection a chunk's bytes are its records as they stand: not
> compressed, and enciphered only as every payload on the connection is (see
> [Transport](transport.md#the-cipher)).

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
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
>
> A message is the command, the object and the body, laid out as a game message
> is (see [Messages](messages.md)).
>
> Over the connection a chunk's bytes are its records as they stand: not
> compressed, and enciphered only as every payload on the connection is (see
> [Transport](transport.md#the-cipher)).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A record never holds a container.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> A client plays records as the stream's clock reaches their time, records of
> time zero at once, and the first record with a time above zero sets its clock.
> It skips a record of command 0 on the events channel.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> The chunks of setting up carry what a player's client is sent from its version answer on: `VersionSync` first.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client takes nothing more of the stream after `VersionSync` until it begins to load, and nothing after `SpawnStart` until it has built the world, and goes on by itself afterwards.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client holds the stream back after `VersionSync` until it has loaded the map, and goes on by itself afterwards.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client holds the stream back while it loads after `VersionSync`, and again while it builds the world after `SpawnStart`, and goes on by itself afterwards.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client whose own build differs from the one `VersionSync` names asks its
> player whether to go on, and leaves where the player declines.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client whose own build differs from the one `VersionSync` names leaves.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client leaves where `VersionSync`'s `buildMatches` is clear, after showing
> its player the build `VersionSync` names. It does not compare that build with
> its own.

<!-- holds from 1.0.0.126 up to 4.21.0.0 -->

> **In 1.0.0.126–4.20**
>
> A key frame is laid out as a chunk is, and holds the whole world as it stands
> at that point.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A client joined late goes on after it from the chunk the key frame names, or,
> where it names none, from the chunk its number implies (see `StreamChunk`).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client joined late goes on after it from the chunk the key frame names.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client joined late goes on after it from the chunk the key frame names.

<!-- messages -->

# Encoding

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> A message of the game family carries its body encoded. The family's header
> comes first, plain; then selector bytes, which say what each field holds or
> that its data follows; then the data. The other families' messages are plain,
> as [Messages](messages.md) describes them.
>
> A revision with such a body states `selectors`, the number of selector bytes,
> and each of its fields states a `selector`. The cipher is applied over the
> whole payload as always: nothing here depends on the key.
>
> ## Selectors
>
> A field owns one to three bits of the selector bytes, at a place fixed for
> its message. Bit 0 is the lowest bit of the first selector byte, bit 8 the
> lowest of the second, and a field's lowest bit is its first. Bits no field
> owns are clear.
>
> The value of a field's bits says one of these:
>
> - `is`: the field is left out. It holds the value given, and no data follows
>   for it. Where that value is `null`, the field is an empty run and holds none
>   of the fields it lists.
> - `recipe`: the field's data follows, by the recipe named.
> - `part`: the field is a group of fields that follows with selector bytes of
>   its own, laid out as a body is. The group states how many in its own
>   `selectors`, and in a list each item is such a group.
> - `unusable`: the value leaves the field unset. A sender MUST NOT use it.
>
> The data comes in the order the revision lists its fields. A `flag` is its
> selector bit and never has data.
>
> Where a field's value can be left out, a sender MAY write it by a recipe all
> the same. Where a field has several recipes, a sender uses any one of them,
> and a server MAY always use the same one. A client picks among them as it
> likes, so a server MUST read every one.
>
> A client drops a message whose data runs out before its last field, and
> ignores bytes left after it.
>
> ## Recipes
>
> `schema/recipes.json` holds the recipes, by name. Those that carry a number
> name a run of steps. A reading end takes each byte of the number on its own
> and applies the steps in order, modulo 256:
>
> - `add n` and `sub n` add and subtract `n`;
> - `xor n` takes the exclusive or with `n`;
> - `rol n` and `ror n` rotate the byte left and right by `n` bits;
> - `not` inverts every bit.
>
> A writing end goes from the last step to the first and does the opposite of
> each: `sub` for `add`, `ror` for `rol`, and `xor` and `not` as they are.
>
> A recipe has one of these shapes:
>
> - `fixed`: a number of `size` bytes. With the steps undone, the bytes are in
>   the order `endian` states.
> - `varint`: a number in as many bytes as it needs. With the steps undone, the
>   low seven bits of each byte are the next seven bits of the number, lowest
>   first, and a set top bit says another byte follows. The number is the two's
>   complement form of the field's type, so a negative one takes every bit of
>   its width. A sender MUST write no more bytes than the number needs.
> - `text` and `bytes`: a count by the recipe `count` names, then that many
>   bytes, each by the recipe `item` names. A text has no terminator, its count
>   counts none, and a sender MUST NOT put a zero byte in one.
> - `list`: a count, then that many items, each by the recipe `item` names, or
>   each a part where none is named.
> - `row`: `length` items with no count, each read as a list's is.
>
> A count is an unsigned number of 32 bits.
>
> The items travel in the order the recipe states: `forward`, first to last;
> `backward`, last to first; or `ends`, from both ends inward, which is the
> first, the last, the second, the second last, and so on to the middle.
>
> A client drops a message with a count larger than the bytes left in it. A text
> or a list has no other limit, except where a note states one.
>
> ## What a field holds
>
> A field of a type [Messages](messages.md#the-types) names holds what that
> chapter says. Three things differ:
>
> - A record carried by a row is a point: its fields are the row's items, in
>   the order listed.
> - A field with no selector stands before the selector bytes of its group and
>   travels plainly.
> - An array, a record or a struct carried by a `bytes` recipe is laid out as
>   [Messages](messages.md#reading-a-body) says, over the bytes the recipe
>   gives once undone. The run stands where that chapter speaks of the body: its
>   end is where `remaining` ends, and a sender MUST leave nothing after its
>   last field. A
>   count, a size or a presence rule inside it can also name a field listed
>   before the run.
>
> ## An example
>
> `17 00 00 00 00 00 00` is a `StartGame`: command 23, object 0, and one
> selector byte whose lowest bit is clear. That bit is its one field, a flag
> whose value 0 stands for set.

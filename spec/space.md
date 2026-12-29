# Space

How positions, distances and directions are carried, whichever system carries
them, and what a map gives that nothing on the wire carries.

## Units and axes

Positions and distances are in world units. The ground is the plane of x and
z, and y is height. A field that carries a position on the ground carries x and
z; one that carries a point in the world carries x, y and z. Where a message
leaves height out, a receiving end takes it from the ground beneath.

A position travels as a 32-bit float on each axis unless its definition says otherwise.

<!-- holds from 1.0.0.83 up to 1.0.0.86, from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.83–1.0.0.85, 1.0.0.87–1.0.0.95**
>
> Where the paths of `Movement` and `MovementAtSpeed` are compact, they carry their points as integers measured from the map's origin.

<!-- holds from 1.0.0.86 up to 1.0.0.87, from 1.0.0.96 up to 5.1.0.0 -->

> **In 1.0.0.86, 1.0.0.96–4.21**
>
> Where the paths of `Movement` and `MovementAtSpeed` are compact, they carry their points as integers measured from the map's origin, and [Movement](movement.md) says how those points are worked out.

## Directions

A direction is carried as a vector, not as an angle:

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> - A unit's facing in the movement state `EnterSight` carries is a pair along the ground, x and z.
> - Where `UnitStopped` or a view report in `Camera` carries a direction, it carries x, y and z.
> - `FaceDirection` carries x, y and z.

<!-- holds from 0.9.22.14 up to 0.9.25.24, from 1.0.0.120 up to 5.1.0.0 -->

> **In 0.9.22.14–0.9.25.23, 1.0.0.120–4.21**
>
> - A unit's facing in the movement state `EnterSight` carries is a pair along the ground, x and z.
> - Where `UnitStopped`, `MissileState`, a particle or a view report in `Camera` carries a direction, it carries x, y and z.
> - `FaceDirection` carries x, y and z.

<!-- holds from 0.9.25.24 up to 1.0.0.120 -->

> **In 0.9.25.24–1.0.0.119**
>
> - A unit's facing in the movement state `EnterSight` carries is a pair along the ground, x and z.
> - Where `UnitStopped`, `MissileState` or a particle carries a direction, it carries x, y and z.
> - `FaceDirection` carries x, y and z.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `FaceDirection` turns the unit along x and z alone, and does not turn it at once where both are 0.

<!-- holds from 4.1.0.171 up to 4.21.0.379 -->

> **In 4.1–4.20**
>
> `FaceDirection` turns the unit gradually where its flags say so, and at once otherwise. The time it gives is how long a follower takes; for any other unit that turns, it only sets how fast the turn goes.

<!-- holds from 4.21.0.379 up to 5.1.0.0 -->

> **In 4.21**
>
> `FaceDirection` turns the unit gradually where `turnOverTime` is set, and at once otherwise. The time it gives is how long a follower takes; for any other unit that turns, it only sets how fast the turn goes.

<!-- holds from 0.8.13.26 up to 1.0.0.87, from 1.0.0.110 up to 3.11.0.306,
     from 4.17.0.233 up to 4.21.0.379 -->

> **In 0.8.13.26–1.0.0.86, 1.0.0.110–3.10, 4.17–4.20**
>
> `FaceDirection` turns the unit along x and z alone, and does not turn it where both are 0.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> `Camera` carries no direction: it carries the point the view looks at, where
> the view stands plus 2000 units the way it faces.

A champion carries no facing of its own when created.

<!-- holds from 0.8.13.26 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.7.0.328 up to 3.10.0.237, from 3.11.0.306 up to 3.13.0.399,
     from 3.14.0.700 up to 4.4.0.1858, from 4.5.0.260 up to 4.17.0.233,
     from 4.18.0.271 up to 5.1.0.0 -->

> **In 0.8.13.26–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.21**
>
> [The client's data](data.md#what-a-server-reads) says where it begins.

<!-- holds from 1.0.0.140 up to 1.0.0.141, from 1.0.0.150 up to 1.0.0.151,
     from 3.03.0.198 up to 3.04.0.78, from 3.6.0.388 up to 3.7.0.328,
     from 3.10.0.237 up to 3.11.0.306, from 3.13.0.399 up to 3.14.0.700,
     from 4.4.0.1858 up to 4.5.0.260, from 4.17.0.233 up to 4.18.0.271 -->

> **In 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17**
>
> [The client's data](data.md#what-a-server-reads) says where a champion begins,
> and which way it faces where that data sets a facing.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A champion is created facing +z, whatever its map's table of spawn positions
> says, and so is a monster.

<!-- holds from 1.0.0.110 up to 1.0.0.111, from 1.0.0.126 up to 1.0.0.127,
     from 1.0.0.132 up to 1.0.0.133, from 1.0.0.140 up to 1.0.0.141,
     from 1.0.0.150 up to 1.0.0.151, from 3.03.0.198 up to 3.04.0.78,
     from 3.6.0.388 up to 3.7.0.328, from 3.10.0.237 up to 3.11.0.306,
     from 3.13.0.399 up to 3.14.0.700, from 4.4.0.1858 up to 4.5.0.260,
     from 4.17.0.233 up to 4.18.0.271, from 4.20.0.315 up to 5.1.0.0 -->

> **In 1.0.0.110, 1.0.0.126, 1.0.0.132, 1.0.0.140, 1.0.0.150, 3.03, 3.6, 3.10, 3.13, 4.4, 4.17, 4.20–4.21**
>
> `CreateNeutral` carries a point to face rather than a direction: the monster
> faces from where it stands toward that point, or along +z where the two are
> the same.

<!-- holds from 1.0.0.111 up to 1.0.0.126, from 1.0.0.127 up to 1.0.0.132,
     from 1.0.0.133 up to 1.0.0.140, from 1.0.0.141 up to 1.0.0.150,
     from 1.0.0.151 up to 3.03.0.198, from 3.04.0.78 up to 3.6.0.388,
     from 3.7.0.328 up to 3.10.0.237, from 3.11.0.306 up to 3.13.0.399,
     from 3.14.0.700 up to 4.4.0.1858, from 4.5.0.260 up to 4.17.0.233,
     from 4.18.0.271 up to 4.20.0.315 -->

> **In 1.0.0.111–1.0.0.125, 1.0.0.127–1.0.0.131, 1.0.0.133–1.0.0.139, 1.0.0.141–1.0.0.149, 1.0.0.151–3.02, 3.04–3.5, 3.7–3.9, 3.11–3.12, 3.14–4.3, 4.5–4.16, 4.18–4.19**
>
> `CreateNeutral` carries a point to face rather than a direction.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `MapProp` carries a prop of scenery's position only, with no angles and no
> direction.

<!-- holds from 1.0.0.126 up to 3.13.0.399 -->

> **In 1.0.0.126–3.12**
>
> A prop of scenery carries angles instead: `MapProp` gives its turn as yaw, pitch and roll, in that order and in degrees, where yaw 0 faces +z and yaw 90 faces +x.

<!-- holds from 3.13.0.399 up to 5.1.0.0 -->

> **In 3.13–4.21**
>
> A prop of scenery carries angles instead: `MapProp` gives its turn as pitch, yaw and roll, in that order and in degrees, where yaw 0 faces +z and yaw 90 faces +x.

<!-- holds from 1.0.0.126 up to 4.18.0.271 -->

> **In 1.0.0.126–4.17**
>
> For an active prop, one whose `MapProp` has `kind` 0, the same three fields
> are a direction vector.

<!-- holds from 4.20.0.315 up to 4.21.0.379 -->

> **In 4.20**
>
> For an active prop, one whose `MapProp` has `kind` 1, the same three fields are a direction vector.

## Maps

A client takes a map's buildings (see [Objects and identifiers](objects.md)) and spawn positions from its own data (see [The client's data](data.md)), and can load only a map it has data for.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> A compact path takes its origin from the same data.

<!-- holds from 1.0.0.86 up to 5.1.0.0 -->

> **In 1.0.0.86–4.21**
>
> A compact path takes its origin from the same data (see [Movement](movement.md)).

<!-- holds from 0.9.25.24 up to 5.1.0.0 -->

> **In 0.9.25.24–4.21**
>
> `VersionSync`'s `map` names the map to load by number.

<!-- holds from 1.0.0.25 up to 1.0.0.126 -->

> **In 1.0.0.25–1.0.0.125**
>
> A client has data for maps 1 to 4.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> A client loads the map its own game configuration names under the key
> `Mission` of the section `Hacks`, `Map1` where that is absent, and has data
> for map 1 alone, Summoner's Rift.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client has data for maps 1, 2 and 3.

<!-- holds from 1.0.0.83 up to 1.0.0.126 -->

> **In 1.0.0.83–1.0.0.125**
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 1     | 6991, 7223          |
> | 2     | 6991, 7223          |
> | 3     | 7479, 7147          |
> | 4     | 6710, 6696          |

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client has data for maps 1 to 4 and 8:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 1     | 6991, 7223          |
> | 2     | 6991, 7223          |
> | 3     | 7479, 7147          |
> | 4     | 6710, 6696          |
> | 8     | 6947, 6609          |

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client has data for maps 1 to 4, 6 and 8:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 1     | 6991, 7223          |
> | 2     | 6991, 7223          |
> | 3     | 7479, 7147          |
> | 4     | 6710, 6696          |
> | 6     | 6991, 7223          |
> | 8     | 6947, 6609          |

<!-- holds from 1.0.0.127 up to 1.0.0.140, from 1.0.0.141 up to 3.10.0.237 -->

> **In 1.0.0.127–1.0.0.139, 1.0.0.141–3.9**
>
> A client has data for maps that include these:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 1     | 6991, 7223          |
> | 8     | 6947, 6609          |

<!-- holds from 1.0.0.127 up to 1.0.0.140 -->

> **In 1.0.0.127–1.0.0.139**
>
> The maps a client has data for include these too:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 2     | 6991, 7223          |
> | 3     | 7479, 7147          |
> | 4     | 6710, 6696          |

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> The maps a client has data for include these too:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 3     | 6477, 6424          |
> | 4     | 6710, 6696          |
> | 10    | 7708, 7227          |

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> The maps a client has data for include these too:
>
> | `map` | Origin of its paths |
> | ----- | ------------------- |
> | 4     | 6710, 6696          |
> | 10    | 7708, 7227          |
> | 12    | 6560, 6309          |

<!-- holds from 3.10.0.237 up to 5.1.0.0 -->

> **In 3.10–4.21**
>
> The maps a client has data for include these:
>
> | `map` | Map                  | Origin of its paths |
> | ----- | -------------------- | ------------------- |
> | 1     | Summoner's Rift      | 6991, 7223          |
> | 8     | The Crystal Scar     | 6947, 6609          |
> | 10    | The Twisted Treeline | 7708, 7227          |
> | 12    | The Howling Abyss    | 6560, 6309          |

<!-- holds from 3.10.0.237 up to 3.14.0.700,
     from 4.17.0.233 up to 4.18.0.271 -->

> **In 3.10–3.13, 4.17**
>
> A client has no data for map 11.

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> A client also has data for map 11, a second Summoner's Rift, whose paths
> have their origin at 7358, 7412.

## The ground a map covers

Each map's grid (see [The client's data](data.md#what-a-server-reads)) covers a
rectangle of the ground, and gives its lowest corner and its highest. The
origin of a map's paths is the point halfway between the two, each coordinate
with its fraction dropped.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> | `map` | Lowest x, z     | Highest x, z       |
> | ----- | --------------- | ------------------ |
> | 1     | -228.90, -10.19 | 14211.77, 14456.88 |

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> | `map` | Lowest x, z     | Highest x, z       |
> | ----- | --------------- | ------------------ |
> | 1     | -228.90, -10.19 | 14211.77, 14456.88 |
> | 2     | -228.90, -10.19 | 14211.77, 14456.88 |
> | 3     | 166.42, 323.17  | 14791.66, 13971.95 |

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> | `map`          | Lowest x, z      | Highest x, z       |
> | -------------- | ---------------- | ------------------ |
> | 1              | -228.90, -10.19  | 14211.77, 14456.88 |
> | 2              | -228.90, -10.19  | 14211.77, 14456.88 |
> | 3              | 166.42, 323.17   | 14791.66, 13971.95 |
> | 4, in 1.0.0.25 | -296.72, 2981.73 | 13717.55, 10410.31 |
> | 4, in 1.0.0.58 | -396.72, 2924.66 | 13817.55, 10510.31 |
>
> A server MUST take map 4's corners from the grid of the version it serves.

<!-- holds from 1.0.0.74 up to 1.0.0.126 -->

> **In 1.0.0.74–1.0.0.125**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 2     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 3     | 66.42, 223.17    | 14891.66, 14071.95 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |

<!-- holds from 1.0.0.126 up to 1.0.0.132 -->

> **In 1.0.0.126–1.0.0.131**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 2     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 3     | 66.42, 223.17    | 14891.66, 14071.95 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 2     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 3     | 66.42, 223.17    | 14891.66, 14071.95 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 6     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 3     | 190.12, 223.17   | 12764.14, 12625.59 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |
> | 10    | 59.98, 4009.24   | 15357.70, 10444.85 |

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |
> | 10    | 59.98, 4009.24   | 15357.70, 10444.85 |

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 4     | -396.72, 2881.73 | 13817.55, 10510.31 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |
> | 10    | 59.98, 4009.24   | 15357.70, 10444.85 |
> | 12    | 361.89, 318.99   | 12759.65, 12299.26 |

<!-- holds from 3.7.0.328 up to 4.20.0.315 -->

> **In 3.7–4.19**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |
> | 10    | 59.98, 4009.24   | 15357.70, 10444.85 |
> | 12    | 361.89, 318.99   | 12759.65, 12299.26 |

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> | `map` | Lowest x, z      | Highest x, z       |
> | ----- | ---------------- | ------------------ |
> | 1     | -328.90, -110.19 | 14311.77, 14556.88 |
> | 8     | -44.15, 849.57   | 13939.11, 12369.61 |
> | 10    | 59.98, 4009.24   | 15357.70, 10444.85 |
> | 11    | -1.10, 32.76     | 14718.40, 14792.21 |
> | 12    | 361.89, 318.99   | 12759.65, 12299.26 |

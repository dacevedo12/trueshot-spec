# Movement

A unit is moved by a path: a run of points on the ground plane, the first of
which is where the unit is and the last where it is going.

## Coordinates

A path names one axis of the ground plane and then the other, and carries no
height (see [Space](space.md)).

<!-- holds from 0.8.13.26 up to 1.0.0.75 -->

> **In 0.8.13.26–1.0.0.74**
>
> A path carries each point as two world floats (see [Space](space.md)),
> stated against no origin and no other point.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger range
> (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 3)
> world   = origin + 3 * encoded
> ```
>
> A path resolves a position to three world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 3, and an origin of 0.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer points, while positions elsewhere are world floats covering a far larger range (see [Space](space.md)).

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger range
> (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer points, while positions elsewhere are world floats covering a far larger range (see [Space](space.md)). The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> Until a client has loaded the map's ground grid, the step is 1 in place of 2
> and the origin 0, both for the paths it reads and for those it sends.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.125 up to 1.0.0.126 -->

> **In 1.0.0.125**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.123 up to 1.0.0.124 -->

> **In 1.0.0.123**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.122 up to 1.0.0.123 -->

> **In 1.0.0.122**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.120 up to 1.0.0.122 -->

> **In 1.0.0.120–1.0.0.121**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.119 up to 1.0.0.120 -->

> **In 1.0.0.119**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.116 up to 1.0.0.117 -->

> **In 1.0.0.116**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.113 up to 1.0.0.116 -->

> **In 1.0.0.113–1.0.0.115**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.111 up to 1.0.0.113 -->

> **In 1.0.0.111–1.0.0.112**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2 and an origin of 0.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.139 up to 1.0.0.140 -->

> **In 1.0.0.139**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.138 up to 1.0.0.139 -->

> **In 1.0.0.138**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.136 up to 1.0.0.138 -->

> **In 1.0.0.136–1.0.0.137**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.135 up to 1.0.0.136 -->

> **In 1.0.0.135**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.134 up to 1.0.0.135 -->

> **In 1.0.0.134**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.133 up to 1.0.0.134 -->

> **In 1.0.0.133**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 1.0.0.149 up to 1.0.0.150 -->

> **In 1.0.0.149**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.148 up to 1.0.0.149 -->

> **In 1.0.0.148**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.146 up to 1.0.0.147 -->

> **In 1.0.0.146**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.145 up to 1.0.0.146 -->

> **In 1.0.0.145**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.144 up to 1.0.0.145 -->

> **In 1.0.0.144**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.143 up to 1.0.0.144 -->

> **In 1.0.0.143**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.142 up to 1.0.0.143 -->

> **In 1.0.0.142**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.141 up to 1.0.0.142 -->

> **In 1.0.0.141**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 3.02.0.30 up to 3.03.0.198 -->

> **In 3.02**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.01.0.1 up to 3.02.0.30 -->

> **In 3.01**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.154 up to 3.01.0.1 -->

> **In 1.0.0.154**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.152 up to 1.0.0.154 -->

> **In 1.0.0.152–1.0.0.153**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 1.0.0.151 up to 1.0.0.152 -->

> **In 1.0.0.151**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2 and an origin of 0.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 3.5.0.68 up to 3.6.0.388 -->

> **In 3.5**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.04.0.78 up to 3.5.0.68 -->

> **In 3.04**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.6.0.388 up to 3.14.0.700 -->

> **In 3.6–3.13**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 4.3.0.495 up to 4.4.0.1858 -->

> **In 4.3**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.2.0.2718 up to 4.3.0.495 -->

> **In 4.2**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.1.0.171 up to 4.2.0.2718 -->

> **In 4.1**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.15.0.244 up to 4.1.0.171 -->

> **In 3.15**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 3.14.0.700 up to 3.15.0.244 -->

> **In 3.14**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.
>
> A path that arrives before a client has loaded the map's ground grid is read
> with a step of 1 in place of 2 and an origin of 0.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`).

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> The two are related by an origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer points, while positions elsewhere are world floats covering a far larger range (see [Space](space.md)), except a particle's points on the ground, carried in the units a path uses (see `Particle`). The two are related by an origin and a step:

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `Movement` and `MovementAtSpeed` are compact: a path is a run of integer
> points, while positions elsewhere are world floats covering a far larger
> range (see [Space](space.md)), except a particle's points on the ground,
> carried in the units a path uses (see `Particle`). The two are related by an
> origin and a step:
>
> ```
> encoded = truncate_toward_zero((world - origin) / 2)
> world   = origin + 2 * encoded
> ```
>
> A path resolves a position to two world units, rounded toward the origin.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## Other shapes

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> `MovementAtSpeed` carries the same points as `Movement` with the terms of the travel stated before them, and `WaypointGroupAtSpeed` is what carries it.

<!-- holds from 0.9.22.14 up to 1.0.0.79 -->

> **In 0.9.22.14–1.0.0.78**
>
> Other messages carry their points as world floats.

<!-- holds from 1.0.0.82 up to 1.0.0.83 -->

> **In 1.0.0.82**
>
> Other messages carry their points as world floats.

<!-- holds from 1.0.0.81 up to 1.0.0.82 -->

> **In 1.0.0.81**
>
> Other messages carry their points as world floats.

<!-- holds from 1.0.0.79 up to 1.0.0.81 -->

> **In 1.0.0.79–1.0.0.80**
>
> Other messages carry their points as world floats.

<!-- holds from 1.0.0.83 up to 1.0.0.86 -->

> **In 1.0.0.83–1.0.0.85**
>
> Other messages but `MoveOrder` carry their points as world floats.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> `MoveOrder` carries its destination in world floats and then a path in the
> compact form `Movement` takes. Other messages carry their points as world
> floats.

<!-- holds from 1.0.0.110 up to 4.18.0.271 -->

> **In 1.0.0.110–4.17**
>
> `MoveOrder` carries its destination in world floats and then a path in the
> compact form `Movement` takes, and a particle carries its points on the
> ground in the units a path uses (see `Particle`). Other messages carry their
> points as world floats.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> `MoveOrder` carries its destination in world floats and then a path in the compact form `Movement` takes, and a particle carries its points on the ground in the units a path uses (see `Particle`). Other messages carry their points as world floats.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> `MoveOrder` carries its destination in world floats and then a path in the
> compact form `Movement` takes, and a particle carries its points on the
> ground in the units a path uses (see `Particle`). Other messages carry their
> points as world floats.

<!-- holds from 0.9.25.24 up to 1.0.0.97 -->

> **In 0.9.25.24–1.0.0.96**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> [Vision](vision.md) says when `EnterSight` states a unit's path, or its place and facing while it stands.

<!-- holds from 1.0.0.83 up to 4.21.0.0 -->

> **In 1.0.0.83–4.20**
>
> ## Resolving a path

<!-- holds from 1.0.0.86 up to 4.21.0.0 -->

> **In 1.0.0.86–4.20**
>
> A path is read into points by taking the first as it stands and then, for
> each point after it, taking each coordinate either as it stands or by adding
> the step to the coordinate of the point before. The point before means as
> that point resolved, not what the wire carried for it.

<!-- holds from 1.0.0.83 up to 4.21.0.0 -->

> **In 1.0.0.83–4.20**
>
> `conformance/vectors/algorithm` records paths and the points they resolve to.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> ## What a group can carry

<!-- holds from 3.13.0.399 up to 4.21.0.0 -->

> **In 3.13–4.20**
>
> ## What a group can carry

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> What the movements of a group can carry.

<!-- holds from 3.13.0.399 up to 4.21.0.0 -->

> **In 3.13–4.20**
>
> What the movements of a group can carry.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> A server MUST NOT send a movement with no points; a client refuses it.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> A server MUST NOT send a movement with no points; a client refuses it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST NOT send a movement with no points; a client refuses it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server MUST NOT send a movement with no points; a client refuses it.

<!-- holds from 0.9.25.24 up to 3.11.0.306 -->

> **In 0.9.25.24–3.10**
>
> A client reads nothing after a refused movement in its group, and still
> answers the group.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client takes nothing from the movements after a refused one in the same
> message.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client reads nothing after a refused movement in its group, and still answers the group.

<!-- holds from 0.9.25.24 up to 1.0.0.75 -->

> **In 0.9.25.24–1.0.0.74**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 1.0.0.86 up to 1.0.0.141 -->

> **In 1.0.0.86–1.0.0.140**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 4.4.0.1858 up to 4.21.0.0 -->

> **In 4.4–4.20**
>
> [Objects and identifiers](objects.md#messages-about-objects-a-client-does-not-hold) says what a client does with a movement whose unit it does not hold.

<!-- holds from 1.0.0.86 up to 4.21.0.0 -->

> **In 1.0.0.86–4.20**
>
> ## The origin

<!-- holds from 1.0.0.86 up to 4.21.0.0 -->

> **In 1.0.0.86–4.20**
>
> The origin a map's compact paths count from.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.

<!-- holds from 1.0.0.87 up to 1.0.0.96 -->

> **In 1.0.0.87–1.0.0.95**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> The origin is the midpoint of the bounds a map's navigation data covers, truncated to a whole number on each axis. **Nothing on the wire carries it.** Both ends hold it before a match begins, and an end holding a different one misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting. [Space](space.md) gives the origin of each map, keyed by the map number a server sends in `VersionSync`. A server hosting a map the table leaves out takes its origin from that map's navigation data.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 3.14.0.700 up to 4.4.0.1858 -->

> **In 3.14–4.3**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting. [Space](space.md) gives the origin of each map, keyed by the map number a server sends in `VersionSync`. A server hosting a map the table leaves out takes its origin from that map's navigation data.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting. [Space](space.md) gives the origin of each map, keyed by the map number a server sends in `VersionSync`. A server hosting a map the table leaves out takes its origin from that map's navigation data.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting. [Space](space.md) gives the origin of each map, keyed by the map number a server sends in `VersionSync`. A server hosting a map the table leaves out takes its origin from that map's navigation data.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The origin is the midpoint of the bounds a map's navigation data covers,
> truncated to a whole number on each axis. **Nothing on the wire carries it.**
> Both ends hold it before a match begins, and an end holding a different one
> misplaces every position it reads.
>
> A server MUST take the origin from the map it is hosting.
>
> [Space](space.md) gives the origin of each map, keyed by the map number a
> server sends in `VersionSync`. A server hosting a map the table leaves out
> takes its origin from that map's navigation data.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> ## Relocating rather than walking

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> ## Relocating rather than walking

<!-- holds from 1.0.0.96 up to 4.21.0.0 -->

> **In 1.0.0.96–4.20**
>
> ## Relocating rather than walking

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> Whether a path puts a unit at its start rather than walking it there.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> Whether a path puts a unit at its start rather than walking it there.

<!-- holds from 1.0.0.96 up to 4.21.0.0 -->

> **In 1.0.0.96–4.20**
>
> Whether a path puts a unit at its start rather than walking it there.

<!-- holds from 0.8.13.26 up to 1.0.0.61 -->

> **In 0.8.13.26–1.0.0.60**
>
> A path carries no flag and no token, so nothing relocates a unit: every path
> is walked.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.99 up to 1.0.0.103 -->

> **In 1.0.0.99–1.0.0.102**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.98 up to 1.0.0.99 -->

> **In 1.0.0.98**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.97 up to 1.0.0.98 -->

> **In 1.0.0.97**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.109 up to 1.0.0.110 -->

> **In 1.0.0.109**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.108 up to 1.0.0.109 -->

> **In 1.0.0.108**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.107 up to 1.0.0.108 -->

> **In 1.0.0.107**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.106 up to 1.0.0.107 -->

> **In 1.0.0.106**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.105 up to 1.0.0.106 -->

> **In 1.0.0.105**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.104 up to 1.0.0.105 -->

> **In 1.0.0.104**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.103 up to 1.0.0.104 -->

> **In 1.0.0.103**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.111 up to 1.0.0.126 -->

> **In 1.0.0.111–1.0.0.125**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.125 up to 1.0.0.126 -->

> **In 1.0.0.125**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.124 up to 1.0.0.125 -->

> **In 1.0.0.124**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.123 up to 1.0.0.124 -->

> **In 1.0.0.123**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.122 up to 1.0.0.123 -->

> **In 1.0.0.122**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.120 up to 1.0.0.122 -->

> **In 1.0.0.120–1.0.0.121**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.119 up to 1.0.0.120 -->

> **In 1.0.0.119**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.117 up to 1.0.0.119 -->

> **In 1.0.0.117–1.0.0.118**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.116 up to 1.0.0.117 -->

> **In 1.0.0.116**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.113 up to 1.0.0.116 -->

> **In 1.0.0.113–1.0.0.115**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.111 up to 1.0.0.113 -->

> **In 1.0.0.111–1.0.0.112**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.131 up to 1.0.0.132 -->

> **In 1.0.0.131**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.130 up to 1.0.0.131 -->

> **In 1.0.0.130**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.129 up to 1.0.0.130 -->

> **In 1.0.0.129**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.128 up to 1.0.0.129 -->

> **In 1.0.0.128**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.127 up to 1.0.0.128 -->

> **In 1.0.0.127**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.139 up to 1.0.0.140 -->

> **In 1.0.0.139**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.138 up to 1.0.0.139 -->

> **In 1.0.0.138**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.136 up to 1.0.0.138 -->

> **In 1.0.0.136–1.0.0.137**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.135 up to 1.0.0.136 -->

> **In 1.0.0.135**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.134 up to 1.0.0.135 -->

> **In 1.0.0.134**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.133 up to 1.0.0.134 -->

> **In 1.0.0.133**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 1.0.0.149 up to 1.0.0.150 -->

> **In 1.0.0.149**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.148 up to 1.0.0.149 -->

> **In 1.0.0.148**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.147 up to 1.0.0.148 -->

> **In 1.0.0.147**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.146 up to 1.0.0.147 -->

> **In 1.0.0.146**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.145 up to 1.0.0.146 -->

> **In 1.0.0.145**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.144 up to 1.0.0.145 -->

> **In 1.0.0.144**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.143 up to 1.0.0.144 -->

> **In 1.0.0.143**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.142 up to 1.0.0.143 -->

> **In 1.0.0.142**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.141 up to 1.0.0.142 -->

> **In 1.0.0.141**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 3.9.0.491 up to 3.10.0.237 -->

> **In 3.9**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 3.8.0.226 up to 3.9.0.491 -->

> **In 3.8**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 3.7.0.328 up to 3.8.0.226 -->

> **In 3.7**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 3.9.0.491 up to 3.10.0.237 -->

> **In 3.9**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.8.0.226 up to 3.9.0.491 -->

> **In 3.8**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.7.0.328 up to 3.8.0.226 -->

> **In 3.7**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 3.11.0.306 up to 3.13.0.399 -->

> **In 3.11–3.12**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 3.12.0.251 up to 3.13.0.399 -->

> **In 3.12**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 3.11.0.306 up to 3.12.0.251 -->

> **In 3.11**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 3.12.0.251 up to 3.13.0.399 -->

> **In 3.12**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.11.0.306 up to 3.12.0.251 -->

> **In 3.11**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.13.0.399 up to 4.5.0.260 -->

> **In 3.13–4.4**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 4.9.0.239 up to 4.10.0.369 -->

> **In 4.9**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.8.0.189 up to 4.9.0.239 -->

> **In 4.8**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.7.0.296 up to 4.8.0.189 -->

> **In 4.7**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.6.0.193 up to 4.7.0.296 -->

> **In 4.6**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.5.0.260 up to 4.6.0.193 -->

> **In 4.5**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.16.0.238 up to 4.17.0.233 -->

> **In 4.16**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.15.0.238 up to 4.16.0.238 -->

> **In 4.15**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.14.0.362 up to 4.15.0.238 -->

> **In 4.14**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.13.0.265 up to 4.14.0.362 -->

> **In 4.13**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.12.0.356 up to 4.13.0.265 -->

> **In 4.12**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.11.0.386 up to 4.12.0.356 -->

> **In 4.11**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.10.0.369 up to 4.11.0.386 -->

> **In 4.10**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A movement whose flag says so carries a token beside the unit (see `Movement`).

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A token unlike the one remembered for a unit puts the unit where the path begins rather than walking it there, where either ground axis differs by more than fifty world units, taken on its own. Fifty exactly does not, and height is not weighed. A token the receiving end already holds changes nothing, and neither does an unfamiliar one arriving while the unit is near enough. In both the path is followed and the remembered token kept, so a token is taken up only once it has moved something.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A movement whose flag says so carries a token beside the unit (see
> `Movement`). A receiving end remembers one token for each unit.
>
> A token unlike the remembered one puts the unit where the path begins rather
> than walking it there, where either ground axis differs by more than fifty
> world units, taken on its own. Fifty exactly does not, and height is not
> weighed.
>
> A token the receiving end already holds changes nothing, and neither does an
> unfamiliar one arriving while the unit is near enough. In both the path is
> followed and the remembered token kept, so a token is taken up only once it
> has moved something.

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> Whether the token a receiving end remembers for a unit begins at zero is not
> recorded.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> Whether the token a receiving end remembers for a unit begins at zero is not
> recorded.

<!-- holds from 1.0.0.150 up to 3.7.0.328 -->

> **In 1.0.0.150–3.6**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 3.13.0.399 up to 4.17.0.233 -->

> **In 3.13–4.16**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 4.17.0.233 up to 4.20.0.315 -->

> **In 4.17–4.19**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The token a receiving end remembers for a unit begins at zero.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client answers each group with one `WaypointAck`, listing each unit whose
> movement carried a token, in the order the group gives them, whether or not
> the client holds the unit, and none whose movement follows a refused one; the
> list is empty where it names none. A server MAY ignore it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client answers each group with one `WaypointAck`, listing every unit in it
> that carried a token, with an empty list where none did. A server MAY ignore
> it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client answers each group with one `WaypointAck`, listing every unit in it
> that carried a token, with an empty list where none did. A server MAY ignore
> it.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 1.0.0.127 up to 1.0.0.132 -->

> **In 1.0.0.127–1.0.0.131**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 1.0.0.151 up to 3.03.0.198 -->

> **In 1.0.0.151–3.02**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 3.7.0.328 up to 3.10.0.237 -->

> **In 3.7–3.9**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no units but leaves its count of units unset.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units but leaves its count of units unset, so a server MUST NOT rely on the
> count.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units and leaves its count of units unwritten, and travels on the transient
> channel.
>
> A client answers every `WaypointGroup` and `WaypointGroupAtSpeed` with a
> `WaypointAck` carrying the group's `syncId`, once it has read the group. It
> lists each unit whose movement carried a token, in the order the group gives
> them, whether or not the client holds the unit, and none from a movement with
> no points on.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> The `WaypointAck` a client sends for a `Path` or `PathWithSpeed` lists no
> units and carries a count of 0.
>
> A group's `WaypointAck` lists each unit whose movement carried a token, in
> the order the group gives them, whether or not the client holds the unit,
> and none whose movement follows a refused one.

## What a client asks for and what a server answers

An order from a client is a request: what a unit does is whatever the server
sends back.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> An order carries no path: only its destination, in world floats. A server
> works out the route itself and sends it in the path that answers the order.

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> An order carries no path: only its destination, in world floats.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> An order carries no path: only its destination, in world floats. A server
> works out the route itself and sends it in the path that answers the order.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A server moves the champion by answering the `MoveOrder` with a `WaypointGroup`, and the client returns that group's `syncId` in a `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.96 up to 1.0.0.97 -->

> **In 1.0.0.96**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.132 up to 1.0.0.133 -->

> **In 1.0.0.132**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 3.03.0.198 up to 3.04.0.78 -->

> **In 3.03**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 3.6.0.388 up to 3.7.0.328 -->

> **In 3.6**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server moves the champion by answering the `MoveOrder` with a
> `WaypointGroup`, and the client returns that group's `syncId` in a
> `WaypointAck` (see [Ordering](ordering.md)).

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client does not move its own champion on a right click by itself: the
> champion moves only along a path a server sends.

<!-- holds from 0.9.25.24 up to 1.0.0.61 -->

> **In 0.9.25.24–1.0.0.60**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 1.0.0.86 up to 1.0.0.87 -->

> **In 1.0.0.86**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> A client sends the `WaypointAck` before reading any movement in the group,
> and lists no units in it.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client sends the `WaypointAck` before reading any movement in the group,
> and lists no units in it.

<!-- holds from 1.0.0.74 up to 1.0.0.87 -->

> **In 1.0.0.74–1.0.0.86**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 1.0.0.132 up to 3.7.0.328 -->

> **In 1.0.0.132–3.6**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> Unless its player has movement prediction on, a client does not move its own
> champion on a right click by itself: the champion moves only along a path a
> server sends.

<!-- holds from 1.0.0.96 up to 1.0.0.127 -->

> **In 1.0.0.96–1.0.0.126**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 1.0.0.132 up to 3.7.0.328 -->

> **In 1.0.0.132–3.6**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 3.13.0.399 up to 3.14.0.700 -->

> **In 3.13**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client sends the path it would take, with its destination beside it in
> world floats. A `WaypointGroup` carrying that path back unchanged moves the
> champion along it.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client takes a `WaypointGroup` or a `WaypointGroupAtSpeed` on channels 2, 3
> and 4 alike.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> Where its player has movement prediction on, a client starts its champion
> toward the point it asked for, and puts it back where the server last had it if no path arrives.

<!-- holds from 4.4.0.1858 up to 4.18.0.271 -->

> **In 4.4–4.17**
>
> A path carried by `WaypointGroupAtSpeed` cannot be overridden by the player's
> orders.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> Where its player has movement prediction on, a client starts its champion
> toward the point it asked for. Where no path arrives, the champion stops about 125 units ahead of where the server last placed it, or at the point where that is nearer, and stays there.

<!-- holds from 1.0.0.108 up to 4.21.0.0 -->

> **In 1.0.0.108–4.20**
>
> ## Marking the ground

<!-- holds from 1.0.0.108 up to 4.21.0.0 -->

> **In 1.0.0.108–4.20**
>
> How the ground is marked.

<!-- holds from 1.0.0.108 up to 4.21.0.0 -->

> **In 1.0.0.108–4.20**
>
> `NavigationFlags` marks the ground within circles.

<!-- holds from 1.0.0.110 up to 1.0.0.111 -->

> **In 1.0.0.110**
>
> A server MAY send `NavigationFlags`. Once the map's ground grid is loaded, a
> client replaces the circles it holds with those it carries, and answers with
> its `syncId`; before then it takes nothing and does not answer.

<!-- holds from 1.0.0.126 up to 1.0.0.127 -->

> **In 1.0.0.126**
>
> A server MAY send `NavigationFlags`. Once its navigation grid exists, a client
> replaces the circles it holds with those it carries, and answers with its
> `syncId`; before then it takes nothing and does not answer.

<!-- holds from 1.0.0.140 up to 1.0.0.141 -->

> **In 1.0.0.140**
>
> A server MAY send `NavigationFlags`. Once the map's ground grid is loaded, a
> client replaces the circles it holds with those it carries, skipping any whose
> radius is 1000 or more, and answers with its `syncId`; before then it takes
> nothing and does not answer.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A server MAY send `NavigationFlags`. Once the map's ground grid is loaded, a
> client replaces the circles it holds with those it carries, and answers with
> its `syncId`; before then it takes nothing and does not answer.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A server MUST NOT send `NavigationFlags`: once the map's ground grid is
> loaded, a client fails on the first one it takes. Before then it drops each,
> marking nothing and answering nothing.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A server MUST NOT send `NavigationFlags`: a client whose map's ground data is
> loaded fails on the first one a match brings. Before that data is loaded, it
> takes nothing and does not answer.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A server MUST NOT send `NavigationFlags`: a client whose map's ground data is
> loaded fails on the first one a match brings.

<!-- messages -->

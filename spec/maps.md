# Maps

What stands on each map. A client places these objects as it loads the map,
before a server sends anything about them, and
[The client's data](data.md#what-a-server-reads) says how to find where each one
stands.

[Space](space.md#maps) gives each map's number, and the ground it covers.
[Objects and identifiers](objects.md#net-ids-of-what-a-map-holds) says which of
these objects a server can name, and how.

## What each map holds

These are the names of each map's objects, as their own files hold them. `T1` in a name is Order's side and
`T2` Chaos's; a shrine turret's name gives its side. The grass patches, whose
names all begin with `LevelProp_brush`, are left out.

The navigation points of a lane, `L`, `C` or `R`, in the order of their numbers,
mark the way along it from Order's base to Chaos's. Map 8's are named by route
and then by step: `__NAV_3_000` is the first step of route 3.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                          |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                     |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                               |
> | Shops                 | `ChaosShop`, `OrderShop01`                                                                                                                                                                                                     |
> | Shopkeepers           | `__ANIMS_01ChaosShop`, `__ANIMS_01OrderShop`                                                                                                                                                                                   |
> | Turrets               | `Turret_T1_C_00` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_00` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                     |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                           |
> | Navigation points     | `__NAV_C00` to `__NAV_C09`, `__NAV_C010` to `__NAV_C018`, `__NAV_L01` to `__NAV_L09`, `__NAV_L010` to `__NAV_L018`, `__NAV_R01` to `__NAV_R09`, `__NAV_R010` to `__NAV_R018`                                                   |

<!-- holds from 0.9.22.14 up to 0.9.25.24 -->

> **In 0.9.22.14–0.9.25.23**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                          |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                     |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                               |
> | Turrets               | `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                     |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                           |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                   |

<!-- holds from 0.9.25.24 up to 1.0.0.133 -->

> **In 0.9.25.24–1.0.0.132**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.133 up to 1.0.0.140 -->

> **In 1.0.0.133–1.0.0.139**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.140 up to 5.1.0.0 -->

> **In 1.0.0.140–4.21**
>
> Map 1 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |
> | Props                 | `LevelProp_ShopMale`, `LevelProp_ShopMale1`, `LevelProp_Yonkey`, `LevelProp_Yonkey1`                                                                                                                                                                                                   |

<!-- holds from 0.9.25.24 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.140**
>
> Map 2 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 0.9.25.24 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.140**
>
> Map 3 holds:
>
> | What                  | Names                                                    |
> | --------------------- | -------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                       |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                         |
> | Shops                 | `ChaosShop01`, `OrderShop01`                             |
> | Shopkeepers           | `__ANIMS_shopekeeper`                                    |
> | Turrets               | `Turret_T1_C_07`, `Turret_T1_C_08`, `Turret_T2_L_01`     |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                               |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`                        |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016` |

<!-- holds from 1.0.0.141 up to 1.0.0.150 -->

> **In 1.0.0.141–1.0.0.149**
>
> Map 3 holds:
>
> | What                  | Names                                                    |
> | --------------------- | -------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                       |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                         |
> | Shops                 | `ChaosShop01`, `OrderShop01`                             |
> | Turrets               | `Turret_T1_C_07`, `Turret_T1_C_08`, `Turret_T2_L_01`     |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                               |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`                        |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016` |

<!-- holds from 1.0.0.150 up to 3.04.0.78 -->

> **In 1.0.0.150–3.03**
>
> Map 3 holds:
>
> | What                  | Names                                                                                                                                                      |
> | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                                                                                                                         |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                           |
> | Shops                 | `ChaosShop01`, `OrderShop01`                                                                                                                               |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_07` to `Turret_T1_C_09`, `Turret_T1_C_010`, `Turret_T2_L_01` to `Turret_T2_L_04`      |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                 |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`, `____P_Order_Spawn_Barracks__C01`                                                                                       |
> | Points                | `Info_ChaosRandomThingy01`, `Info_ChaosRandomThingy02`, `Info_HealthPack01` to `Info_HealthPack04`, `Info_OrderRandomThingy01`, `Info_OrderRandomThingy02` |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`                                                                                                   |
> | Props                 | `LevelProp_ShopMale`, `LevelProp_ShopMale1`                                                                                                                |

<!-- holds from 1.0.0.25 up to 3.7.0.328 -->

> **In 1.0.0.25–3.6**
>
> Map 4 holds:
>
> | What                  | Names                                                                                                                                                                                                                                      |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
> | Inhibitors            | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                     |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                           |
> | Shops                 | `OrderShop01`, `chaosShop01`                                                                                                                                                                                                               |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper1`                                                                                                                                                                                              |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01`, `Turret_T1_C_06`, `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_R_02`, `Turret_T2_C_01`, `Turret_T2_L_01`, `Turret_T2_L_02`, `Turret_T2_R_01`, `Turret_T2_R_02` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                 |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                         |
> | Navigation points     | `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L024`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                         |
>
> In 1.0.0.25, map 4 also holds the turrets `Turret_T1_C_02` and `Turret_T2_C_02`.

<!-- holds from 1.0.0.132 up to 1.0.0.141 -->

> **In 1.0.0.132–1.0.0.140**
>
> Map 6 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                  |
> | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                             |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                       |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                           |
> | Shopkeepers           | `__ANIMS_shopekeeper`, `__ANIMS_shopekeeper2`, `__ANIMS_store1`, `__ANIMS_store2`                                                                                                                                                                                                      |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03` |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                             |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                   |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                           |

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Map 8 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_ChaosTurretShrine1`, `Turret_OrderTurretShrine`, `Turret_OrderTurretShrine1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Points                | `Info_BombPoint`, `Info_ChaosPortalExit`, `Info_HealthRelicA`, `Info_HealthRelicB`, `Info_HealthRelicC`, `Info_LargeRelic1`, `Info_LargeRelic2`, `Info_LesserRelic1` to `Info_LesserRelic8`, `Info_MinionGraveyardA`, `Info_MinionGraveyardB`, `Info_MinionGraveyardC`, `Info_MinionGraveyardD`, `Info_MinionGraveyardE`, `Info_MinionSpawnA1`, `Info_MinionSpawnA2`, `Info_MinionSpawnB1`, `Info_MinionSpawnB2`, `Info_MinionSpawnC1`, `Info_MinionSpawnC2`, `Info_MinionSpawnD1`, `Info_MinionSpawnD2`, `Info_MinionSpawnE1`, `Info_MinionSpawnE2`, `Info_NeutralA`, `Info_NeutralA_sub1`, `Info_NeutralA_sub2`, `Info_NeutralB`, `Info_NeutralB_sub1`, `Info_NeutralB_sub2`, `Info_NeutralC`, `Info_NeutralC_sub1`, `Info_NeutralC_sub2`, `Info_OrderPortalExit`, `Info_PointA`, `Info_PointB`, `Info_PointC`, `Info_PointD`, `Info_PointE`, `Info_SigilA`, `Info_SigilB`, `Info_Spawn_Barrier1`, `Info_Spawn_Barrier2`, `Info_Spawn_Chaos_Crystal`, `Info_Spawn_Order_Crystal`, `Info_SpeedShrine1` to `Info_SpeedShrine3`, `Info_SpeedShrine5` |
> | Navigation points     | `__NAV_0_000` to `__NAV_0_011`, `__NAV_1_000` to `__NAV_1_008`, `__NAV_2_000` to `__NAV_2_009`, `__NAV_3_000` to `__NAV_3_010`, `__NAV_4_000` to `__NAV_4_008`, `__NAV_5_000` to `__NAV_5_008`, `__NAV_6_000` to `__NAV_6_012`, `__NAV_7_000` to `__NAV_7_012`, `__NAV_8_000` to `__NAV_8_013`, `__NAV_9_000` to `__NAV_9_011`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
> | Props                 | `LevelProp_OdinClaw`, `LevelProp_OdinCrane`, `LevelProp_OdinCrane1`, `LevelProp_OdinRockSaw01`, `LevelProp_OdinRockSaw02`, `LevelProp_Odin_Drill`, `LevelProp_Odin_Lifts_Buckets`, `LevelProp_Odin_Lifts_Crystal`, `LevelProp_Odin_SOG_Chaos_Crystal`, `LevelProp_Odin_SOG_Order_Crystal`, `LevelProp_Odin_SoG_Chaos`, `LevelProp_Odin_SoG_Order`, `LevelProp_Odin_Windmill_Gears`, `LevelProp_Odin_Windmill_Propellers`, `LevelProp_SwainBeam1` to `LevelProp_SwainBeam3`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> Map 10 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                       |
> | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                                                                                                                      |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                            |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                                |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01`, `Turret_T1_C_06`, `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_R_02`, `Turret_T2_C_01`, `Turret_T2_L_01`, `Turret_T2_L_02`, `Turret_T2_R_01`, `Turret_T2_R_02`                                                                                                  |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                  |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                                                                                                                          |
> | Navigation points     | `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L024`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                                                                                                                          |
> | Props                 | `LevelProp_TT_Brazier1` to `LevelProp_TT_Brazier8`, `LevelProp_TT_Chains_Bot_Lane`, `LevelProp_TT_Chains_Order_Base`, `LevelProp_TT_Chains_Order_Periph`, `LevelProp_TT_Chains_Xaos_Base`, `LevelProp_TT_Nexus_Gears`, `LevelProp_TT_Nexus_Gears1`, `LevelProp_TT_Shopkeeper`, `LevelProp_TT_Shopkeeper1`, `LevelProp_TT_Speedshrine_Gears` |

<!-- holds from 4.20.0.315 up to 5.1.0.0 -->

> **In 4.20–4.21**
>
> Map 11 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T1_L1`, `Barracks_T1_R1`, `Barracks_T2_C1`, `Barracks_T2_L1`, `Barracks_T2_R1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Shops                 | `chaosShop01`, `orderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_01` to `Turret_T1_C_07`, `Turret_T1_L_02`, `Turret_T1_L_03`, `Turret_T1_R_02`, `Turret_T1_R_03`, `Turret_T2_C_01` to `Turret_T2_C_05`, `Turret_T2_L_01` to `Turret_T2_L_03`, `Turret_T2_R_01` to `Turret_T2_R_03`                                                                                                                                                                                                                                                                                                                                                                                                              |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Minion spawn points   | `__P_Chaos_Spawn_Barracks__C01`, `__P_Chaos_Spawn_Barracks__L01`, `__P_Chaos_Spawn_Barracks__R01`, `__P_Order_Spawn_Barracks__C01`, `__P_Order_Spawn_Barracks__L01`, `__P_Order_Spawn_Barracks__R01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`, `__NAV_L02` to `__NAV_L09`, `__NAV_L010` to `__NAV_L017`, `__NAV_R02` to `__NAV_R09`, `__NAV_R010` to `__NAV_R017`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Props                 | `LevelProp_SRU_AntlerMouse`, `LevelProp_SRU_AntlerMouse1` to `LevelProp_SRU_AntlerMouse11`, `LevelProp_SRU_storeKeeperNorth`, `LevelProp_sru_bird`, `LevelProp_sru_bird1`, `LevelProp_sru_bird2`, `LevelProp_sru_bird4`, `LevelProp_sru_bird5`, `LevelProp_sru_dragon_prop`, `LevelProp_sru_dragon_prop1`, `LevelProp_sru_gromp_prop`, `LevelProp_sru_gromp_prop3`, `LevelProp_sru_gromp_prop5` to `LevelProp_sru_gromp_prop13`, `LevelProp_sru_lizard`, `LevelProp_sru_lizard1` to `LevelProp_sru_lizard4`, `LevelProp_sru_lizard6` to `LevelProp_sru_lizard12`, `LevelProp_sru_snail`, `LevelProp_sru_snail1`, `LevelProp_sru_snail3` to `LevelProp_sru_snail9`, `LevelProp_sru_storekeepersouth` |

<!-- holds from 3.6.0.388 up to 5.1.0.0 -->

> **In 3.6–4.21**
>
> Map 12 holds:
>
> | What                  | Names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
> | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
> | Inhibitors            | `Barracks_T1_C1`, `Barracks_T2_C1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
> | Nexuses               | `HQ_T1`, `HQ_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
> | Shops                 | `ChaosShop01`, `OrderShop01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
> | Turrets               | `Turret_ChaosTurretShrine`, `Turret_OrderTurretShrine`, `Turret_T1_C_07` to `Turret_T1_C_09`, `Turret_T1_C_010`, `Turret_T2_L_01` to `Turret_T2_L_04`                                                                                                                                                                                                                                                                                                                                                                                                                                   |
> | Champion spawn points | `__Spawn_T1`, `__Spawn_T2`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
> | Minion spawn points   | `____P_Chaos_Spawn_Barracks__C01`, `____P_Order_Spawn_Barracks__C01`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
> | Points                | `Info_ChaosRandomThingy01`, `Info_HealthPack01` to `Info_HealthPack04`, `Info_OrderRandomThingy01`, `Info_OrderRandomThingy02`                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
> | Navigation points     | `__NAV_C02` to `__NAV_C09`, `__NAV_C010` to `__NAV_C016`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
> | Props                 | `LevelProp_HA_AP_BannerMidBridge`, `LevelProp_HA_AP_BridgeLaneStatue1` to `LevelProp_HA_AP_BridgeLaneStatue8`, `LevelProp_HA_AP_Chains1` to `LevelProp_HA_AP_Chains6`, `LevelProp_HA_AP_Chains_Long`, `LevelProp_HA_AP_Chains_Long1` to `LevelProp_HA_AP_Chains_Long3`, `LevelProp_HA_AP_Cutaway`, `LevelProp_HA_AP_Hermit`, `LevelProp_HA_AP_Hermit_Robot1`, `LevelProp_HA_AP_HeroTower`, `LevelProp_HA_AP_PeriphBridge`, `LevelProp_HA_AP_Poro`, `LevelProp_HA_AP_Poro1` to `LevelProp_HA_AP_Poro6`, `LevelProp_HA_AP_ShpNorth`, `LevelProp_HA_AP_ShpSouth`, `LevelProp_HA_AP_Viking` |

## The camps

The [level scripts](data.md#level-scripts) of a map give its camps: their
monsters, where each stands, and how long they take to come and to come again.

The camps of a map start at the match time 100, in seconds, but on map 10 at 85,
and on maps 3 and 12 at 70, or at 55 in the mode `FIRSTBLOOD`. A server SHOULD count
the delay before each first fills from then. A camp sits at the place of its
first monster. One with several groups draws one of them, by their chances, each
time it fills.

<!-- holds from 0.8.13.26 up to 0.9.22.14 -->

> **In 0.8.13.26–0.9.22.13**
>
> Each time a camp fills again, the `damageBonus` of its monsters is 25 higher and
> their `healthBonus` 50 higher, both from 0.

<!-- holds from 0.9.25.24 up to 1.0.0.127 -->

> **In 0.9.25.24–1.0.0.126**
>
> Each time a camp's delay runs out, before its first fill or a later one, the
> `healthBonus` of its monsters is 50 higher, from 0.

<!-- holds from 1.0.0.132 up to 3.7.0.328 -->

> **In 1.0.0.132–3.6**
>
> Each time the delay of a camp on map 4 runs out, before its first fill or a
> later one, the `healthBonus` of its monsters is 50 higher, from 0.

<!-- holds from 0.9.25.24 up to 1.0.0.141 -->

> **In 0.9.25.24–1.0.0.140**
>
> Map 3 has no camps, though it has a script for them.

<!-- holds from 1.0.0.150 up to 5.1.0.0 -->

> **In 1.0.0.150–4.21**
>
> In the mode `TUTORIAL`, maps 3 and 12 have no camps.

<!-- holds from 1.0.0.126 up to 5.1.0.0 -->

> **In 1.0.0.126–4.21**
>
> Map 8 has no camps, though it has a script for them.

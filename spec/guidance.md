# Tutorial and guidance

<!-- holds from 0.9.22.14 up to 0.9.22.16 -->

> **In 0.9.22.14–0.9.22.15**
>
> What a server shows a player to lead them: highlights and the tutorial.

<!-- holds from 0.9.22.16 up to 1.0.0.104 -->

> **In 0.9.22.16–1.0.0.103**
>
> What a server shows a player to lead them: objectives and text at the side of the screen, highlights, and the tutorial.

<!-- holds from 1.0.0.104 up to 4.21.0.0 -->

> **In 1.0.0.104–4.20**
>
> What a server shows a player to lead them: tips, quests, objectives and text at the side of the screen, highlights, and the tutorial.

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## Highlights

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> How a player's eye is drawn to parts of the screen and to units.

<!-- holds from 0.9.22.14 up to 0.9.22.16 -->

> **In 0.9.22.14–0.9.22.15**
>
> A server lights up units with `UnitHighlighted` and `UnitHighlightRemoved`.

<!-- holds from 0.9.22.16 up to 0.9.25.21 -->

> **In 0.9.22.16–0.9.25.20**
>
> A server lights up parts of the screen and units with `HudHighlighted`, `UnitHighlighted` and `UnitHighlightRemoved`, and makes part of the shop blink with `ShopHighlighted`.

<!-- holds from 0.9.25.21 up to 1.0.0.104 -->

> **In 0.9.25.21–1.0.0.103**
>
> A server lights up parts of the screen and units with `HudHighlighted`, `HudHighlightToggled`, `UnitHighlighted` and `UnitHighlightRemoved`, and makes part of the minimap or of the shop blink with `MinimapHighlighted` and `ShopHighlighted`.

<!-- holds from 1.0.0.104 up to 1.0.0.144 -->

> **In 1.0.0.104–1.0.0.143**
>
> A server lights up parts of the screen and units with `HudHighlighted`, `HudHighlightToggled`, `UiHighlight`, `UnitHighlighted` and `UnitHighlightRemoved`, and makes part of the minimap or of the shop blink with `MinimapHighlighted` and `ShopHighlighted`.

<!-- holds from 1.0.0.144 up to 4.21.0.0 -->

> **In 1.0.0.144–4.20**
>
> A server lights up parts of the screen and units with `HudHighlighted`, `HudHighlightToggled`, `UiHighlight`, `UnitHighlighted` and `UnitHighlightRemoved`.

<!-- holds from 1.0.0.150 up to 1.0.0.151 -->

> **In 1.0.0.150**
>
> A server MUST NOT send a `UiHighlight` showing an element above 14: a client fails on one.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> `HudHighlighted` lights elements 0 to 8 for part 0 and element 0 alone for
> part 2. A client lights nothing for any other part.

<!-- holds from 0.9.22.16 up to 1.0.0.104 -->

> **In 0.9.22.16–1.0.0.103**
>
> ## Objectives

<!-- holds from 1.0.0.104 up to 4.21.0.0 -->

> **In 1.0.0.104–4.20**
>
> ## Tips, quests and objectives

<!-- holds from 0.9.22.16 up to 1.0.0.104 -->

> **In 0.9.22.16–1.0.0.103**
>
> How a player is guided with objectives.

<!-- holds from 1.0.0.104 up to 4.21.0.0 -->

> **In 1.0.0.104–4.20**
>
> How a player is guided with tips, quests and objectives.

<!-- holds from 0.9.22.16 up to 1.0.0.104 -->

> **In 0.9.22.16–1.0.0.103**
>
> A server can show, change and hide an objective panel (`ObjectiveShown`, `ObjectiveReplaced`, `ObjectiveHidden`) and a box of text at the side of the screen (`SideTextShown`, `SideTextRefreshed`, `SideTextHidden`).

<!-- holds from 1.0.0.104 up to 4.7.0.296 -->

> **In 1.0.0.104–4.6**
>
> A server puts a tip in front of a player with `TipShown`, addressed to that player's champion, and `TipEvent` carries a client's report of a click on a tip or its closing. A server can add, complete and remove quests in the quest tracker with `QuestUpdated`, and `QuestEvent` carries a client's report of the pointer passing over a quest, or a click on it. A server can also show, change and hide an objective panel (`ObjectiveShown`, `ObjectiveReplaced`, `ObjectiveHidden`) and a box of text at the side of the screen (`SideTextShown`, `SideTextRefreshed`, `SideTextHidden`).

<!-- holds from 4.7.0.296 up to 4.21.0.0 -->

> **In 4.7–4.20**
>
> A server puts a tip in front of a player with `TipShown`, addressed to that player's champion, and `TipEvent` carries a client's report of a click on a tip or its closing. A server can add, complete and remove quests in the quest tracker with `QuestUpdated`, and `QuestEvent` carries a client's report of the pointer passing over a quest, or a click on it. A server can also show, change and hide an objective panel (`ObjectiveShown`, `ObjectiveReplaced`, `ObjectiveHidden`) and a box of text at the side of the screen (`SideTextShown`, `SideTextRefreshed`, `SideTextHidden`), and tell a champion something has come about (`Situation`).

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> ## The tutorial

<!-- holds from 0.9.22.14 up to 4.21.0.0 -->

> **In 0.9.22.14–4.20**
>
> What the tutorial adds to a match.

<!-- holds from 3.10.0.237 up to 3.11.0.306 -->

> **In 3.10**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL and a
> setting of its own turns the tutorial on, whatever the map.

<!-- holds from 4.4.0.1858 up to 4.5.0.260 -->

> **In 4.4**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL, in
> any case, and the data the client installs for the map turns the tutorial
> on. Of the maps, only map 12's data does.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL, in any case, and the data the client installs for the map turns the tutorial on. Of the maps, only map 12's data does.

<!-- holds from 4.17.0.233 up to 4.18.0.271 -->

> **In 4.17**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL, in
> any case, and the data the client installs for the map turns the tutorial
> on. Of the maps, only map 12's data does.

<!-- holds from 4.18.0.271 up to 4.20.0.315 -->

> **In 4.18–4.19**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL, in any case, and the data the client installs for the map turns the tutorial on. Of the maps, only map 12's data does.

<!-- holds from 4.20.0.315 up to 4.21.0.0 -->

> **In 4.20**
>
> A client is in the tutorial where `VersionSync` names the mode TUTORIAL, in
> any case, and the data the client installs for the map turns the tutorial
> on. Of the maps, only map 12's data does.

<!-- holds from 0.9.22.14 up to 0.9.25.21 -->

> **In 0.9.22.14–0.9.25.20**
>
> In the tutorial, a server can open the tutorial's popup (`TutorialPopup`).

<!-- holds from 0.9.25.21 up to 0.9.25.24 -->

> **In 0.9.25.21–0.9.25.23**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 0.9.25.24 up to 0.9.25.36 -->

> **In 0.9.25.24–0.9.25.35**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 0.9.25.36 up to 1.0.0.25 -->

> **In 0.9.25.36–1.0.0.24**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 1.0.0.61 up to 1.0.0.74 -->

> **In 1.0.0.61–1.0.0.73**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 1.0.0.75 up to 1.0.0.86 -->

> **In 1.0.0.75–1.0.0.85**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 1.0.0.97 up to 1.0.0.110 -->

> **In 1.0.0.97–1.0.0.109**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 1.0.0.110 up to 3.04.0.78 -->

> **In 1.0.0.110–3.03**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 3.04.0.78 up to 3.6.0.388 -->

> **In 3.04–3.5**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 3.6.0.388 up to 4.5.0.260 -->

> **In 3.6–4.4**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 4.5.0.260 up to 4.17.0.233 -->

> **In 4.5–4.16**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`).

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> In the tutorial, a server can put lines of the client's own text in its chat (`TutorialChatLine`) and open the tutorial's popup (`TutorialPopup`), which the client answers with `TutorialPopupClosed`.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client takes `TutorialChatLine` in any match.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client takes `TutorialChatLine` in any match.

<!-- holds from 1.0.0.86 up to 4.21.0.0 -->

> **In 1.0.0.86–4.20**
>
> A client takes `TutorialChatLine` in any match.

<!-- holds from 1.0.0.25 up to 1.0.0.61 -->

> **In 1.0.0.25–1.0.0.60**
>
> A client takes `TutorialPopup` in any match.

<!-- holds from 1.0.0.74 up to 1.0.0.75 -->

> **In 1.0.0.74**
>
> A client takes `TutorialPopup` in any match.

<!-- holds from 1.0.0.86 up to 1.0.0.97 -->

> **In 1.0.0.86–1.0.0.96**
>
> A client takes `TutorialPopup` in any match.

<!-- holds from 4.17.0.233 up to 4.21.0.0 -->

> **In 4.17–4.20**
>
> A client takes `TutorialPopup` in any match.

<!-- messages -->

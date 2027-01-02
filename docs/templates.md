# Templates

Each template is a small mod that works as it is. Copy its folder, change the name, and build on it. All four are [on GitHub](https://github.com/Master3307/BHL-Modding-Guide/tree/master/templates).

How to build and start one is explained in [Your first mod](./first-mod.md). All but the first need [the library](./first-mod.md#library) to build.

<div class="for-beginners">

Don’t worry about the code on this page. You don’t have to understand all of it to use a template: the lines behind `//` say what each part does, and [Understand code](./code-basics.md) explains the signs.

</div>

<div class="for-middle">

Take the one that is closest to your idea. The comments in the code say what each part does and what you can change.

</div>

<div class="for-advanced">

They build against NuGet packages only, with `net35` as the target, and need no file of the game. All but Basic expect the library at `lib/BHLLibrary.dll`. `mod.json` and `icon.png` are built in as resources.

</div>

## Which one do I need?

| I want to … | Template |
| :--- | :--- |
| change how the game behaves | [Basic](#basic) |
| add a sword, armor or trinket | [Item](#item) |
| make a menu | [Window](#window) |
| add a place on the map | [Place](#place) |

## In every folder

| File | What it is for |
| :--- | :--- |
| `….cs` | The code |
| `….csproj` | Tells the computer how to build it |
| `mod.json` | Name, description and links for the mod manager |
| `icon.png` | The picture in the mod manager |

## Basic

One setting, and one change to the game: the hero walks faster. This one doesn’t need the library.

<<< ../templates/1-Basic/BasicPlugin.cs

**Try this:** change `___playerSpeed` to another stat. A name like `playerSpeed` is a variable in the game’s class `Database`, with three underscores in front. How to look into the game is in [How the game works](./the-game.md).

## Item

The Lucky Coin, a trinket with its own picture that every shop sells.

<img src="./pictures/item.webp" alt="The Lucky Coin worn as a trinket in the inventory" width="940" height="720">

<<< ../templates/2-Item/ItemPlugin.cs

**Try this:** copy a sword instead of the armlet, and give it a higher `weaponPower`. All values are in [How the game works](./the-game.md#items).

## Window

A window with tabs, a list, buttons and a key to open it.

<img src="./pictures/window.webp" alt="The window from the template, with three tabs, a list and buttons" width="1280" height="720">

<<< ../templates/3-Window/WindowPlugin.cs

**Try this:** put a slider into it. Everything you can draw is in [Windows and settings](./windows-and-settings.md#windows).

## Place

“Old Road”, a new place under Eston.

<img src="./pictures/place.webp" alt="Old Road listed under Eston on the map" width="1280" height="720">

<<< ../templates/4-Place/PlacePlugin.cs

**Try this:** let it lead somewhere else. The names of the levels are in [How the game works](./the-game.md#places).

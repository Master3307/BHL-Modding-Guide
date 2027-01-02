# Words explained

<div class="for-beginners">

You don’t have to learn these. Come back when you meet a word you don’t know.

| Word | What it means |
| :--- | :--- |
| **BepInEx** | The loader. It starts together with the game and brings in the mods. |
| **Build** | Turn code into a file the game can use. |
| **C#** | The programming language of this game’s mods. You say “C sharp”. |
| **Class** | A part of the code that belongs together. `Database` is the game’s class for everything about the character. |
| **Config** | The settings of a mod. Each mod has a file for them in `BepInEx/config`. |
| **Console** | A window that shows the log while you play. |
| **Debug** | Look for a mistake in your code. |
| **Dependency** | Another mod that a mod needs. |
| **DLL** | A file with finished code. A mod is one `.dll` file. |
| **Error** | A message that something went wrong. It mostly says where. |
| **Field** | A value in a class, such as the gold in `Database`. |
| **GUID** | The unmistakable name of a mod, such as `com.yourname.fastwalking`. Players only see it in small letters in the mod manager. [You make it up yourself](./publishing#guid). |
| **Harmony** | The tool that puts your code before or after the game’s own. It comes with BepInEx. |
| **Hook** or **patch** | A place in the game’s code where yours is added. |
| **Library** | The mod that other mods share, so that they don’t get in each other’s way. |
| **Log** | A text file in which mods write down what they do and what went wrong. |
| **Method** | A piece of code with a name that does one thing, such as `takeDamage`. |
| **NPC** | A person in the game who isn’t a player. |
| **Plugin** | What BepInEx calls a mod. |
| **Postfix** and **prefix** | A hook that runs after the game’s method, and one that runs before it. |
| **Proton** | Makes Windows games run on Linux and Steam Deck. |
| **Release** | A finished version of a mod that others can download. |
| **Repository** | The place of a project on GitHub, with all its files. |
| **SDK** | The program that turns code into a mod. |
| **Spawn** | Make an item or enemy appear. |
| **Template** | A small finished mod to start from. |
| **Terminal** | A window where you write commands instead of clicking. |
| **Traverse** | A tool from Harmony that finds the game’s fields by their name. |
| **Unity** | The engine the game is made with. |
| **Variable** | A value with a name, such as `gold`. |

</div>

<div class="for-middle">

The words that are special to modding and to this game.

| Word | What it means |
| :--- | :--- |
| **BepInEx** | The loader. It starts together with the game and brings in the mods. |
| **C#** | The programming language of this game’s mods. You say “C sharp”. |
| **Dependency** | Another mod that a mod needs. |
| **GUID** | The unmistakable name of a mod, such as `com.yourname.fastwalking`. Players only see it in small letters in the mod manager. [You make it up yourself](./publishing#guid). |
| **Harmony** | The tool that puts your code before or after the game’s own. It comes with BepInEx. |
| **Hook** or **patch** | A place in the game’s code where yours is added. |
| **Library** | The mod that other mods share, so that they don’t get in each other’s way. |
| **NPC** | A person in the game who isn’t a player. |
| **Plugin** | What BepInEx calls a mod. |
| **Postfix** and **prefix** | A hook that runs after the game’s method, and one that runs before it. |
| **Proton** | Makes Windows games run on Linux and Steam Deck. |
| **Spawn** | Make an item or enemy appear. |
| **Traverse** | A tool from Harmony that finds the game’s fields by their name. |
| **Unity** | The engine the game is made with. |

</div>

<div class="for-advanced">

What the names in this guide and in the game’s code stand for.

| Word | What it means |
| :--- | :--- |
| **BepInEx** | Version 5, for Mono and 32-bit. It loads every plugin in `BepInEx/plugins` at the start. |
| **`Database`** | The game’s class for the character, and for the lists of items, heads and places |
| **Doorstop** | The `winhttp.dll` beside the game. It starts BepInEx before Unity loads the game’s code. |
| **GUID** | The id in `[BepInPlugin]`. The config file is named after it, and the library uses it in saves. [How to choose one](./publishing.md#guid) |
| **HarmonyX** | The version of Harmony that comes with BepInEx. Patches are made while the game runs. |
| **IMGUI** | Unity’s old system for interfaces, with `OnGUI`. The library’s `Panel` uses it. |
| **Library** | BHL Library. It gives out places in the game’s lists, so that mods don’t clash. |
| **`MotherBrain_…`** | The game’s main class for each screen, such as `MotherBrain_Ground` for levels |
| **Plugin** | A class that derives from `BaseUnityPlugin`. A mod is usually one. |
| **`PlayerPrefs`** | Where the game keeps its saves. On Windows that is the registry. |
| **Traverse** | Harmony’s helper for reflection |
| **UnityScript** | The language the game was written in. ILSpy shows it as C#. |

</div>

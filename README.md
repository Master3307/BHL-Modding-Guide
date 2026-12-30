<h1 align="center">BHL Modding Guide</h1>

<p align="center">Make your own mods for <a href="https://store.steampowered.com/app/1122490">Battleheart Legacy</a>, with four templates to start from.</p>

<p align="center">
  <img src="screenshots/window.png" alt="A mod's window that looks like the game's own inventory" width="600">
</p>

<h2>📖・Guide</h2>

1. [Getting started](docs/1-getting-started.md): your first mod in the game
2. [How the game works](docs/2-the-game.md): where items, levels and stats are
3. [The library](docs/3-the-library.md): add and change things without breaking other mods
4. [Windows and settings](docs/4-windows-and-settings.md): menus that look native
5. [Testing](docs/5-testing.md): without risking your saves
6. [Publishing](docs/6-publishing.md): icon, details, updates and mod managers

<h2>🧩・Templates</h2>

Copy a folder, rename it, and change what is in it. Each one works as it is.

| | Template | What it shows |
| :---: | :--- | :--- |
| <img src="templates/1-Basic/icon.png" alt="" width="64"> | [Basic](templates/1-Basic) | A setting, and one change to the game's code |
| <img src="templates/2-Item/icon.png" alt="" width="64"> | [Item](templates/2-Item) | A new item with its own picture, sold in shops |
| <img src="templates/3-Window/icon.png" alt="" width="64"> | [Window](templates/3-Window) | Tabs, a list, buttons and a key |
| <img src="templates/4-Place/icon.png" alt="" width="64"> | [Place](templates/4-Place) | A new entry on the map |

| The Lucky Coin from the item template | The Old Road from the place template |
| :---: | :---: |
| <img src="screenshots/item.png" alt="The Lucky Coin worn as a trinket in the inventory" width="400"> | <img src="screenshots/place.png" alt="Old Road listed under Eston on the map" width="400"> |

<h2>⚙️・How it fits together</h2>

- **[BepInEx](https://github.com/BepInEx/BepInEx)** loads mods into the game.
- **[BHL Library](https://github.com/Master3307/BHL-Library)** is the shared engine. Mods hand it what they want to add or change, and it takes care that they don't get in each other's way.
- **[BHL Mod Manager](https://github.com/Master3307/BHL-Mod-Manager)** shows, installs and updates mods inside the game, and tells the player about clashes.
- **[BHL Mod List](https://github.com/Master3307/BHL-Mod-List)** has every mod, and the manager shows it in the game. Yours can be on it too.

<h2>❕・Credits</h2>

Battleheart Legacy is made by Mika Mobile. This is a fan project, not made or supported by them, and it contains no game files. The guide is vibecoded with [Claude AI](https://claude.com/claude-code) and released under the [MIT License](LICENSE), so you may use the templates for anything.

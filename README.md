<h1 align="center">BHL Modding Guide</h1>

<p align="center">Play <a href="https://store.steampowered.com/app/1122490">Battleheart Legacy</a> with mods, or make your own.</p>

<h3 align="center"><a href="https://bhl-modding-guide.master3307.org">Read the guide</a></h3>

<p align="center">
  <a href="https://bhl-modding-guide.master3307.org"><img src="docs/pictures/manager.webp" alt="The mod manager inside the game" width="600"></a>
</p>

<h2>📖・Guide</h2>

**Play with mods**

- [Install mods](https://bhl-modding-guide.master3307.org/install)
- [Use the mod manager](https://bhl-modding-guide.master3307.org/mod-manager)
- [All mods](https://bhl-modding-guide.master3307.org/mods)
- [Keep your saves safe](https://bhl-modding-guide.master3307.org/saves)
- [When something is wrong](https://bhl-modding-guide.master3307.org/help)

**Make mods**, with texts for beginners, for people in between and for people who know their way around

- [Get ready](https://bhl-modding-guide.master3307.org/get-ready)
- [Your first mod](https://bhl-modding-guide.master3307.org/first-mod)
- [Understand code](https://bhl-modding-guide.master3307.org/code-basics)
- [Change what the game does](https://bhl-modding-guide.master3307.org/change-the-game)
- [Examples to copy](https://bhl-modding-guide.master3307.org/examples)
- [Templates](https://bhl-modding-guide.master3307.org/templates)
- [How the game works](https://bhl-modding-guide.master3307.org/the-game)
- [The library](https://bhl-modding-guide.master3307.org/library)
- [Windows and settings](https://bhl-modding-guide.master3307.org/windows-and-settings)
- [Test your mod](https://bhl-modding-guide.master3307.org/testing)
- [Publish your mod](https://bhl-modding-guide.master3307.org/publishing)
- [Words explained](https://bhl-modding-guide.master3307.org/words)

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
| <img src="docs/pictures/item.webp" alt="The Lucky Coin worn as a trinket in the inventory" width="400"> | <img src="docs/pictures/place.webp" alt="Old Road listed under Eston on the map" width="400"> |

<h2>⚙️・How it fits together</h2>

- **[BepInEx](https://github.com/BepInEx/BepInEx)** loads mods into the game.
- **[BHL Library](https://github.com/Master3307/BHL-Library)** is the shared engine. Mods hand it what they want to add or change, and it takes care that they don't get in each other's way.
- **[BHL Mod Manager](https://github.com/Master3307/BHL-Mod-Manager)** shows, installs and updates mods inside the game, and tells the player about clashes.
- **[BHL Mod List](https://github.com/Master3307/BHL-Mod-List)** has every mod, and the manager shows it in the game. Yours can be on it too.

- **[BHL Modding Tools](https://github.com/Master3307/BHL-Modding-Tools)** are dev tools inside the game, and have this guide to read offline.

<h2>🔨・Change the guide</h2>

The pages are the Markdown files in `docs`. With [Node.js](https://nodejs.org) installed, `npm install` and `npm run dev` show the site on your computer. Everything on `master` goes online by itself.

<h2>❕・Credits</h2>

Battleheart Legacy is made by Mika Mobile. This is a fan project, not made or supported by them, and it contains no game files. The guide is vibecoded with [Claude AI](https://claude.com/claude-code) and released under the [MIT License](LICENSE), so you may use the templates for anything.

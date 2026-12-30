# Publish your mod

## Describe your mod

The mod manager shows players a page about each mod: its name, its picture, who made it and what it does. You write that page in a small text file, `mod.json`.

<img src="./pictures/manager.webp" alt="A mod with its icon and details in the mod manager" width="1280" height="720">

Each template already has a `mod.json`, next to the `.csproj`. Open it with any text editor and put in your own words. When you build your mod, the file goes into the `.dll` by itself, so you still share only one file.

```json
{
  "name": "Lucky Coin",
  "description": "A trinket that every shop sells.",
  "author": "Your name",
  "homepage": "https://github.com/you/lucky-coin",
  "license": "MIT",
  "updates": "https://github.com/you/lucky-coin"
}
```

You can leave out any line. This is what each one does:

| Line | What to write | What it does |
| :--- | :--- | :--- |
| `name` | The name of your mod | Players see it in the list. Without it, they see the name from `[BepInPlugin]`. |
| `description` | One or two sentences | Tells players what your mod does. |
| `author` | Your name or nickname | Stands beside the version: “Version 1.0.0 by Your name”. |
| `homepage` | A link to a page about your mod | The button **Website** opens it. |
| `license` | What others may do with your code, such as `MIT` | Stands under the version. [Choose a license](https://choosealicense.com) explains them. |
| `updates` | The link to your project on GitHub | The manager looks there for new versions. Without it, players don’t get updates. |

The version and the GUID aren’t in this file. They come from your code.

::: tip If the page stays empty
Then there is a typing mistake in the file. Text needs `"` on both sides, and there is a comma after every line but the last.
:::

### The GUID {#guid}

The GUID is the name by which the game and other mods recognise your mod. **You make it up yourself**, once, in your code. It is the first of the three texts in `[BepInPlugin]`:

```csharp
[BepInPlugin("com.yourname.luckycoin", "Lucky Coin", "1.0.0")]
//            GUID                      name          version
```

- Write `com.`, then your name, a dot and the name of your mod. If you have a website, people usually start with its address backwards.
- Use only small letters, numbers and dots.
- No other mod may have the same one. With your name in it, that is easy.
- Never change it after your first release. Otherwise players have your mod twice, and their settings are gone.

### The icon

Put a picture called `icon.png` next to `mod.json`. It should be square, 256 × 256 pixels. Without one, players see the first letter of the name.

### Mods that yours needs

If your mod can’t run without another one, such as the library, say so in two places.

**In your code**, above your class. This is what counts: without that mod, yours doesn’t start.

```csharp
[BepInDependency("de.mrkoby07.bhl.library")]
```

**In `mod.json`**, under `needs`. The manager reads there what the mod is called and where to get it, and installs it along with yours.

```json
"needs": [
  {
    "guid": "de.mrkoby07.bhl.library",
    "name": "Library",
    "link": "https://github.com/Master3307/BHL-Library"
  }
]
```

| Line | What to write |
| :--- | :--- |
| `guid` | The GUID of the other mod. Don’t make one up here: copy it exactly, the same in both places. |
| `name` | What players call it |
| `link` | Its project on GitHub |

**Where do I find the GUID of another mod?** Look for `[BepInPlugin(` in its code. The first text after it is the GUID. If you have the mod installed and it has settings, its file in `BepInEx/config` is called the same: `de.mrkoby07.bhl.library.cfg` belongs to `de.mrkoby07.bhl.library`.

::: details The GUIDs of all mods on the list
| Mod | GUID |
| :--- | :--- |
| Armor Colors | `de.mrkoby07.bhl.armorcolors` |
| Cheat Menu | `de.mrkoby07.bhl.cheatmenu` |
| Creative World | `de.mrkoby07.bhl.creativeworld` |
| Drops and Shops | `de.mrkoby07.bhl.dropsandshops` |
| Enemy Spawner | `de.mrkoby07.bhl.enemyspawner` |
| Hair Colors | `de.mrkoby07.bhl.haircolors` |
| Item Spawner | `de.mrkoby07.bhl.itemspawner` |
| Library | `de.mrkoby07.bhl.library` |
| Mod Manager | `de.mrkoby07.bhl.modmanager` |
| NPC Outfits | `de.mrkoby07.bhl.outfits` |
| Pause Menu | `de.mrkoby07.bhl.pausemenu` |
| Quest Places | `de.mrkoby07.bhl.questplaces` |
| Save Editor | `de.mrkoby07.bhl.saveeditor` |
| Scrolling | `de.mrkoby07.bhl.scrolling` |
| Small Talk | `de.mrkoby07.bhl.smalltalk` |
:::

### Mods that go well with yours

These are only a suggestion. Your mod runs without them, and they aren’t installed by themselves. They go under `worksWith`, with one more line: `about` says in a few words why they fit.

```json
"worksWith": [
  {
    "guid": "de.mrkoby07.bhl.itemspawner",
    "name": "Item Spawner",
    "link": "https://github.com/Master3307/BHL-Item-Spawner",
    "about": "The coin is in its grid."
  }
]
```

Players see both lists behind a button on the page of your mod:

<img src="./pictures/needs.webp" alt="The mods that a mod needs and goes well with" width="1280" height="720">

If your code does something extra when the other mod is there, let that mod start first, and check for it:

```csharp
[BepInDependency("de.mrkoby07.bhl.itemspawner",
    BepInDependency.DependencyFlags.SoftDependency)]
```

```csharp
if (Chainloader.PluginInfos.ContainsKey("de.mrkoby07.bhl.itemspawner"))
    Logger.LogInfo("The Item Spawner is here too.");
```

`Chainloader` needs `using BepInEx.Bootstrap;` at the top of the file.

::: details The whole file with everything in it
```json
{
  "name": "Lucky Coin",
  "description": "A trinket that every shop sells.",
  "author": "Your name",
  "homepage": "https://github.com/you/lucky-coin",
  "license": "MIT",
  "updates": "https://github.com/you/lucky-coin",
  "needs": [
    {
      "guid": "de.mrkoby07.bhl.library",
      "name": "Library",
      "link": "https://github.com/Master3307/BHL-Library"
    }
  ],
  "worksWith": [
    {
      "guid": "de.mrkoby07.bhl.itemspawner",
      "name": "Item Spawner",
      "link": "https://github.com/Master3307/BHL-Item-Spawner",
      "about": "The coin is in its grid."
    }
  ]
}
```
:::

## Release on GitHub

1. Raise the version in `[BepInPlugin]`.
2. Make a release with the same number as its tag, such as `v1.1.0`.
3. Attach the `.dll` itself, **not a zip**, and always under the same file name.

The mod manager finds the release through `updates` in your `mod.json`. GitHub gives every file a fingerprint, and the manager only installs a file that matches it.

## Get on the list

The [mod list](https://github.com/Master3307/BHL-Mod-List) has every mod for the game, and the mod manager shows it to all players. Once your release is out, [ask for a place on it](https://github.com/Master3307/BHL-Mod-List/issues/new/choose).

## What the manager refuses

Before it installs a mod, the manager looks at what the file could do. Mods that can start programs, call Windows directly, change the registry or load hidden code are refused. So don’t use `Process`, `DllImport`, `Microsoft.Win32` or `Assembly.Load`, and don’t obfuscate your code. Using the internet or files is allowed, but the player sees it.

This finds the usual tricks and not everything. Publish your source code, so that others can check it.

## Mod managers

| | |
| :--- | :--- |
| **BHL Mod Manager** | Works through GitHub releases. Nothing else to do. |
| **Thunderstore, r2modman, Gale** | The game has no page there yet. Your mod only needs a zip with `manifest.json`, `README.md`, a 256 × 256 `icon.png` and the `.dll`. See [their guide](https://wiki.thunderstore.io/mods/creating-a-package). |
| **Vortex, Nexus Mods** | Vortex needs an extension for each game, and we know of none for this one. A plain zip with `BepInEx/plugins/YourMod.dll` in it can be installed by hand. |

## What you must not share

- Files or code from the game. Load them while the game runs, as the library does.
- Pictures or models from other games
- Other people’s mods without asking

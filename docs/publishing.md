# Publish your mod

## Describe your mod

Put `mod.json` and `icon.png` next to your `.csproj`. The templates already build both into the `.dll`, so there is one file to share. Every line is optional.

```json
{
  "name": "Lucky Coin",
  "description": "A trinket that every shop sells.",
  "author": "Your name",
  "homepage": "https://github.com/you/lucky-coin",
  "license": "MIT",
  "updates": "https://github.com/you/lucky-coin",
  "needs": [
    { "guid": "de.mrkoby07.bhl.library", "name": "Library", "link": "https://github.com/Master3307/BHL-Library" }
  ],
  "worksWith": [
    { "guid": "de.mrkoby07.bhl.itemspawner", "name": "Item Spawner", "link": "https://github.com/Master3307/BHL-Item-Spawner", "about": "The coin is in its grid." }
  ]
}
```

<img src="./pictures/manager.webp" alt="A mod with its icon and details in the mod manager" width="1280" height="720">

- **Icon:** square, 256 × 256 pixels, PNG. Without one, the manager shows the first letter.
- **`needs`:** what your mod doesn’t start without. Write `[BepInDependency("guid")]` in your code too, that is what counts. The manager installs these mods along with yours.
- **`worksWith`:** what goes well with it. In your code, use `BepInDependency.DependencyFlags.SoftDependency`, and look with `Chainloader.PluginInfos.ContainsKey("guid")` whether it is there.

<img src="./pictures/needs.webp" alt="The mods that a mod needs and goes well with" width="1280" height="720">

## Release on GitHub

1. Raise the version in `[BepInPlugin]`.
2. Make a release with the same number as its tag, such as `v1.1.0`.
3. Attach the `.dll` itself, **not a zip**, and always under the same file name.

The mod manager finds the release through `updates`. GitHub gives every file a fingerprint, and the manager only installs a file that matches it.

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

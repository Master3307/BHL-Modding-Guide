# Publish your mod

## Describe your mod

The mod manager shows players a page about each mod: its name, its picture, who made it and what it does. You write that page in a small text file, `mod.json`.

<img src="./pictures/manager.webp" alt="A mod with its icon and details in the mod manager" width="1280" height="720">

<div class="for-beginners for-middle">

Each template already has a `mod.json`, next to the `.csproj`. Open it in Visual Studio Code and put in your own words. When you build your mod, the file goes into the `.dll` by itself, so you still share only one file.

</div>

<div class="for-advanced">

It lies next to the `.csproj` and is built into the `.dll` as a resource called `mod.json`, like `icon.png`.

</div>


```json
{
  "name": "Lucky Coin",
  "description": "A trinket that every shop sells.",
  "author": "Your name",
  "homepage": "https://github.com/you/lucky-coin",
  "license": "MIT",
  "game": "1.5.3",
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
| `game` | The newest version of the game you tested your mod with | Players with another version see a [yellow warning](./game-updates.md#if-you-make-mods). |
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

In the basic template it is one line further down, at `Guid = "com.example.basic"`.

- Write `com.`, then your name, a dot and the name of your mod. If you have a website, people usually start with its address backwards.
- Use only small letters, numbers and dots.
- No other mod may have the same one. With your name in it, that is easy.
- Never change it after your first release. Otherwise players have your mod twice, and their settings are gone.

### The icon

Put a picture called `icon.png` next to `mod.json`. It should be square, 256 × 256 pixels. Without one, players see the first letter of the name.

Should it look like the icons of the other mods? Take the [empty wooden background](https://github.com/Master3307/BHL-Modding-Guide/raw/master/templates/icon-background.png) and draw your picture on it. Simple shapes with a dark outline fit best, because the icon is small in the game. Leave some room to the frame.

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
| `version` | The oldest version that works, such as `1.1.0`. You can leave this line out. In your code, it is a second text: `[BepInDependency("…", "1.1.0")]`. |

**Where do I find the GUID of another mod?** Open the Mod Manager with <kbd>F1</kbd> and click the mod. The GUID is the small gray text under its name, version and license, also in “Get mods” (Mod Manager 1.2.0 or newer). Without the manager, look for `[BepInPlugin(` in its code. The first text after it is the GUID.

::: details The GUIDs of all mods on the list
| Mod | GUID |
| :--- | :--- |
| Armor Colors | `de.mrkoby07.bhl.armorcolors` |
| Bug Fixes | `de.mrkoby07.bhl.bugfixes` |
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
| Save Sharing | `de.mrkoby07.bhl.savesharing` |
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
  "game": "1.5.3",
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

<div class="for-middle">

## Put your code on GitHub {#github}

Players download your mod from GitHub, and the mod manager looks there for new versions.

1. [Make a public repository](https://github.com/new), one for each mod.
2. Put your code into it, with git or with **Add file → Upload files**: the `.cs` files, the `.csproj`, `mod.json` and the pictures. `mod.json` and `icon.png` belong on the first page, not into a folder.
3. Leave out `bin`, `obj` and `lib`.
4. Write the address of the repository into `mod.json`, at `homepage` and `updates`.

</div>

<div class="for-beginners">

## Put your code on GitHub

GitHub is a website where people share code. It is free. Players download your mod there, and the mod manager looks there for new versions.

You do this once for each mod:

1. [Make an account](https://github.com/signup), if you have none.
2. [Make a new repository](https://github.com/new). That is the project of your mod. Give it a name such as `lucky-coin`, choose **Public**, turn on **Add README** and click **Create repository**.
3. On the page of your project, click **Add file → Upload files**. Drag these files from the folder of your mod into it, then click **Commit changes**:
   - all `.cs` files and the `.csproj`
   - `mod.json`, `icon.png` and other pictures of your mod
4. Leave out the folders `bin`, `obj` and `lib`. The computer makes the first two by itself, and `lib` has the mods of others.
5. Copy the address of the page, such as `https://github.com/you/lucky-coin`. Write it into your `mod.json` at `homepage` and `updates`, and upload that file again.

</div>

## Release your mod

<div class="for-advanced">

1. Raise the version in `[BepInPlugin]` and build with `-c Release`.
2. Make a GitHub release with the tag `v1.1.0`. Draft and pre-releases don’t count: the manager asks for `releases/latest`.
3. Attach the bare `.dll`, one per release, always with the same file name.

```sh
gh release create v1.1.0 bin/Release/net35/LuckyCoin.dll --title "Lucky Coin 1.1.0" --notes "What is new"
```

The manager takes the version from the tag and compares it with the installed one. GitHub gives a SHA-256 for each file, and only a file that matches it is installed. If there are several `.dll` files, it takes the one with the name of the installed file. The GUID has to stay the same.

</div>

<div class="for-middle">

1. Raise the last text in `[BepInPlugin]`, such as `"1.1.0"`. Without a higher number, nobody gets the update.
2. Build with `dotnet build -c Release`, and try out exactly this `.dll` in the game.
3. On GitHub, open **Releases** and make a new one. Its tag is `v` and the same version, such as `v1.1.0`.
4. Attach the `.dll` itself, not a zip. Only one, and always with the same name.
5. Publish it. The mod manager doesn’t see drafts and pre-releases.

Try it with your second release: put the old version into the game and press <kbd>F1</kbd>. **Update** can then be clicked. If not, look at `updates` in the `mod.json` of the **old** version, and at the number in the tag.

</div>

<div class="for-beginners">

A release is a finished version that players can download. You do this for the first version and for each one after it.

### 1. Set the version

It is the last text in `[BepInPlugin]` in your code. The first release is usually `1.0.0`. Each later one needs a higher number, or nobody gets the update:

```csharp
// before
[BepInPlugin("com.yourname.luckycoin", "Lucky Coin", "1.0.0")]
// after
[BepInPlugin("com.yourname.luckycoin", "Lucky Coin", "1.1.0")]
```

| What changed | Which number goes up | Example |
| :--- | :--- | :--- |
| You fixed a mistake | the last | `1.0.0 → 1.0.1` |
| There is something new | the middle | `1.0.1 → 1.1.0` |
| Old saves or settings don’t work any more | the first | `1.1.0 → 2.0.0` |

### 2. Build it

Open a terminal in the folder of your mod:

```sh
dotnet build -c Release
```

Your mod is now in `bin/Release/net35`. It is the `.dll` with the name of your `.csproj`, such as `LuckyCoin.dll`. [Test exactly this file](./testing) in the game.

Then upload the changed code to GitHub, as before.

### 3. Make the release

1. Open the page of your project on GitHub. Click **Releases** on the right, then **Create a new release** or **Draft a new release**.
2. Click **Select tag** and write `v` and your version, such as `v1.1.0`. Then click **Create new tag**. It has to be the same number as in your code.
3. Write a title, such as `Lucky Coin 1.1.0`, and below it what is new.
4. Drag your `.dll` into the box **Attach binaries**. Wait until it is uploaded.
5. Leave **Set as a pre-release** off. The manager doesn’t see those.
6. Click **Publish release**.

::: warning Attach the `.dll` itself, not a zip
The manager can’t open a zip. Attach only one `.dll`, and keep its name the same in each version: `LuckyCoin.dll`, not `LuckyCoin-1.1.0.dll`.
:::

### 4. Check that it works

For this you need two releases, so do it with your second one.

1. Put the **old** version of your mod into the game and start it.
2. Open the mod manager with <kbd>F1</kbd> and click your mod. The button **Update** can be clicked.
3. Click it, quit, and start the game again. The manager now shows the new version.

If there is no update, look at this:

| What to look at | How it has to be |
| :--- | :--- |
| `updates` in the `mod.json` of the **old** version | The address of your project on GitHub |
| Your project | Public |
| The tag of the release | A higher number than the old version, such as `v1.1.0` |
| The release | Published, not a draft or a pre-release, with one `.dll` attached |

</div>

## Write what is new

Players read the text of your releases in the game: the mod manager has a button **Changelog** with all your versions, also the old ones. So write each text for players. Say what they notice, not what you changed in the code.

```md
## New
- The coin glows in the dark

## Fixed
- The coin no longer falls through the floor
```

You can use Markdown, the signs that GitHub uses for formatting. The game has only one font without bold, so not everything looks the same there:

| You write | Players see in the game |
| --- | --- |
| Headings, lists, numbers, checkboxes, quotes, code | The same, each with its own look |
| Bold, italic, links | The plain text |
| Tables | One line for each row |
| Crossed out text | “crossed out:” in front of it |
| Pictures and emojis | Nothing |
| Accents, such as é | The letter without the accent |
| Other alphabets, such as Cyrillic | Question marks |

## Get on the list

The [mod list](https://github.com/Master3307/BHL-Mod-List) has every mod for the game. Mods on it are in the tab **Get mods** of the mod manager, where players install them with one click.

1. Make sure that `mod.json` and `icon.png` are on the first page of your project, not in a folder.
2. Open [this form](https://github.com/Master3307/BHL-Mod-List/issues/new/choose) and choose **Add a mod**.
3. Put in the address of your project. Add a wide screenshot if you have one, because the manager shows it.
4. We look at the mod and its code. Then it goes onto the list, or we write you what is missing.

New versions are looked at too. So for mods on the list, players get an update a little later than you release it.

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

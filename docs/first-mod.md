# Your first mod

<div class="for-advanced">

```sh
git clone https://github.com/Master3307/BHL-Modding-Guide
cp -r BHL-Modding-Guide/templates/1-Basic FastWalking
cd FastWalking
dotnet build -c Release
```

Copy `bin/Release/net35/<project>.dll` into `BepInEx/plugins`. Only this one: BepInEx and Unity are already in the game.

## Make it yours {#yours}

- The GUID in `[BepInPlugin]`. It is the name of the config file and part of the ids in saves, so choose it once and [keep it](./publishing.md#guid).
- The name of the `.csproj`, which is also the name of the `.dll`. Updates replace the file by this name.
- `mod.json` and `icon.png`. They are built in as resources, and the [mod manager](./publishing.md#describe-your-mod) reads them.

## Copy after each build {#copy}

Add this to the `.csproj`, and build with `dotnet build -c Release -p:GamePath="<game folder>"`:

```xml
<Target Name="Install" AfterTargets="Build" Condition="'$(GamePath)' != ''">
  <Copy SourceFiles="$(TargetPath)" DestinationFolder="$(GamePath)/BepInEx/plugins" />
</Target>
```

There is no hot reload. The game has to be closed while you copy, and started again.

## Good to know {#know}

- A default in `Config.Bind` only counts until the config file exists. Delete the file to try out a new one.
- All templates but Basic reference the [library](./library.md) at `lib/BHLLibrary.dll`. Take it from `BepInEx/plugins` or from its [releases](https://github.com/Master3307/BHL-Library/releases/latest).
- What the runtime lacks is in [Understand code](./code-basics.md).

</div>

<div class="for-middle">

You take a finished small mod, build it, and change it. It makes the hero walk faster. You need [the programs](./get-ready.md) for it.

## Build the template {#build-template}

1. Download [the guide from GitHub](https://github.com/Master3307/BHL-Modding-Guide) with **Code → Download ZIP**, or clone it.
2. Copy the folder `templates/1-Basic` to a place of your own and rename it, for example to `FastWalking`.
3. Open a terminal in it and build:

   ```sh
   dotnet build -c Release
   ```

4. Quit the game. Copy `bin/Release/net35/BasicTemplate.dll` into `BepInEx/plugins` in the game folder. Only this file, not what lies beside it.
5. Start the game and go into a level. The hero is faster, and the mod is in the list behind <kbd>F1</kbd>.

If the build fails, look at [When building fails](./testing.md#when-building-fails).

## Change it {#change-template}

The code is in `BasicPlugin.cs`. This line makes the setting:

```csharp
speed = Config.Bind("Walking", "Speed", 1.3f, new ConfigDescription("How fast you walk. 1 is normal.", new AcceptableValueRange<float>(1, 3)));
```

In order: heading, name, value at the start, description, and the least and most. Change the `3` to `5`, build, copy the file again and start the game. The slider now goes up to 5.

The game only loads mods when it starts, so it is always the same round: **change, build, quit, copy, start.** You can let the build do the copying. Put this into the `.csproj`, before the last line:

```xml
<Target Name="Install" AfterTargets="Build" Condition="'$(GamePath)' != ''">
  <Copy SourceFiles="$(TargetPath)" DestinationFolder="$(GamePath)/BepInEx/plugins" />
</Target>
```

Then build with `dotnet build -c Release -p:GamePath="<game folder>"`.

::: tip A new start value does nothing?
`1.3f` only counts until the settings file exists. Delete the file of your mod in `BepInEx/config`, and it counts again.
:::

</div>

<div class="for-beginners">

At the end of this page, your hero walks faster, and you have made a mod. You don’t have to write code for it, only change a number.

Did you [get your computer ready](./get-ready.md)? Then it takes about ten minutes. A word you don’t know is in [Words explained](./words.md).

## 1. Get the template

A template is a small finished mod that you turn into your own.

1. Open [the guide on GitHub](https://github.com/Master3307/BHL-Modding-Guide).
2. Click the green button **Code**, then **Download ZIP**.
3. Unpack the file: right-click it and choose **Extract All** or **Extract**.
4. In it, open the folder `templates`. Copy the folder `1-Basic` to a place of your own, such as your documents.
5. Rename your copy, for example to `FastWalking`.

## 2. Open it

1. In Visual Studio Code, click **File → Open Folder** and choose your folder `FastWalking`.
2. It asks whether you trust the authors of the files. Click **Yes**.
3. On the left you see the files. Click `BasicPlugin.cs`. This is the code of the mod.

If it wants to install something for C#, you can say yes. It then marks mistakes while you write.

## 3. Build it

To build means to turn the code into a file that the game can use.

1. Click **Terminal → New Terminal**. It opens in the right folder by itself.
2. Write this and press <kbd>Enter</kbd>:

   ```sh
   dotnet build -c Release
   ```

The first time takes a minute, because it downloads what it needs. At the end it says that the build succeeded. If not, look at [When building fails](./testing.md#when-building-fails).

## 4. Put it into the game

1. Quit the game, if it is running.
2. In your folder, open `bin`, then `Release`, then `net35`. There is `BasicTemplate.dll`. That is your mod.
3. Copy only this file into `BepInEx/plugins` in [the game folder](./get-ready.md#_6-find-the-game-folder). If there are others beside it, leave them.
4. Start the game, load a character and go into a level.

Your hero walks faster. Press <kbd>F1</kbd>, and “Basic Template” is in the list of your mods.

## 5. Change something

In `BasicPlugin.cs`, find this line:

```csharp
speed = Config.Bind("Walking", "Speed", 1.3f, new ConfigDescription("How fast you walk. 1 is normal.", new AcceptableValueRange<float>(1, 3)));
```

It makes a setting. `1.3f` is the speed at the start, and `(1, 3)` are the least and the most a player can choose. (The `f` stands behind every number with a point. [Here is why](./code-basics.md#values).)

1. Change the `3` near the end to `5`.
2. Save with <kbd>Ctrl</kbd> + <kbd>S</kbd>.
3. Do steps 3 and 4 again: build, quit the game, copy the file, start the game.
4. Press <kbd>F1</kbd>, click your mod, then **Settings**. You can now go up to 5.

This is how all modding works: **change, save, build, copy, start.**

::: tip You changed 1.3 and nothing happened?
The game remembers a setting once it has been there. The number in the code only counts for players who have never started the mod. Change it in the mod manager, or delete the file of your mod in `BepInEx/config`.
:::

</div>

<div class="for-beginners for-middle">

## Make it yours

Now give the mod its own name. Do this before you share it.

| Where | What to change | Example |
| :--- | :--- | :--- |
| `BasicPlugin.cs`, behind `Guid =` | The name by which the game and other mods know yours. You [make it up](./publishing.md#guid). | `com.yourname.fastwalking` |
| `BasicPlugin.cs`, in `[BepInPlugin(…)]` | The name for people | `Fast Walking` |
| The name of the file `BasicTemplate.csproj` | Your mod’s file gets this name. Keep the ending. | `FastWalking.csproj` |
| `mod.json` | [What players read](./publishing.md#describe-your-mod) in the mod manager | |
| `icon.png` | Your own picture, square | |

Then build it again. The file is now called `FastWalking.dll`. **Delete `BasicTemplate.dll` from `BepInEx/plugins`**, or you have both, and the hero walks faster twice.

## What next?

- [Understand the code](./code-basics.md) you have just changed.
- [Change what the game does](./change-the-game.md), such as double experience.
- Copy one of the [examples](./examples.md) into your mod.
- Start from another [template](./templates.md): an item, a window or a place.

## Templates that need the library {#library}

All templates but the first use the [library](./library.md). To build them, your computer needs its file too:

1. Make a folder called `lib` in the folder of your mod, beside the `.csproj`.
2. Copy `BHLLibrary.dll` from `BepInEx/plugins` in the game folder into it.

</div>

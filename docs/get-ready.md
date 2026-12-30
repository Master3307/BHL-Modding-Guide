# Get your computer ready

<div class="for-advanced">

- **.NET SDK**, any current version. The mods target `net35`. The reference assemblies, Unity’s modules and BepInEx come from NuGet, and `NuGet.config` in each template has the feeds.
- **BepInEx 5, `win_x86`.** The game is a 32-bit Windows build with Unity 2018.2.21 and Mono. Under Proton you need the same build and `WINEDLLOVERRIDES="winhttp=n,b" %command%`. The [installer](./install.md) does both and also brings the library and the mod manager.
- **[ILSpy](https://github.com/icsharpcode/ILSpy/releases/latest)** or another decompiler, for `BHLegacy_Data/Managed/Assembly-UnityScript.dll`. All of the game’s logic is in there.

You reference no file of the game. Templates find its types by name, so your repository can be public.

| Path in the game folder | |
| :--- | :--- |
| `BepInEx/plugins` | Your `.dll` |
| `BepInEx/config/<GUID>.cfg` | Its settings |
| `BepInEx/LogOutput.log` | The log, new with each start |

</div>

<div class="for-middle">

You need three things. None of them costs anything, and you set them up only once.

1. **The game with mods.** Use the [installer](./install.md). It brings BepInEx, which loads the mods, and also the library and the mod manager.
2. **The [.NET SDK](https://dotnet.microsoft.com/download).** It turns your code into a mod. Take the SDK and not the “Runtime”. On Linux it is mostly in the package manager, see [this list](https://learn.microsoft.com/dotnet/core/install/linux). Check it with `dotnet --version` in a new terminal.
3. **An editor.** [Visual Studio Code](https://code.visualstudio.com) is enough. Its C# extension marks mistakes while you write.

Later you also want [ILSpy](https://github.com/icsharpcode/ILSpy/releases/latest), which shows [how the game works inside](./change-the-game.md).

**The game folder:** in Steam, right-click the game and choose **Manage → Browse local files**.

| In it | |
| :--- | :--- |
| `BepInEx/plugins` | The mods, one `.dll` each. Yours goes here too. |
| `BepInEx/config` | A settings file for each mod |
| `BepInEx/LogOutput.log` | What the mods did and what went wrong. New with each start. |

On Windows, turn on **File name extensions** in the menu **View** of a folder, or you can’t tell `mod.dll` from `mod.json`.

Now go on with [your first mod](./first-mod.md).

</div>

<div class="for-beginners">

You need a few free programs to make a mod. This page sets them up one after the other. You only do this once, and you don’t have to know anything yet.

| What | What it is for |
| :--- | :--- |
| The game with mods | To try out your mod |
| .NET SDK | Turns your code into a mod |
| Visual Studio Code | Here you write your code. It is like a text editor, with helpful colours. |

## 1. Put mods into your game

Follow [Install mods](./install.md), the easy way. Your game then has everything that mods need to run, also yours. Start it once and look for the puzzle piece.

## 2. Show the endings of files

Every file has an ending that says what it is, such as `.dll` or `.png`. Windows hides them, but you need to see them.

- **Windows 11:** open any folder, then click **View → Show → File name extensions**.
- **Windows 10:** open any folder, click **View** and tick **File name extensions**.
- **Linux and Steam Deck:** you already see them.

## 3. Install the .NET SDK

- **Windows:** open [the download page](https://dotnet.microsoft.com/download) and click the button for the **.NET SDK**. Open the file you get and click **Install**. Don’t take the one called “Runtime”: it can’t make mods.
- **Linux:** find your system in [this list](https://learn.microsoft.com/dotnet/core/install/linux) and do what it says.
- **Steam Deck:** it is possible, but hard to set up. Making mods is much easier on a normal computer.

## 4. Install Visual Studio Code

Download it from [its website](https://code.visualstudio.com) and install it. If it asks something, the answer it suggests is fine.

It is not the same as “Visual Studio” without “Code”. That one is far bigger, and you don’t need it.

## 5. Check that it works

A **terminal** is a window where you write commands instead of clicking. You only need a few of them, and you can copy them all from here.

1. Start Visual Studio Code.
2. In the menu at the top, click **Terminal → New Terminal**. A part with text opens at the bottom.
3. Write this into it and press <kbd>Enter</kbd>:

   ```sh
   dotnet --version
   ```

You see a number, such as `10.0.100`. Then everything is ready.

::: details It says that “dotnet” isn’t recognised or wasn’t found
Close Visual Studio Code and start it again, because it only looks for new programs when it starts. If that doesn’t help, restart the computer. If it still says so, do step 3 again.
:::

## 6. Find the game folder

You will need this folder often. In Steam, right-click the game and choose **Manage → Browse local files**. These places in it are important:

| Where | What is there |
| :--- | :--- |
| `BepInEx/plugins` | The mods. Yours goes here too. |
| `BepInEx/config` | The settings of each mod |
| `BepInEx/LogOutput.log` | A text that says what the mods did and what went wrong |

**Tip:** keep the folder `plugins` open in a window while you work on your mod.

Now go on with [your first mod](./first-mod.md).

</div>

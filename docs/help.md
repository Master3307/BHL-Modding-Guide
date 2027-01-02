# When something is wrong

Try this first: quit the game, start it again, and open the mod manager with <kbd>F1</kbd>. If a mod has a problem, it is red there and says why.

## There is no puzzle piece

The loader didn’t start.

- **After an update of the game or of Steam:** run the [installer](./install.md) once more. Your settings stay.
- **On Linux and Steam Deck:** choose the installer for Linux, not the one for Windows.
- **Installed by hand:** `winhttp.dll` has to be beside `BHLegacy.exe`, and BepInEx has to be the 32-bit version (`win_x86`).

Is there a file `BepInEx/LogOutput.log` in the game folder? If not, the loader isn’t running. You get to the game folder in Steam: right-click the game and choose **Manage → Browse local files**.

## A mod is missing or does nothing

- Mods are only loaded when the game starts. Start it again after you install one.
- Look in **My mods** whether it is turned off.
- “Lacks something it needs”: click **Get what’s missing**.
- Some mods only work in a certain place. The Enemy Spawner needs a level.

## Mods are yellow or red after a game update

See [After a game update](./game-updates.md).

## “Something went wrong”

The mod manager shows this window when the game can’t go on by itself:

<img src="./pictures/crash.webp" alt="The window after the game got stuck while loading, with the buttons Copy report and Start without mods" width="1280" height="720">

- **The game got stuck while loading.** You are back with your characters. What happened since the last save is lost.
- **An error stopped part of the game.** Does everything still work? Then close the window and play on. If not, click **Back to the characters**.
- **The game closed unexpectedly last time.** This comes at the next start. If you closed the game by force or your computer shut down, all is well.

**Copy report** copies what happened, so you can send it to somebody who helps you. Your computer’s user name is left out, and nothing is sent by itself.

**Start without mods** starts the game once without any mods. It helps when a character always gets stuck: change the armor there, save, and start normally again. When the game saves without mods, hair colors and items from mods are gone from that character. You can also [get an older copy back](./saves.md).

If the game freezes completely, the window can’t appear. Close the game, and the next start offers the report.

## The game crashes or behaves strangely

Find out which mod it is:

1. Turn off half of your mods and start the game again.
2. Is the problem gone? Then it is one of those you turned off. If not, it is one of the others.
3. Go on with that half until only one mod is left.

## “GitHub wants a break”

GitHub only answers a certain number of questions per hour. Wait an hour and try again.

## A key opens two windows

Two mods use the same key. Open the mod manager and the tab **Keys**. They are marked in red. Change one of them.

## Tell the people who made the mod

Click **Website** in the mod manager, then **Issues** on that page. Write down:

- what you did, and what happened
- what you expected instead
- whether you are on Windows, Linux or a Steam Deck
- the report, if the window “Something went wrong” appeared: click **Copy report**
- the log: in the mod manager, open the tab **Log** and click **Copy all**. If the game doesn’t start, take the text from `BepInEx/LogOutput.log`.

You don’t know which mod it is? Then ask on [Discord](https://discord.gg/px86PYjcyB).

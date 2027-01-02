# Use the mod manager

Click the puzzle piece on the map or with your characters, or press <kbd>F1</kbd>.

<img src="./pictures/manager.webp" alt="A mod with its details and the buttons Settings, Open, Website, Turn off, Update and Remove" width="1280" height="720">

## Get new mods

<div class="for-beginners">

1. Open the tab **Get mods**.
2. Click a mod to see what it does.
3. Click **Install**. If it needs other mods, you get them too.
4. Start the game again. Mods are only loaded when the game starts.

</div>

<div class="for-middle">

In the tab **Get mods**, click a mod and then **Install**. Other mods it needs come along. They all load at the next start of the game.

</div>

<div class="for-advanced">

**Get mods** shows the [mod list](https://github.com/Master3307/BHL-Mod-List). **Install** puts the `.dll` into `BepInEx/plugins`, together with what the mod needs. You can also copy files there yourself while the game is closed.

</div>

<img src="./pictures/browser.webp" alt="The list of all mods in the game, with a picture and an Install button" width="1280" height="720">

The game reads the list when you open the mod manager for the first time. To see mods that came out since then, click **Look for new mods**. A very new one can take a few minutes to show up.

Is a mod not on the list? Copy the link of its GitHub page, then click **Add from copied link**.

## Change settings

<div class="for-beginners">

1. In **My mods**, click a mod, then **Settings**.
2. Point at a setting to read what it does.
3. Click a switch, or drag a slider. Most changes count at once, without a restart.

</div>

<div class="for-middle">

Choose a mod and click **Settings**. Point at a setting to read what it does. Most changes count at once, without a restart.

</div>

<div class="for-advanced">

Choose a mod and click **Settings**. The values are also in `BepInEx/config/<GUID>.cfg`. Edit that file only while the game is closed. Most changes in the game count at once.

</div>

<img src="./pictures/settings.webp" alt="The settings of a mod with switches and sliders" width="1280" height="720">

## Choose keys

The tab **Keys** has the keys of all mods in one list. Click one, then press the new key. <kbd>Backspace</kbd> takes the key away, and <kbd>Escape</kbd> leaves it as it was.

If two mods use the same key, or the game needs it, it says so in red.

<img src="./pictures/keys.webp" alt="The keys of all mods in one list" width="1280" height="720">

## Open menus without keys

The tab **Menus** has a button for each mod with a menu. <kbd>F2</kbd> opens it too, so that is the only key you have to remember.

<img src="./pictures/menus.webp" alt="A button for each mod with a menu" width="1280" height="720">

With the [Pause Menu](https://github.com/Master3307/BHL-Pause-Menu) mod, you also get to the menus and settings from the pause menu in the middle of a level.

<img src="./pictures/pause.webp" alt="The pause menu with Resume, Options, Mod Menus, Mod Settings and Quit" width="1280" height="720">

## Update

<div class="for-beginners">

When you open the manager, it looks for new versions. If there is one, the mod says **Update available**. Click **Update** there, or **Update all** at the bottom. Nothing is installed until you do.

To check again later, click **Look for updates** at the bottom. A very new version can take a few minutes to show up.

New versions count from the next start of the game. Click **Restart** at the bottom, and the game closes and opens again by itself. You find the button there as soon as something is waiting for a restart, also after you turned a mod off. If you turn it on again, the button goes away, because nothing has changed.

</div>

<div class="for-middle">

The manager looks for new versions when you open it, and again when you click **Look for updates**. Nothing is installed until you click **Update** or **Update all**.

New versions count from the next start. **Restart** at the bottom closes the game and opens it again.

</div>

<div class="for-advanced">

The manager looks for new versions when you first open it, and again when you click **Look for updates**. For mods on the [list](https://github.com/Master3307/BHL-Mod-List), the list decides which version is the newest. For all others, it asks for the latest release on GitHub. Nothing is installed until you click **Update** or **Update all**.

New versions count from the next start. **Restart** at the bottom closes the game and opens it again.

</div>

::: warning Restart on the map
On the map, your game is saved first. Inside a place, such as a town or a cave, the game can’t save. The manager asks you again there, because what you did in that place would be lost.
:::

The button needs Mod Manager 1.4.0 or newer. The manager can start a program for this, so its own page says that in red. It only ever starts the game.

::: tip “Library was not updated: The file could not be written”
Your disk is fine. Mod managers before 1.3.1 couldn’t update the Library right after other mods had changed. Update the Mod Manager first and start the game again. Then update the Library.
:::

## See what is new

Click **Changelog** on the page of a mod. It shows what was new in each version, with the newest at the top, and marks the one you have. In **Get mods**, you can read it before you install a mod.

<img src="./pictures/changelog.webp" alt="What was new in each version of a mod, with the installed one marked" width="1280" height="720">

This needs Mod Manager 1.3.0 or newer, and a connection to the internet.

## Turn off or remove

- **Turn off** keeps the mod and its settings for later.
- **Remove** deletes the mod and its settings. You find it in **My mods** and in **Get mods**.

Both count from the next start of the game.

## Read the log

The tab **Log** shows what your mods did. Problems are red or yellow. Click a line to read all of it.

<div class="for-advanced">

The same text is in `BepInEx/LogOutput.log`, which starts anew each time the game does.

</div>

- **Only problems** hides the rest.
- **Copy all** copies the log, so you can send it to somebody who helps you.
- **Console window** opens a second window, which shows the same live while you play.

<img src="./pictures/log.webp" alt="The log with a line for each thing the mods did" width="1280" height="720">

## What the colours mean

| You see | It means |
| :--- | :--- |
| Green | All is well |
| Yellow | Something is waiting, such as an update or a restart, or the mod wasn’t tested with [your version of the game](./game-updates.md) |
| Red | The mod lacks something, didn’t start, had an error at the start, or gets in the way of another mod. Click it to read why. |

## Is it safe?

<div class="for-beginners for-middle">

The manager only downloads from GitHub, and checks that each file is exactly the one that was published. Before it installs a mod, it looks at what the mod could do. Mods that could start other programs, or hide what they do, are refused.

</div>

<div class="for-advanced">

The manager only downloads from GitHub and compares the SHA-256 of each file. Before it installs a mod, it reads the code in the `.dll`. Mods that start programs, call Windows directly, change the registry or load hidden code are [refused](./publishing.md#what-the-manager-refuses).

</div>

> [!WARNING]
> This finds the usual tricks, but not everything. Only add mods from people you trust.

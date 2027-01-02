# Keep your saves safe

The mods from this family are made so that your saves also work without them. Still, make a copy before you try something new. It takes a minute.

## Make a copy

Quit the game first.

<div class="for-beginners">

**Windows**

1. Press <kbd>Windows</kbd> + <kbd>R</kbd>. A small window opens.
2. Type `regedit` and press <kbd>Enter</kbd>. Windows asks whether you allow it: click **Yes**.
3. Copy this line into the field at the top of the window and press <kbd>Enter</kbd>:

   ```
   HKEY_CURRENT_USER\Software\Mika Mobile, Inc.\BHLegacy
   ```

4. On the left, `BHLegacy` is now marked. Right-click it, choose **Export**, and save the file somewhere you find it again. Don’t change anything else in this window.

**Linux and Steam Deck**

On a Steam Deck, switch to desktop mode first.

1. Open your file manager and press <kbd>Ctrl</kbd> + <kbd>H</kbd>, so that you see hidden folders.
2. Open this folder. `~` is your own folder:

   ```
   ~/.local/share/Steam/steamapps/compatdata/1122490/pfx
   ```

3. Copy the file `user.reg` to a safe place.

If the game is on another disk or SD card, look for `steamapps` there.

</div>

<div class="for-middle">

- **Windows:** start `regedit`, go to `HKEY_CURRENT_USER\Software\Mika Mobile, Inc.\BHLegacy`, right-click `BHLegacy` and choose **Export**.
- **Linux and Steam Deck:** copy `~/.local/share/Steam/steamapps/compatdata/1122490/pfx/user.reg`. If the game is on another disk or SD card, look for `steamapps` there.

</div>

<div class="for-advanced">

The saves are Unity’s `PlayerPrefs`. On Windows:

```sh
reg export "HKCU\Software\Mika Mobile, Inc.\BHLegacy" bhl-saves.reg
```

On Linux, they are in the registry of the Proton prefix:

```sh
cp ~/.local/share/Steam/steamapps/compatdata/1122490/pfx/user.reg bhl-user.reg
```

Proton writes this file a moment after the game has closed, so wait a few seconds.

</div>

## Get it back

Quit the game first.

- **Windows:** double-click the file you exported, and say yes.
- **Linux and Steam Deck:** put your copy back in the same place.

This brings back all characters as they were. What you played since then is lost.

<div class="for-advanced">

On Windows, importing only overwrites what is in the file. Characters you made later stay.

</div>

## Save a character as a file

With [Save Sharing](https://github.com/Master3307/BHL-Save-Sharing), you do it inside the game: click the gear beside your character, then the paper with the green arrow.

<img src="./pictures/share.webp" alt="A character with the buttons Copy as text and Save as file" width="1280" height="720">

- **Save as file** puts the character into the folder `BepInEx/characters`. **Open folder** shows it.
- **Copy as text** copies it, so you can paste it into a chat.

To get one back, or to add one from a friend, click the button with the arrow between **New** and **Quit**. Then click **Paste** for a text, or put the file into the folder. It becomes a new character and never replaces one of yours. Somebody else’s character is checked first, so a broken one can’t get into your game.

::: warning The game keeps 20 characters
With the mod [Bug Fixes](https://github.com/Master3307/BHL-Bug-Fixes), **New** and **Copy** say “All 20 places are taken” when there is no place left. Without it, the game drops the new character without a word. Delete a character that you don’t need before you make the next. Save Sharing shows how many you have.
:::

## Change crit, speed and other stats

The game doesn’t save these. It works them out from your attributes, skills and equipment. The [Save Editor](https://github.com/Master3307/BHL-Save-Editor) (1.2.0 or newer) can put something on top:

1. Press <kbd>F4</kbd> on the map or in a level.
2. In **Hero**, scroll down past the attributes.
3. Click the arrows, or click a number and type another one.
4. Click **Save changes**.

Skills that strike with your weapon, such as Divine Hammer, use **Crit** and **Crit Effect**. The stats for spells don’t change them.

It stays with this character. It stops counting if you remove the Save Editor, and counts again when you install it again.

## Learn a skill early

In **Skills** of the Save Editor, you can learn any skill and passive, in any order. The trainers cope with it: they skip what you know and teach the next one you don’t.

Without mods, **New Game+** is the quick way to collect them all: you start again at level 1 and keep your skills.

A skill only does something while it is in one of your places. That matters most for the passives that allow weapons:

| Passive | Allows |
| --- | --- |
| Archery | Bows in the second slot |
| Shield Training | Shields in the second slot |
| Dual Wield | A second one-handed weapon |
| Colossal Weapons | Two-handed weapons |
| Staff Master | Staffs |

From version 1.2.1, the editor puts a new skill into the first free place by itself. If no place is free, open your inventory, then **Skills** or **Passive**, and choose it there.

### Learned the wrong skill?

You can leave it. Trainers take gold for a skill, not points: your points go into attributes, and a trainer only looks at whether those are high enough. Just learn the skill you wanted in the editor.

If you remove a skill, you don’t get the gold back, and its trainer offers it to you again. You can change **Gold**, the attributes and **Attribute points** yourself in **Hero**.

## Copies from the Save Editor

The [Save Editor](https://github.com/Master3307/BHL-Save-Editor) makes a copy of a character each time before it changes something. To go back, click the gear beside your character, then the pencil, and open **Copies**.

Characters you deleted still have their copies there. Click **Delete** and then **Really?** to remove a copy for good.

## What happens to my save when I remove a mod?

- Things from the mod, such as an outfit or a hair colour, leave the game.
- The rest of your character stays as it is.
- Turn the mod on again soon, and its things are usually back. If you take out **all** mods and then save in the game, they are gone for good.
- What you gave yourself with cheats stays: gold, levels and the game’s own items.

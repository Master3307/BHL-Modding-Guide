# Install mods

You need the Steam version of Battleheart Legacy, on Windows, Linux or a Steam Deck. Mods don’t work on phones.

## The easy way

<div class="for-beginners">

1. Quit the game.
2. Download **Battleheart-Legacy-Mods.zip** from [this page](https://github.com/Master3307/BHL-Mod-Manager/releases/latest). It is in the list called “Assets”.
3. Unpack the zip: right-click it and choose **Extract All** or **Extract**. Then open the new folder. It doesn’t work from inside the zip.
4. Double-click the file for your system:
   - **Windows:** `Install (Windows).bat`
   - **Linux and Steam Deck:** `Install (Linux and Steam Deck).sh`. On a Steam Deck, switch to desktop mode first.
5. Start the game in Steam, as always.

There is now a puzzle piece on the map and with your characters. Click it, or press <kbd>F1</kbd>, and you see all your mods. [Go on with the mod manager](./mod-manager.md).

> [!TIP]
> Do you only want some of the mods? Install everything, then turn off what you don’t like. Or do it by hand, as below.

</div>

<div class="for-middle">

1. Quit the game, then download and unpack [Battleheart-Legacy-Mods.zip](https://github.com/Master3307/BHL-Mod-Manager/releases/latest).
2. Run `Install (Windows).bat` or `Install (Linux and Steam Deck).sh` from the unpacked folder. On a Steam Deck, switch to desktop mode first.
3. Start the game in Steam, as always, and press <kbd>F1</kbd> for the [mod manager](./mod-manager.md).

You get BepInEx, which loads the mods, and all mods from this family. Turn off what you don’t like, or install single mods by hand.

</div>

<div class="for-advanced">

[Battleheart-Legacy-Mods.zip](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) has BepInEx 5, all mods and an installer for each system. The installer

- finds the game through Steam’s `libraryfolders.vdf`. On Linux you can also name the folder in `BHL_GAME`.
- leaves a BepInEx that is already there alone.
- sets the override for `winhttp.dll` in the game’s own Proton prefix, so you need no launch options.

Press <kbd>F1</kbd> in the game for the [mod manager](./mod-manager.md).

</div>

<div class="for-beginners for-middle">

### If your computer asks

- **Windows says it protected your PC:** it does that with every file it doesn’t know. Click “More info”, then “Run anyway”. You can open the file in a text editor first to see what it does.
- **Linux opens the file as text:** right-click it, choose “Properties”, and allow it to run as a program.
- **“Start the game once, quit it, and run this again”:** the game has never been started on this computer. Do what it says.

</div>

## By hand

<div class="for-beginners for-middle">

Mods need a loader called BepInEx. It starts together with the game and brings in the mods.

1. In Steam, right-click the game and choose **Manage → Browse local files**. This is the game folder.
2. Download [BepInEx 5](https://github.com/BepInEx/BepInEx/releases). Take the **32-bit** version for Windows, with `win_x86` in its name, on Linux too. Don’t take BepInEx 6.
3. Unpack it into the game folder. `winhttp.dll` has to be right beside `BHLegacy.exe`.
4. **Only on Linux and Steam Deck:** right-click the game in Steam, choose **Properties → General**, and write this into the launch options:

   ```
   WINEDLLOVERRIDES="winhttp=n,b" %command%
   ```

5. Start the game once and quit it. There is now a folder `BepInEx/plugins`.
6. Put the mod’s `.dll` file into `BepInEx/plugins`. Start with the [mod manager](https://github.com/Master3307/BHL-Mod-Manager/releases/latest), and you can get all others inside the game.

</div>

<div class="for-advanced">

1. Unpack [BepInEx 5](https://github.com/BepInEx/BepInEx/releases) into the game folder, so that `winhttp.dll` is beside `BHLegacy.exe`. Take the `win_x86` build on Linux too, because the game is a 32-bit Windows program.
2. Under Proton, set the launch options to `WINEDLLOVERRIDES="winhttp=n,b" %command%`.
3. Put the mods into `BepInEx/plugins`. With the [mod manager](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) there, you get the others inside the game.

</div>

## Take everything out again

<div class="for-beginners">

1. Quit the game.
2. Open the folder you unpacked from **Battleheart-Legacy-Mods.zip** when you installed the mods. You don’t have it anymore? [Download the zip again](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) and unpack it.
3. Double-click `Remove (Windows).bat` or `Remove (Linux and Steam Deck).sh`.

</div>

<div class="for-middle for-advanced">

Quit the game and run `Remove (Windows).bat` or `Remove (Linux and Steam Deck).sh`. Both are in [the zip](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) you installed from. If you also have mods from other people, those and BepInEx stay.

</div>

If you installed the mods by hand, delete `BepInEx`, `winhttp.dll` and `doorstop_config.ini` from the game folder, and on Linux take out the launch options again.

The game is then as it was before. Your saves keep working, but things from mods are gone, such as an outfit you wore.

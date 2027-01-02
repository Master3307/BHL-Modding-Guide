# Install mods

You need the Steam version of Battleheart Legacy, on Windows, Linux or a Steam Deck. Mods don’t work on phones.

<div class="for-advanced">

**In short:** BepInEx 5 `win_x86` into the game folder, mods into `BepInEx/plugins`. On Linux add `WINEDLLOVERRIDES="winhttp=n,b" %command%`. [The zip with everything](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) has installers that also set the override in the game’s own Proton prefix, and leave an existing BepInEx alone.

</div>

## The easy way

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

### If your computer asks

- **Windows says it protected your PC:** it does that with every file it doesn’t know. Click “More info”, then “Run anyway”. You can open the file in a text editor first to see what it does.
- **Linux opens the file as text:** right-click it, choose “Properties”, and allow it to run as a program.
- **“Start the game once, quit it, and run this again”:** the game has never been started on this computer. Do what it says.

## By hand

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

## Take everything out again

1. Quit the game.
2. Open the folder you unpacked from **Battleheart-Legacy-Mods.zip** when you installed the mods. You don’t have it anymore? [Download the zip again](https://github.com/Master3307/BHL-Mod-Manager/releases/latest) and unpack it.
3. Double-click `Remove (Windows).bat` or `Remove (Linux and Steam Deck).sh`.

If you installed the mods by hand, delete `BepInEx`, `winhttp.dll` and `doorstop_config.ini` from the game folder, and on Linux take out the launch options again.

The game is then as it was before. Your saves keep working, but things from mods are gone, such as an outfit you wore.

# Test your mod

## Save your saves first

[Make a copy of them](./saves.md#make-a-copy), then make a new character for testing.

## Look into the log

`BepInEx/LogOutput.log` has every error with the name of the mod. In the game, the [mod manager](./mod-manager#read-the-log) shows it in the tab **Log**. Click **Console window** there to see it live beside the game.

Write to it with `Logger.LogInfo("...")`. Say what your mod did in a full sentence, so players can read it too.

## What to try

1. A new character, and an old one from before your mod
2. Save, quit, start again: is everything still there?
3. **Take your mod out and load the same character.** Then put it back.
4. Together with other mods, above all with [the ones from here](https://github.com/Master3307?tab=repositories&q=BHL)
5. A man and a woman, if it is about clothes or hair
6. Go through a level and back to the map, because the game throws away unused pictures in between

## Common mistakes

| What you see | Why |
| :--- | :--- |
| Your mod isn’t in the log | Its `.dll` is not in `BepInEx/plugins`, or BepInEx is the 64-bit version. Take the one with `win_x86` in its name. |
| `Could not load ... missing dependencies` | A mod that yours needs is missing, mostly the library. Put `BHLLibrary.dll` into `BepInEx/plugins`. |
| `Undefined target method` | The method’s name is wrong, or there are several with this name. Then tell `AccessTools.Method` which one, with the types of its values: `new[] { typeof(int) }` |
| A picture turns white | The game threw it away. After you make it, write `picture.hideFlags = HideFlags.DontUnloadUnusedAsset;` |
| A stat grows without end | You add to it in `Update`. Hook `calculateDerivedStats` instead. |

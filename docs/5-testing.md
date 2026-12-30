# Testing

## Save your saves first

- **Windows:** export the registry key `HKEY_CURRENT_USER\Software\Mika Mobile, Inc.\BHLegacy` with `regedit`.
- **Linux and Steam Deck:** copy `steamapps/compatdata/1122490/pfx/user.reg` while the game is closed.

Then make a new character for testing.

## Look into the log

`BepInEx/LogOutput.log` has every error with the name of the mod. To see it live, set `Enabled = true` under `[Logging.Console]` in `BepInEx/config/BepInEx.cfg`.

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
| Your mod isn't in the log | It is not in `BepInEx/plugins`, or BepInEx is the 64-bit version |
| `Could not load ... missing dependencies` | The library is missing |
| `Undefined target method` | The method's name is wrong, or it exists more than once |
| A picture turns white | It needs `HideFlags.DontUnloadUnusedAsset` |
| A stat grows without end | You add to it in `Update`. Hook `calculateDerivedStats` instead. |

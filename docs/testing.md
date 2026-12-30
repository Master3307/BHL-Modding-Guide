# Test your mod

## Save your saves first

[Make a copy of them](./saves.md#make-a-copy), then make a new character for testing.

## Get there faster

- Take a character that is only for testing, and [save a copy](./saves.md) of the others.
- The [Item Spawner](https://github.com/Master3307/BHL-Item-Spawner) gives you any item, also your own. The [Cheat Menu](https://github.com/Master3307/BHL-Cheat-Menu) gives gold and levels, and the [Creative World](https://github.com/Master3307/BHL-Creative-World) is an empty place to try things.
- Turn other mods off while you look for a mistake. Then you know that it is yours.
- Quit the game before you copy the new `.dll`. Windows doesn’t let you replace the file while the game runs.

## When building fails

The terminal then has red lines like this one:

```
BasicPlugin.cs(14,9): error CS1002: ; expected
```

It says: in the file `BasicPlugin.cs`, line 14, sign 9, a `;` is missing. **Look at the first error only.** The others often come from it. Correct it, save, and build again.

| Error | What it means |
| :--- | :--- |
| `CS1002: ; expected` | A `;` is missing, mostly at the end of the line **before** |
| `CS1513: } expected` | There are more `{` than `}` |
| `CS0103: The name … does not exist` | A name is written wrong, or you never made it. Big and small letters matter. |
| `CS0246: The type or namespace name … could not be found` | A `using …;` at the top is missing. With `BattleheartMods` or `Library`, the file [`lib/BHLLibrary.dll`](./first-mod.md#library) is missing. |
| `CS0664` or `CS0266`, with `double` | A number with a point needs an `f`: `1.5f` |
| `MSB1003: Specify a project or solution file` | The terminal is in the wrong folder. It has to be the one with the `.csproj`. |
| `NU1301: Unable to load the service index` | No connection to the internet. The first build needs one. |

Yellow lines with `warning` are only hints. The mod is built anyway.

## Look into the log

The log says what each mod did and what went wrong. In the game, press <kbd>F1</kbd> and open the tab [**Log**](./mod-manager.md#read-the-log). Click **Console window** there to see it live beside the game. The same text is in `BepInEx/LogOutput.log`, also if the game doesn’t start.

Your mod can write into it too. That is the best way to find out whether your code runs at all:

```csharp
Logger.LogInfo("The hero has a new level.");
```

In a `static` method, `Logger` isn’t there. Keep it when the mod starts:

```csharp
private static BepInEx.Logging.ManualLogSource log;

private void Awake()
{
    log = Logger;
}

public static void AfterLevelUp()
{
    log.LogInfo("The hero has a new level.");
}
```

`Debug.Log` from Unity doesn’t get into the file.

### Read an error

```
[Error  : Unity Log] NullReferenceException: Object reference not set to an instance of an object
Stack trace:
MyPlugin.GoldForLevel (System.Object __instance)
MotherBrain_Ground.levelUp ()
```

- The first line says what went wrong. `NullReferenceException` is the most common one: your code used something that isn’t there, such as a field with a wrong name.
- The lines below say where, the innermost first. Look for the first one with a name from your mod. Here it is `GoldForLevel`.

## What to try

1. A new character, and an old one from before your mod
2. Save, quit, start again: is everything still there?
3. **Take your mod out and load the same character.** Then put it back.
4. Together with other mods, above all with [the ones from here](https://github.com/Master3307?tab=repositories&q=BHL)
5. A man and a woman, if it is about clothes or hair
6. Go through a level and back to the map, because the game throws away unused pictures in between

## When it builds but doesn’t work

| What you see | Why |
| :--- | :--- |
| Your mod isn’t in the log | Its `.dll` is not in `BepInEx/plugins`, or BepInEx is the 64-bit version. Take the one with `win_x86` in its name. |
| `Could not load ... missing dependencies` | A mod that yours needs is missing, mostly the library. Put `BHLLibrary.dll` into `BepInEx/plugins`. |
| `Undefined target method` | The method’s name is wrong, or there are several with this name. Then tell `AccessTools.Method` which one, with the types of its values: `new[] { typeof(int) }` |
| A picture turns white | The game threw it away. After you make it, write `picture.hideFlags = HideFlags.DontUnloadUnusedAsset;` |
| A stat grows without end | You add to it in `Update`. Hook `calculateDerivedStats` instead. |

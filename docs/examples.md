# Examples to copy

Small pieces of code for things that many mods do. All of them were tried out in the game.

## The frame

<div class="for-beginners">

Every example goes into the same frame, so set that up first:

1. Copy the folder `3-Window` of the [templates](./first-mod.md#_1-get-the-template).
2. [Give it the library](./first-mod.md#library).
3. Open its `.cs` file, delete everything in it, and put in the code below.

Then add the examples you like. If you use several, put them below each other.

</div>

<div class="for-middle">

Every example goes into this frame. Copy the folder `3-Window` of the [templates](./first-mod.md#_1-get-the-template), [give it the library](./first-mod.md#library), and replace everything in its `.cs` file.

</div>

<div class="for-advanced">

Every example goes into this frame. The project needs a reference to `BHLLibrary.dll`, as the [templates](./templates.md) have it.

</div>

```csharp
using BattleheartMods;
using BepInEx;
using BepInEx.Configuration;
using BepInEx.Logging;
using HarmonyLib;
using UnityEngine;

[BepInPlugin(Guid, "My Mod", "1.0.0")]
[BepInDependency(Library.Guid)]
public class MyPlugin : BaseUnityPlugin
{
    private const string Guid = "com.yourname.mymod";

    private void Awake()
    {
        var harmony = new Harmony(Guid);

        // here goes what says "in Awake"
    }

    // here goes what says "in your class"
}
```

<div class="for-beginners for-middle">

[What “in `Awake`” and “in your class” mean](./code-basics.md#a-whole-mod)

</div>

## Change an item

The Wizard’s Robe protects as well as good armor.

```csharp
// in Awake
Library.ChangeItem(Guid, "Wizard's Robe", item =>
{
    item.Field("armor").SetValue(12);
    item.Field("description").SetValue("Softer than it looks.");
});
```

The name is the English one from the game. The [Item Spawner](https://github.com/Master3307/BHL-Item-Spawner) shows you all items with their names. What else you can change is in [How the game works](./the-game.md#items).

## Add a weapon

A copy of the Iron Sword, only much stronger.

```csharp
// in Awake
Library.AddItem(Guid, "giant-sword", "Iron Sword", item =>
{
    item.Field("itemName").SetValue("Giant Sword");
    item.Field("description").SetValue("You need both arms to lift it.");
    item.Field("weaponPower").SetValue(20);
});
```

`giant-sword` is your own name for it, and must never change, because saves know the item by it. Nobody has the sword yet: get it with the Item Spawner, or sell it in shops as the [Item template](./templates.md#item) does.

## Give the hero more health

```csharp
// in Awake
harmony.Patch(
    AccessTools.Method("Database:calculateDerivedStats"),
    postfix: new HarmonyMethod(typeof(MyPlugin), nameof(MoreHealth)));
```

```csharp
// in your class
public static void MoreHealth(ref float ___maxHealth)
{
    ___maxHealth *= 1.5f; // half as much again
}
```

The same works with `___playerSpeed`, `___healthRegen` and `___attackSpeed`.

## Give gold for a new level

```csharp
// in Awake
harmony.Patch(
    AccessTools.Method("MotherBrain_Ground:levelUp"),
    postfix: new HarmonyMethod(typeof(MyPlugin), nameof(GoldForLevel)));
```

```csharp
// in your class
public static void GoldForLevel(object __instance)
{
    var gold = Traverse.Create(__instance).Field("DB").Field("gold");
    gold.SetValue(gold.GetValue<int>() + 100);
}
```

## Do something when a key is pressed

<kbd>F7</kbd> gives 10 gold. Players can choose another key in the mod manager.

```csharp
// in Awake
key = Config.Bind("General", "Key", KeyCode.F7, "Gives you 10 gold.");
```

```csharp
// in your class
private ConfigEntry<KeyCode> key;

private void Update()
{
    // Panel.Playing() is only true while a character is loaded
    if (!Input.GetKeyDown(key.Value) || !Panel.Playing()) return;
    var database = FindObjectOfType(AccessTools.TypeByName("Database"));
    var gold = Traverse.Create(database).Field("gold");
    gold.SetValue(gold.GetValue<int>() + 10);
}
```

## Add a line to the pause menu

It stands between “Resume” and “Quit”, and shows how much gold the hero has.

```csharp
// in Awake
log = Logger; // a static method can’t use Logger directly
Library.AddPauseEntry(Guid, "gold", "Count my gold", CountGold);
```

```csharp
// in your class
private static ManualLogSource log;

private static void CountGold()
{
    var database = FindObjectOfType(AccessTools.TypeByName("Database"));
    log.LogInfo("You have " + Traverse.Create(database).Field("gold").GetValue<int>() + " gold");
}
```

The answer is in the log. Most mods open [a window](./windows-and-settings.md#windows) here. There are also [buttons for other screens](./library.md#buttons-on-the-game-s-screens). This needs version 1.1 of the library.

## Let people say something

Guards in Eston greet you by your name before they talk as usual.

```csharp
// in Awake
Library.AddRemark(Guid, person => person == "Eston Guard" ? "Good day, $n!" : null);
```

`$n` becomes the name of the character, and `$s` becomes “sir” or “milady”. `null` means that this person says nothing extra. To let everybody say it, write `person => "Good day, $n!"`.

## Replace a picture

The Smithy’s Apron gets your own icon.

1. Put your picture as `apron.png` into the folder of your mod. Icons are square.
2. Open the `.csproj` and add it to the line with `icon.png`, with a `;` between them:

   ```xml
   <EmbeddedResource Include="mod.json;icon.png;apron.png" LogicalName="%(Filename)%(Extension)" />
   ```

3. Add the code:

```csharp
// in Awake
Library.AddFile(Guid, "Icons/smith", () => LoadPicture("apron.png"));
```

```csharp
// in your class
private static Texture2D LoadPicture(string file)
{
    using (var stream = typeof(MyPlugin).Assembly.GetManifestResourceStream(file))
    {
        var data = new byte[stream.Length];
        stream.Read(data, 0, data.Length);
        // without DontUnloadUnusedAsset, the game throws the picture away, and it turns white
        var picture = new Texture2D(2, 2, TextureFormat.RGBA32, true) { hideFlags = HideFlags.DontUnloadUnusedAsset };
        picture.LoadImage(data);
        return picture;
    }
}
```

`Icons/smith` is the path of the game’s own picture. You find it in the field `icon` of an item.

## Remember something for each character

This counts how often a character got a new level while your mod was there.

```csharp
// in Awake
log = Logger; // a static method can’t use Logger directly
Library.AddSave(Guid, "levels", () => levels.ToString(), text => levels = text == null ? 0 : int.Parse(text));
harmony.Patch(
    AccessTools.Method("MotherBrain_Ground:levelUp"),
    postfix: new HarmonyMethod(typeof(MyPlugin), nameof(CountLevel)));
```

```csharp
// in your class
private static int levels;
private static ManualLogSource log;

public static void CountLevel()
{
    levels++;
    log.LogInfo("New levels so far: " + levels);
}
```

The library asks for your text when the game saves, and gives it back when the character is loaded. A new character has none yet, so `text` is `null`.

## More

- An item with its own picture in every shop, a window, a new place: the [templates](./templates.md)
- New hairstyles and beards: the code of [Hair Colors](https://github.com/Master3307/BHL-Hair-Colors)
- New clothes: the code of [NPC Outfits](https://github.com/Master3307/BHL-NPC-Outfits)
- Letting enemies appear: the code of [Enemy Spawner](https://github.com/Master3307/BHL-Enemy-Spawner)

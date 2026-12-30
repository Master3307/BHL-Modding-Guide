# The library

[BHL Library](https://github.com/Master3307/BHL-Library) is a mod that all others share. You need it as soon as you add something to the game.

Why? If two mods add an item on their own, they use the same place in the game’s list, and one of them breaks saves. With the library, everything has a name made of the mod’s GUID and an id, and that name is also what is in the save.

```csharp
[BepInPlugin(Guid, "My Mod", "1.0.0")]
[BepInDependency(Library.Guid)] // the game loads the library first
public class MyPlugin : BaseUnityPlugin
```

BepInEx calls the method `Awake` of your mod once, when the game starts. Call these in it. Later is too late, because the game reads its lists right after that.

| Call | What it does |
| :--- | :--- |
| `Library.AddItem(Guid, id, like, change)` | Adds an item, as a copy of the game’s item called `like` |
| `Library.ChangeItem(Guid, name, change)` | Changes an item that is already there |
| `Library.AddHead(Guid, id, like, change)` | Adds a head to the character customizer |
| `Library.AddPlace(Guid, id, town, change)` | Adds a place to a town on the map |
| `Library.AddFile(Guid, path, make)` | Gives the game a picture or model, new or in place of its own |
| `Library.AddSave(Guid, id, save, load)` | Keeps a text of yours in each character’s save |
| `Library.AddRemark(Guid, remark)` | Lets people say a line of yours before they talk as usual |
| `Library.ItemNumber(Guid, id)` | Where your item is in the game’s list. Also `HeadNumber` and `PlaceNumber`. |
| `Library.Report(Guid, text)` | Tells the player about a problem with your mod |

`change` is your code that sets what is different. It gets the entry as a `Traverse`, which finds fields by their name:

```csharp
Library.ChangeItem(Guid, "Wizard's Robe", item => item.Field("armor").SetValue(12));
```

## Replace a picture

`AddFile` with the path of one of the game’s own files replaces it. If you load the same path inside, you get the original, to change a copy of it:

```csharp
Library.AddFile(Guid, "Icons/smith", () => Repaint((Texture2D)Resources.Load("Icons/smith")));
```

This works for everything the game loads by its path, such as icons, portraits, and the models of people and items. What is built into a level is not loaded this way. No file of the game is changed on the disk.

## When mods clash

| What happens | What the library does |
| :--- | :--- |
| Two mods add an item with the same id | Both are there, because the GUID belongs to the name |
| Two mods change the same thing about an item | The last one counts |
| Two mods replace the same file | The first one counts |
| Two mods use the same key | Both open |
| A mod’s code fails | Only that part is left out |
| A mod is removed | Its things leave the game, but stay in the save until it is back |
| All mods are removed | The game opens the save as usual, and drops the rest when it saves |

The first case is no clash at all. The next four are in the log, and in the mod manager in red beside the mod.

## Rules

- **Never change an id** once your mod is out. It is what the save knows.
- Change copies, not originals. What `change` gets is already a copy.
- Pictures you make need `hideFlags = HideFlags.DontUnloadUnusedAsset`, or they turn white after the next level.

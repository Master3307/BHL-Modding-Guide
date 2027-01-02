# The library

<div class="for-beginners">

[BHL Library](https://github.com/Master3307/BHL-Library) is a mod that does nothing by itself for players. It has finished code that other mods use, for example to add an item. You need it as soon as you add something to the game.

It also keeps mods apart. If two mods add an item on their own, both use the same place in the game’s list, and saves break. The library gives each of them its own name.

The [templates](./templates.md) already have everything from this page in them. If the lines below look strange to you, start with the [examples](./examples.md) and come back to look things up.

</div>

<div class="for-middle">

[BHL Library](https://github.com/Master3307/BHL-Library) is a mod that all others share. You need it as soon as you add something to the game.

If two mods add an item on their own, they use the same place in the game’s list, and one of them breaks saves. With the library, everything has a name made of the mod’s GUID and an id, and that name is also what is in the save.

The [templates](./templates.md) already have all this in them, and the [examples](./examples.md) show most of these calls in use.

</div>

<div class="for-advanced">

The game saves items, heads and places as positions in its lists, so two mods that make the same list longer break each other’s saves. [BHL Library](https://github.com/Master3307/BHL-Library) gives out the positions and saves `GUID` and `id` instead. It also shares out files, pause menu entries and buttons.

</div>

Your class says that it needs the library:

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
| `Library.AddPauseEntry(Guid, id, text, click)` | Adds a line to the pause menu |
| `Library.AddMapButton(Guid, id, icon, click)` | Adds a button to the map, beside the gear |
| `Library.AddListButton(Guid, id, icon, click)` | Adds a button under the list of characters, between “New” and “Quit” |
| `Library.AddCharacterButton(Guid, id, icon, click)` | Adds a button beside each character, behind the gear |
| `Library.ItemNumber(Guid, id)` | Where your item is in the game’s list. Also `HeadNumber` and `PlaceNumber`. |
| `Library.Report(Guid, text)` | Tells the player about a problem with your mod |

In all of them, `Guid` is the GUID of your mod, and `id` is a name you choose for the thing, such as `"lucky-coin"`.

`change` is your code that sets what is different. It gets the entry as a `Traverse`, which finds fields by their name:

```csharp
Library.ChangeItem(Guid, "Wizard's Robe", item => item.Field("armor").SetValue(12));
```

## Buttons on the game’s screens

<img src="./pictures/buttons.webp" alt="The list of characters with buttons from three mods: a pencil, a green arrow and a puzzle piece" width="1280" height="720">

The library finds a place for the button of each mod, moves the game’s own ones aside, and lets yours fade and darken together with them. You only say what a click does:

```csharp
Library.AddPauseEntry(Guid, "window", "My Window", OpenMenu);
```

- These need version 1.1 of the library, so write `[BepInDependency(Library.Guid, "1.1.0")]`.
- **Character buttons** give you the number of the character: `character => …`. Its save is `PlayerPrefs.GetString("Data" + character)`.
- **Icons** are square. On the map and in the row they are white, and the library adds the frame. Beside a character they look like the paper and the bin there.
- If a button should only be there sometimes, add a last value that says when, such as `() => show.Value` for a setting.

A menu for your mod needs none of this: with a [method `OpenMenu`](./windows-and-settings.md#windows), it is already behind <kbd>F2</kbd>. Add a button only if players need it often, because there is not much room.

## Replace a picture

`AddFile` with the path of one of the game’s own files replaces it. If you load the same path inside, you get the original, to change a copy of it:

```csharp
Library.AddFile(Guid, "Icons/smith", () => Repaint((Texture2D)Resources.Load("Icons/smith")));
```

`Repaint` stands for your own method, which gives back the new picture. A whole example with a picture of your own is in [Replace a picture](./examples.md#replace-a-picture).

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

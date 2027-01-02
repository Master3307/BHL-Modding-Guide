# Windows and settings

## Settings

<div class="for-advanced">

The mod manager reads the `ConfigFile` of each plugin. The library’s `Panel` is a `MonoBehaviour` that draws with IMGUI.

</div>

You don’t have to draw anything for settings. Everything you make with `Config.Bind` in `Awake` appears in the mod manager, with the right control for it:

```csharp
speed = Config.Bind("Walking", "Speed", 1.3f, new ConfigDescription("How fast you walk. 1 is normal.", new AcceptableValueRange<float>(1, 3)));
```

<div class="for-beginners">

From left to right:

- `"Walking"` is the heading in the settings.
- `"Speed"` is the name of the setting.
- `1.3f` is its value at the start.
- `"How fast you walk. 1 is normal."` is what the player reads.
- `(1, 3)` are the least and the most.

`speed` has to stand in your class too: `private static ConfigEntry<float> speed;`. In your code, `speed.Value` is what the player has chosen.

</div>

| Type | Control |
| :--- | :--- |
| `bool` | On and off |
| `float` or `int` with an `AcceptableValueRange` | Slider |
| `KeyCode` | Press a key |
| Any `enum`, or an `AcceptableValueList` | Goes through the choices |
| `string` | Text field |

The section is the heading, and the description is what the player reads when they point at it. Read `.Value` when you need it instead of keeping a copy, then a change counts at once.

<img src="./pictures/settings.webp" alt="The settings of a mod inside the game" width="1280" height="720">

## Windows

Make a class from `Panel`, and open it with `Panel.Toggle<YourWindow>()`. The library draws the wood, the paper and the letters out of the game’s own pictures, stops the game while the window is open, and closes any other mod’s window. The [window template](https://github.com/Master3307/BHL-Modding-Guide/tree/master/templates/3-Window) has one of everything:

<img src="./pictures/window.webp" alt="The window from the template" width="1280" height="720">

| Call | What it draws |
| :--- | :--- |
| `Button(place, text, on, size, enabled)` | A button, `true` when it is pressed |
| `Tab(place, text, colour, open)` | A tab: 0 is red, 1 blue, 2 green |
| `Slot(place, icon)` | An item slot |
| `Arrows(place)` | An arrow at each end, `-1` or `1` when one is pressed |
| `Slider(place, name, now, least, most, step, text)` | A slider, gives back the new value |
| `Rows(place, count, height, ref scroll, draw)` | A list that scrolls |
| `Write(place, text, size, colour, anchor, wrap)` | Text in the game’s font. `Ink` is the colour for the paper. |
| `Fill(place, colour)` | A plain area |

Sounds come by themselves: windows, buttons, tabs and arrows click like the game’s own, and a button that is switched off makes the sound for “not possible”. Sliders are silent, as in the game. For more there are `Sound("equip")` when the player puts something on, `Sound("sell")` when they buy or sell, and `Sound("error")` when something doesn’t work.

If you draw something outside of a window, write `GUI.color = Panel.Light(brain);` before it. It then gets dark together with the game when a screen fades. `brain` is the game’s `MotherBrain_…` object of that screen.

The window is always 720 high. Use `Width` for the rest, it depends on the screen.

Give your plugin a method `public void OpenMenu()`, then your window is in the menu of all mod menus (<kbd>F2</kbd>), and the mod manager has an **Open** button for it.

<div class="for-beginners for-middle">

## Your first window

This is a whole mod. <kbd>F10</kbd> opens a window with one button, which counts your clicks. Copy the folder `3-Window` of the [templates](./first-mod.md#_1-get-the-template), and replace everything in its `.cs` file with this:

```csharp
using BattleheartMods;
using BepInEx;
using UnityEngine;

[BepInPlugin("com.yourname.mywindow", "My Window", "1.0.0")]
[BepInDependency(Library.Guid)]
public class MyWindowPlugin : BaseUnityPlugin
{
    private void Update()
    {
        if (Input.GetKeyDown(KeyCode.F10)) OpenMenu();
    }

    public void OpenMenu()
    {
        if (Panel.Playing()) Panel.Toggle<MyWindow>();
    }
}

public class MyWindow : Panel
{
    private int clicks;

    private void Start()
    {
        Title = "My Window";
    }

    protected override void Draw()
    {
        if (Button(new Rect(40, 80, 300, 60), "Click me")) clicks++;

        Write(new Rect(40, 548, Width - 80, 140), "You clicked " + clicks + " times.", 26, Ink, TextAnchor.MiddleLeft, true);
    }
}
```

<img src="./pictures/first-window.webp" alt="A window with the button Click me, and on the paper below it how often it was clicked" width="1280" height="720">

- `Draw` runs again for every picture on the screen. So you don’t have to tell the window when something changes.
- `new Rect(40, 80, 300, 60)` is a place: 40 from the left, 80 from the top, 300 wide and 60 high.
- The black part goes from 56 to 520, and the paper is below it.
- `Button` draws the button and is `true` in the moment it is clicked. `clicks++` adds one.

</div>

## To look native

- Short words on buttons, as in the game: “Turn off”, not “Disable this feature”.
- Explain things on the paper at the bottom, not in the black part.
- Check it in a small window and on a wide screen.

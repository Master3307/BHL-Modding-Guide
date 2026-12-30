# Windows and settings

## Settings

Everything you make with `Config.Bind` appears in the mod manager, with the right control for it:

| Type | Control |
| :--- | :--- |
| `bool` | On and off |
| `float` or `int` with an `AcceptableValueRange` | Slider |
| `KeyCode` | Press a key |
| Any `enum`, or an `AcceptableValueList` | Goes through the choices |
| `string` | Text field |

The section is the heading, and the description is what the player reads when they point at it. Read `.Value` when you need it instead of keeping a copy, then a change counts at once.

<img src="../screenshots/settings.png" alt="The settings of a mod inside the game" width="600">

## Windows

Make a class from `Panel`, and open it with `Panel.Toggle<YourWindow>()`. The library draws the wood, the paper and the letters out of the game's own pictures, stops the game while the window is open, and closes any other mod's window. The [window template](../templates/3-Window) has one of everything:

<img src="../screenshots/window.png" alt="The window from the template" width="600">

| Call | What it draws |
| :--- | :--- |
| `Button(place, text, on, size, enabled)` | A button, `true` when it is pressed |
| `Tab(place, text, colour, open)` | A tab: 0 is red, 1 blue, 2 green |
| `Slot(place, icon)` | An item slot |
| `Arrows(place)` | An arrow at each end, `-1` or `1` when one is pressed |
| `Slider(place, name, now, least, most, step, text)` | A slider, gives back the new value |
| `Rows(place, count, height, ref scroll, draw)` | A list that scrolls |
| `Write(place, text, size, colour, anchor, wrap)` | Text in the game's font. `Ink` is the colour for the paper. |
| `Fill(place, colour)` | A plain area |

If you draw something outside of a window, write `GUI.color = Panel.Light(brain);` before it. It then gets dark together with the game when a screen fades. `brain` is the game's `MotherBrain_…` object of that screen.

The window is always 720 high. Use `Width` for the rest, it depends on the screen.

Give your plugin a method `public void OpenMenu()`, then the mod manager has an "Open" button for it.

## To look native

- Short words on buttons, as in the game: "Turn off", not "Disable this feature".
- Explain things on the paper at the bottom, not in the black part.
- Check it in a small window and on a wide screen.

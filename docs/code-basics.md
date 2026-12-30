# Understand code

<div class="for-advanced">

The game is an old Unity project in UnityScript. This is what differs from C# as you may know it.

## The runtime

- **Mono with the class library of .NET 3.5.** `LangVersion` is `latest`, so everything works that the compiler does alone: `out var`, pattern matching, local functions, `?.`, interpolated strings. What needs newer classes doesn’t: `ValueTuple`, `Task`, `async`, `Span`, `HttpClient`, records with `init`.
- **32-bit.** Memory is short, so don’t keep large textures you can make again.
- `JsonUtility` leaves out lists of your own classes, because it doesn’t know types from mods.
- For waiting, use coroutines. `Time.timeScale` is 0 in some menus, so take `WaitForSecondsRealtime` there.
- Interface: IMGUI. The library’s [`Panel`](./windows-and-settings.md) draws it in the look of the game.

## UnityScript in ILSpy

- Nearly everything is `public virtual`, and arrays are used instead of lists. To add to one, make a longer one, but never for items, heads and places: [saves count positions](./the-game.md#saves).
- Coroutines are classes such as `$loadEnvironment$1886`. A patch on `loadEnvironment` runs when the coroutine is **made**, not when it is done. To run after it, wrap `__result`, or find a method that it calls at the end.
- Optional values are arrays with 0 or 1 entries in some places, and `-1` means “none” for numbers of items and dialogs.

## Unity

- Compare Unity’s objects with `== null` or `!thing`, not with `?.` or `??`. Destroyed objects are only “null” that way.
- The game unloads unused assets between levels. Set `HideFlags.DontUnloadUnusedAsset` for what you make.
- `FindObjectOfType` is slow. Keep what it finds, and look again only when it is gone: each level makes new objects.

</div>

<div class="for-beginners">

You don’t have to learn all of programming to make a mod. This page explains what you see in the templates, so that you know what you can change and what has to stay.

Mods are written in **C#** (“C sharp”). It is text that follows strict rules: one missing `;` and it doesn’t work. That is normal, happens to everybody, and [the computer tells you where](./testing.md#when-building-fails).

## The signs

| You see | It means |
| :--- | :--- |
| `// text` | A note for people. The computer skips it. Read these first: they explain the code. |
| `;` | The end of an instruction, like the full stop of a sentence |
| `{ }` | Everything between them belongs together. Each `{` needs its `}`. |
| `( )` | What you hand over to an instruction |
| `" "` | Text |
| `=` | Put the right side into the left one. `gold = 10` makes it 10. |
| `==` | Ask whether both are the same |

Big and small letters matter: `Gold` and `gold` are two different things. How many spaces there are doesn’t matter.

## Values

| Kind | What it is | How you write it |
| :--- | :--- | :--- |
| `int` | A whole number | `10` |
| `float` | A number with a point. The `f` has to be there. | `1.5f` |
| `bool` | Yes or no | `true` or `false` |
| `string` | Text | `"Lucky Coin"` |

A value with a name is called a **variable**. `var` in front makes a new one:

```csharp
var bonus = 10;       // make it
bonus = bonus + 5;    // now it is 15
bonus += 5;           // the same in short: now it is 20
bonus *= 2;           // times 2: now it is 40
```

## Methods

A **method** is a piece of code with a name that does one thing. You call it by its name, with brackets behind it:

```csharp
Logger.LogInfo("Hello"); // writes "Hello" into the log
```

You make one of your own like this. The code in it only runs when somebody calls it:

```csharp
private int Twice(int number)
{
    return number * 2; // the answer
}
```

- `int` in front says what kind of answer comes back. `void` means none.
- `private` means that only your own code uses it. `public` means that others may too.
- `static` means that it belongs to no single thing. Code that the game calls needs it.

Some names are special, and BepInEx or the game call these methods by themselves:

| Method | When it runs |
| :--- | :--- |
| `Awake()` | Once, while the game starts |
| `Update()` | Again and again, for every picture on the screen. That is about 60 times a second. |

## Ask questions

```csharp
if (gold > 100)
{
    Logger.LogInfo("You are rich");
}
else
{
    Logger.LogInfo("You are poor");
}
```

| Question | Meaning |
| :--- | :--- |
| `a > b`, `a < b` | more than, less than |
| `a >= b`, `a <= b` | at least, at most |
| `a == b`, `a != b` | the same, not the same |
| `a && b` | both are true |
| <code>a &#124;&#124; b</code> | one of them is true |
| `!a` | not |

## A whole mod

Every mod looks like this:

```csharp
using BepInEx; // which tools this file uses

[BepInPlugin("com.yourname.hello", "Hello", "1.0.0")] // GUID, name, version
public class HelloPlugin : BaseUnityPlugin            // your mod, with a name you choose
{
    private void Awake()                              // runs when the game starts
    {
        Logger.LogInfo("Hello from my mod");
    }
}
```

When the guide says “**in `Awake`**”, it means between the `{` and `}` below `Awake()`. “**In your class**” means between the outermost `{` and `}`, but not inside a method.

## Get help

- Look at how others did it. The code of [all our mods](https://github.com/Master3307?tab=repositories&q=BHL) is public: open one, and click a file that ends in `.cs`.
- **Use with AI**, at the top of each page here, gives an AI this guide, so that it knows how this game works. Test what it writes: it sometimes makes up names that don’t exist.
- Ask on [Discord](https://discord.gg/px86PYjcyB).
- If you want to learn it properly, Microsoft has a [free course](https://dotnet.microsoft.com/learn/csharp).

</div>

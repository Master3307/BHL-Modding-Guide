# Change what the game does

<div class="for-advanced">

BepInEx brings [HarmonyX](https://github.com/BepInEx/HarmonyX/wiki). Name the target as a string, then you need no reference to the game:

```csharp
harmony.Patch(
    AccessTools.Method("MotherBrain_Ground:gainXP"),
    prefix: new HarmonyMethod(typeof(DoubleXpPlugin), nameof(BeforeXP)));
```

- Prefer a `postfix`. A `prefix` that returns `false` also takes the method away from every other mod.
- Attributes such as `[HarmonyPatch("Type", "Method")]` work too. With `Patch` in `Awake`, one wrong name doesn’t stop the rest if you catch it.
- A coroutine is patched where it is made, not where it ends. See [UnityScript in ILSpy](./code-basics.md#unityscript-in-ilspy).
- Keep reflection out of `Update`: save the result of `AccessTools.Field` or `Traverse` once.
- Items, heads, places, files and saves go through the [library](./library.md), so that mods don’t get in each other’s way.

The important classes and methods are in [How the game works](./the-game.md).

</div>

<div class="for-middle">

Mods don’t change the files of the game. They **hook** into its methods: when the game calls one, your code runs before or after it. The tool for it is called Harmony, and it comes with BepInEx.

As an example, you double all experience.

## Find the method {#find-method}

Open `BHLegacy_Data/Managed/Assembly-UnityScript.dll` from the game folder in [ILSpy](https://github.com/icsharpcode/ILSpy/releases/latest). Search with <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> for an English word that fits, such as `gainXP`:

```csharp
public virtual void gainXP(int howMuch)
```

You need three things from it: the class (`MotherBrain_Ground`, on the left above it), the method, and what it gets. The [most useful places](./the-game.md#useful-places-to-hook-in) are listed in this guide.

Only look: the code belongs to Mika Mobile, so don’t copy it into your mod or put it online.

</div>

<div class="for-beginners">

You can’t open the game and write into it. Instead, your mod says: “When the game does this, also run my code.” That is called a **hook**. The files of the game stay as they are.

On this page you make a mod that doubles all experience. You need three things: the right place in the game, a hook, and what it does.

## Find the place {#_1-find-the-place}

The game consists of methods, and each has a name. [ILSpy](https://github.com/icsharpcode/ILSpy/releases/latest) shows them to you.

1. Download ILSpy. It is in the list called “Assets”:
   - **Windows:** the file that begins with `ILSpy_Installer` and ends in `x64.msi`
   - **Linux:** the file that ends in `x86_64.AppImage`. Right-click it, choose “Properties”, and allow it to run as a program.
2. Start it and click **File → Open**. In [the game folder](./get-ready.md#_6-find-the-game-folder), open `BHLegacy_Data`, then `Managed`, and choose `Assembly-UnityScript.dll`.
3. Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> and search for a word that fits, in English. Try `gainXP`.
4. Double-click what you find. You see this first line:

```csharp
public virtual void gainXP(int howMuch)
```

It says: there is a method `gainXP`, it gets a whole number called `howMuch`, and gives nothing back. The class it belongs to stands above it on the left: `MotherBrain_Ground`. Write these three names down.

You don’t have to understand all the code there. The name mostly says enough, and [How the game works](./the-game.md) lists the important places.

::: warning Only look
The code belongs to Mika Mobile. Don’t copy it into your mod or put it online.
:::

</div>

<div class="for-beginners for-middle">

## Write the hook {#_2-write-the-hook}

Copy the [Basic template](./first-mod.md#_1-get-the-template), and replace everything in `BasicPlugin.cs` with this:

```csharp
using BepInEx;
using HarmonyLib;

[BepInPlugin("com.yourname.doublexp", "Double XP", "1.0.0")]
public class DoubleXpPlugin : BaseUnityPlugin
{
    private void Awake()
    {
        var harmony = new Harmony("com.yourname.doublexp");
        harmony.Patch(
            AccessTools.Method("MotherBrain_Ground:gainXP"),
            prefix: new HarmonyMethod(typeof(DoubleXpPlugin), nameof(BeforeXP)));
    }

    public static void BeforeXP(ref int howMuch)
    {
        howMuch *= 2;
    }
}
```

[Build it and put it into the game](./first-mod.md#_3-build-it), and enemies give twice the experience. This is how it works:

- `"MotherBrain_Ground:gainXP"` is the place: the class, `:` and the method.
- `prefix` means **before** the game’s method. `postfix` means after it.
- `BeforeXP` is your method. It has to be `public static void`.
- `int howMuch` has the same name as in the game, so you get the same number. `ref` means that you may change it.

## Before or after?

| | When | Good for |
| :--- | :--- | :--- |
| `prefix` | Before the game’s method | Changing what it gets |
| `postfix` | After it | Changing what came out. Use this one if both work, because it gets along better with other mods. |

A `prefix` can also stop the game’s method. For that it is a `bool`, and `return false` means “don’t run it”:

```csharp
public static bool BeforeXP()
{
    return false; // nobody gets any experience
}
```

Other mods that need the same method don’t like that, so only do it if there is no other way.

</div>

## What your method can get

Write these between the brackets of your method. You only name what you need.

| Write | You get |
| :--- | :--- |
| `int howMuch` | What the game hands over. The kind and name have to be the same as in the game. |
| `ref int howMuch` | The same, and you can change it |
| `ref float ___playerSpeed` | A value from the class of the method. Put **three** underscores in front of its name. |
| `ref float __result` | The answer of the method, in a `postfix`. **Two** underscores. |
| `object __instance` | The thing the method belongs to, to get at everything else in it. **Two** underscores. |

## Get at everything else

`Traverse` finds values by their name, also those the game keeps to itself. This gives 100 gold for each new level:

```csharp
public static void AfterLevelUp(object __instance)
{
    var gold = Traverse.Create(__instance).Field("DB").Field("gold");
    gold.SetValue(gold.GetValue<int>() + 100);
}
```

`MotherBrain_Ground` has a field `DB`, and that one has a field `gold`. You find such names in ILSpy too. `GetValue<int>()` reads the value, and `SetValue(…)` changes it. The kind has to be right: for a `float`, write `GetValue<float>()`.

<div class="for-middle for-advanced">

## Hooks that wait {#coroutines}

If ILSpy shows a method as `IEnumerator`, the game runs it in pieces over some time. A `postfix` on it runs when it **starts**, not when it is done. Look for a method that it calls at the end, and hook into that one.

</div>

## When it doesn’t work

| What you see | What to do |
| :--- | :--- |
| `Undefined target method` or `Null method` in the log | The class or method is written wrong. Compare every letter, also big and small ones. |
| `Parameter "…" not found` | A name in the brackets isn’t the same as in the game, or it lacks its underscores. |
| `Ambiguous match` | There are several methods with this name. Say which one you mean, by the kinds of its values: `AccessTools.Method("Class:method", new[] { typeof(int) })` |
| No error, but nothing happens | The game doesn’t use this method for it. Let yours [write into the log](./testing.md#look-into-the-log) to see whether it runs. |

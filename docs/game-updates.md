# After a game update

Mods change the game from the inside. When the game itself changes, a mod may no longer fit. The mod manager tells you which ones.

<div class="for-advanced">

Mods find the game’s methods by name, so a renamed one shows up as an error when the game starts. The yellow warning is separate: the manager compares `game` in `mod.json` with `Application.version`.

</div>

## Look what still works

<div class="for-beginners">

1. [Make a copy of your saves](./saves.md#make-a-copy) before you play on.
2. Start the game and open the mod manager with <kbd>F1</kbd>. No puzzle piece on the map? Then run the [installer](./install.md) once more.
3. Look at the colours in **My mods**.
4. Click **Look for updates**. If there is a new version of a mod, install it.

</div>

<div class="for-middle for-advanced">

[Make a copy of your saves](./saves.md#make-a-copy), start the game and open **My mods** with <kbd>F1</kbd>. Then click **Look for updates** and install what is new. If the puzzle piece is gone, run the [installer](./install.md) once more.

</div>

<img src="./pictures/game-version.webp" alt="My mods with one mod in yellow, not tested with this game, and one in red, which fails" width="1280" height="720">

| You see | It means | What to do |
| :--- | :--- | :--- |
| **Not tested with game 1.5.3** (yellow) | Nobody has said yet that the mod works with your version of the game. It is running. | Try it. Most mods survive a small update. |
| **Fails in game 1.5.3** (red) | The mod broke off when the game started, and it was made for another version. | Turn it off and wait for a new version. |
| **Had an error at the start** (red) | The mod broke off, but not because of the game’s version, or it doesn’t say which one it is for. | Look for an update, or [tell the people who made it](./help.md#tell-the-people-who-made-the-mod). |

In **Get mods**, you see the yellow warning before you install a mod.

This needs Mod Manager 1.5.0 or newer.

> [!WARNING]
> A green mod can still do something wrong. The manager only notices mods that break off at the start. If something is strange while you play, [find out which mod it is](./help.md#the-game-crashes-or-behaves-strangely).

## If you make mods

Write into `mod.json` which version of the game you tested your mod with:

```json
"game": "1.5.3"
```

- Write exactly one version, the newest you tried. Your own game’s version stands in the yellow and red messages, or you can ask for it in your code with `Application.version`.
- Without this line, players get no yellow warning. Your mod still works.
- After a game update, try your mod again. If it works, change the number and release a new version.

Is your mod on the [mod list](https://github.com/Master3307/BHL-Mod-List)? Then you don’t need a new version for that. [Tell us](https://github.com/Master3307/BHL-Mod-List/issues/new/choose) that you tested it, and we change the number on the list.

<div class="for-middle for-advanced">

### Find out what broke

The game’s own parts are looked up by their names while the game runs. So a missing one is no error when you build the mod, only when you start the game. The tab **Log** then has a line such as this one:

```text
Lucky Coin had an error when it started: NullReferenceException: Null method for com.yourname.luckycoin
```

“Null method” means that the game has no method with the name you gave to `AccessTools.Method`. [Open the game’s code](./the-game.md) again and look for its new name.

</div>

# How the game works

<div class="for-advanced">

All logic is in `BHLegacy_Data/Managed/Assembly-UnityScript.dll`. The code belongs to Mika Mobile, so don’t put decompiled parts into your repository.

</div>

<div class="for-middle">

A page to look things up. `Database:save` means: the method `save` in the class `Database`. You can [hook into](./change-the-game.md) methods, and [read and change](./change-the-game.md#get-at-everything-else) fields. What isn’t here, you [find with ILSpy](./change-the-game.md#find-method).

</div>

<div class="for-beginners">

This page is for looking things up. You don’t have to read all of it: come back when you want to change something and need its name.

- A **class** is a part of the game’s code, such as everything about the character.
- A **method** is something the game does, such as “level up”. You can [run your own code](./change-the-game.md) before or after it.
- A **field** is a value the game keeps, such as your gold. You can [read and change it](./change-the-game.md#get-at-everything-else).

A name like `Database:save` means: the method `save` in the class `Database`. What isn’t here, you [find with ILSpy](./change-the-game.md#_1-find-the-place).

</div>


## The important classes

| Class | What it does |
| :--- | :--- |
| `Database` | Everything about the character: items, stats, gold, quests, shops. Also saves and loads. |
| `MotherBrain_Ground` | Runs a level: the hero, fights, clicks |
| `MotherBrain_Map` | The map, and also the inventory and shops |
| `MotherBrain_FileIO` | The list of characters and the character customizer |
| `Target` | Everybody in a level who can be fought or talked to |

## Useful places to hook in

How to use them is in [Change what the game does](./change-the-game.md).

| Method | When it runs |
| :--- | :--- |
| `Database:Awake` | Once at the start. The library adds things here. |
| `Database:calculateDerivedStats` | After every change of stats or equipment. Starts from scratch each time. |
| `Database:randomizeMerchant` | After a shop has got new goods |
| `Database:save`, `Database:load` | With the number of the character. 0 is the blank one for new games. |
| `MotherBrain_Ground:loadEnvironment` | A level is there, but not yet the hero |
| `MotherBrain_Ground:gainXP`, `gainGold` | The hero gets experience or gold |
| `MotherBrain_Ground:levelUp` | The hero has a new level |
| `Target:takeDamage` | Somebody is hit |

## Items

`Database.items` is the list of all items. How many you own is in the item itself.

<div class="for-beginners for-middle">

You set these fields when you [change](./examples.md#change-an-item) or [add](./examples.md#add-a-weapon) an item, for example `item.Field("armor").SetValue(12);`. `armor`, `weaponPower` and `quantity` are whole numbers.

</div>


| Field | Meaning |
| :--- | :--- |
| `itemName`, `description` | What the player reads. The font only has English letters. |
| `itemType` | `sword`, `axe`, `mace`, `dagger`, `fist`, `sword2`, `axe2`, `mace2`, `staff`, `bow`, `shield`, `lightArmor`, `heavyArmor`, `trinket` |
| `icon`, `inGameModel` | Paths the game loads. Armor also has `_female` and `_helm` models. |
| `armor`, `weaponPower` | Its strength |
| `priceTier` | `tier1` to `tier10` |
| `prereqs` | What it needs: `LVL`, `STR`, `DEX`, `INT`, `SKL`, `END`, `CHA` |
| `mods` | Its bonuses, each with `modType` and `modPower` |
| `quantity` | How many the player owns |
| `notOnMerchants` | Never sold by the game itself |

The bonuses: `spellpower`, `meleeCrit`, `spellCrit`, `meleeCritMult`, `spellCritMult`, `moveSpeed`, `lifeSteal`, `cooldownReduction`, `armor`, `health`, `bonusGold`, `bonusXP`, `dodge`, `regen`, `fireD`, `iceD`, `lightningD`, `holyD`, `unholyD`, `poisonD`, `cooldownSpeed`, `noCooldown`, `weaponPower`, `attackSpeed`. `bonusGold` and `bonusXP` are parts of the normal amount, so `0.2` is 20% more.

Worn items are numbers in that list: `primaryWeapon`, `offhand`, `playerArmor`, `trinket1` and `trinket2`. `-1` means nothing.

## Places

`Database.zones.zones` are the pins on the map, and each has its `entrances`. An entrance has a `Name`, a `levelName` with a `doorName`, a `level`, and conditions from quests (`questLink`, `questHide`). `Database.activeZone` says where the hero is now.

Some levels to use for places of your own:

| `levelName` | What it is |
| :--- | :--- |
| `random_road`, `random_clearing`, `random_clearing2` | A cottage at a road, moonlit clearings |
| `random_cave` to `random_cave4` | Caves |
| `eston`, `capital`, `tutorialzone` | Towns: Eston, the Capital, Dunshire |
| `goblincave`, `banditcamp`, `witchforest` | Goblins, bandits, the Gobwood |
| `spiderqueen`, `wyrmlair`, `frostgiants` | Bosses |
| `Arena` | The Colosseum |

## Saves

A save is one line of text, in the Windows registry (on Linux in Proton’s `user.reg`). The game counts items, heads and places by their position. **Never make these lists longer yourself:** the game can’t load such a save without your mod. The [library](./library.md) takes care of this.

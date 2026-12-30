# How the game works

Everything a mod can change is somewhere in the game’s code. To read it, open `BHLegacy_Data/Managed/Assembly-UnityScript.dll` with [ILSpy](https://github.com/icsharpcode/ILSpy). Keep what you find there to yourself: the code belongs to Mika Mobile, so don’t put it into your repository.

## The important classes

| Class | What it does |
| :--- | :--- |
| `Database` | Everything about the character: items, stats, gold, quests, shops. Also saves and loads. |
| `MotherBrain_Ground` | Runs a level: the hero, fights, clicks |
| `MotherBrain_Map` | The map, and also the inventory and shops |
| `MotherBrain_FileIO` | The list of characters and the character customizer |
| `Target` | Everybody in a level who can be fought or talked to |

## Useful places to hook in

A hook runs your code before or after a method of the game. The [Basic template](./templates.md#basic) shows how.

| Method | When it runs |
| :--- | :--- |
| `Database:Awake` | Once at the start. The library adds things here. |
| `Database:calculateDerivedStats` | After every change of stats or equipment. Starts from scratch each time. |
| `Database:randomizeMerchant` | After a shop has got new goods |
| `Database:save`, `Database:load` | With the number of the character. 0 is the blank one for new games. |
| `MotherBrain_Ground:loadEnvironment` | A level is there, but not yet the hero |
| `Target:takeDamage` | Somebody is hit |

## Items

`Database.items` is the list of all items. How many you own is in the item itself.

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

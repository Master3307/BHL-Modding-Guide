using System;
using BattleheartMods;
using BepInEx;
using HarmonyLib;
using UnityEngine;

/// <summary>Adds a trinket with its own picture, and sells it in every shop.</summary>
[BepInPlugin(Guid, "Item Template", "0.1.0")]
[BepInDependency(Library.Guid)]
public class ItemPlugin : BaseUnityPlugin
{
    private const string Guid = "com.example.item", Coin = "lucky-coin", Picture = Guid + "/coin";

    private void Awake()
    {
        // The coin is a copy of one of the game's items. Only what you set here is different.
        Library.AddItem(Guid, Coin, "Jeweled Armlet", item =>
        {
            item.Field("itemName").SetValue("Lucky Coin");
            item.Field("description").SetValue("It always lands on its edge. (+20% gold)");
            item.Field("icon").SetValue(Picture);
            item.Field("prereqs").SetValue(Activator.CreateInstance(item.Field("prereqs").GetValueType())); // everyone can wear it
            Bonus(item.Field("mods"), "bonusGold", .2f);
        });
        Library.AddFile(Guid, Picture, LoadPicture);

        var harmony = new Harmony(Info.Metadata.GUID);
        harmony.Patch(AccessTools.Method("Database:randomizeMerchant"), postfix: new HarmonyMethod(typeof(ItemPlugin), nameof(AfterStock)));
    }

    // The names of all bonuses are in docs/2-the-game.md.
    private static void Bonus(Traverse mods, string name, float power)
    {
        var type = mods.GetValueType().GetElementType();
        var mod = Activator.CreateInstance(type);
        AccessTools.Field(type, "modType").SetValue(mod, Enum.Parse(AccessTools.Field(type, "modType").FieldType, name));
        AccessTools.Field(type, "modPower").SetValue(mod, power);
        var all = Array.CreateInstance(type, 1);
        all.SetValue(mod, 0);
        mods.SetValue(all);
    }

    // coin.png is inside the .dll, see the .csproj.
    private static Texture2D LoadPicture()
    {
        using (var stream = typeof(ItemPlugin).Assembly.GetManifestResourceStream("coin.png"))
        {
            var data = new byte[stream.Length];
            stream.Read(data, 0, data.Length);
            // DontUnloadUnusedAsset: the game throws away pictures that no level uses.
            var picture = new Texture2D(2, 2, TextureFormat.RGBA32, true) { hideFlags = HideFlags.DontUnloadUnusedAsset };
            picture.LoadImage(data);
            return picture;
        }
    }

    /// <summary>Runs after the game has filled a shop. Its stock is one number per item.</summary>
    public static void AfterStock(object __instance, int whichMerchant)
    {
        var coin = Library.ItemNumber(Guid, Coin);
        if (coin < 0) return; // something went wrong, and the library has already told the player
        var shops = (Array)Traverse.Create(__instance).Field("merchants").Field("merchants").GetValue();
        Traverse.Create(shops.GetValue(whichMerchant)).Field("inventory").GetValue<int[]>()[coin] = 1;
    }
}

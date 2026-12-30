using System;
using BattleheartMods;
using BepInEx;
using HarmonyLib;

/// <summary>Adds a place to the first town on the map. It leads to a level that the game only uses for ambushes.</summary>
[BepInPlugin(Guid, "Place Template", "0.1.0")]
[BepInDependency(Library.Guid)]
public class PlacePlugin : BaseUnityPlugin
{
    private const string Guid = "com.example.place";

    private void Awake()
    {
        Library.AddPlace(Guid, "old-road", "Eston", place =>
        {
            place.Field("Name").SetValue("Old Road");
            place.Field("levelName").SetValue("random_road"); // other levels are in docs/2-the-game.md
            place.Field("doorName").SetValue("Exit_Main"); // where the hero comes in
            place.Field("level").SetValue(3); // how strong the enemies are, also shown on the map
            place.Field("random").SetValue(false);
            // The first place in Eston may have conditions. This one is always open.
            foreach (var condition in new[] { "questLink", "questHide" })
                place.Field(condition).SetValue(Array.CreateInstance(AccessTools.TypeByName("QuestRequirement"), 0));
        });
    }
}

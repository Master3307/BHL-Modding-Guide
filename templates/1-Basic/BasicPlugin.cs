using BepInEx;
using BepInEx.Configuration;
using HarmonyLib;

/// <summary>The smallest useful mod: one setting, and one change to something the game does.</summary>
[BepInPlugin(Guid, "Basic Template", "0.1.0")]
public class BasicPlugin : BaseUnityPlugin
{
    // Tells your mod apart from all others. Change it once at the start and then never again.
    private const string Guid = "com.example.basic";

    private static ConfigEntry<float> speed;

    // BepInEx calls this while the game starts.
    private void Awake()
    {
        speed = Config.Bind("Walking", "Speed", 1.3f, new ConfigDescription("How fast you walk. 1 is normal.", new AcceptableValueRange<float>(1, 3)));

        // "Type:Method" finds the game's code by name, so building needs no files from the game.
        var harmony = new Harmony(Info.Metadata.GUID);
        harmony.Patch(AccessTools.Method("Database:calculateDerivedStats"), postfix: new HarmonyMethod(typeof(BasicPlugin), nameof(AfterStats)));
        Logger.LogInfo("Ready");
    }

    /// <summary>
    /// Runs each time the game has worked out the hero's stats. Three underscores and a name give you a field of
    /// the game's object, and "ref" lets you change it. The game starts from scratch each time, so nothing adds up.
    /// </summary>
    public static void AfterStats(ref float ___playerSpeed)
    {
        ___playerSpeed *= speed.Value;
    }
}

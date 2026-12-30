using BattleheartMods;
using BepInEx;
using BepInEx.Configuration;
using HarmonyLib;
using UnityEngine;

/// <summary>Opens a window that looks like the game's own, with a key.</summary>
[BepInPlugin("com.example.window", "Window Template", "0.1.0")]
[BepInDependency(Library.Guid)]
public class WindowPlugin : BaseUnityPlugin
{
    private ConfigEntry<KeyCode> key;

    private void Awake()
    {
        key = Config.Bind("General", "Key", KeyCode.F10, "Opens and closes the window.");
    }

    private void Update()
    {
        if (Input.GetKeyDown(key.Value)) OpenMenu();
    }

    /// <summary>The mod manager's "Open" button calls a method with this name.</summary>
    public void OpenMenu()
    {
        if (Panel.Playing()) Panel.Toggle<ExampleWindow>();
    }
}

/// <summary>
/// The window is 720 high on every screen. The black part goes from 56 to 520, the paper is below.
/// The game stands still while it is open.
/// </summary>
public class ExampleWindow : Panel
{
    private static readonly string[] Colours = { "Red", "Blue", "Green" };

    private int tab, scroll, chosen = -1;
    private bool on;

    private void Start()
    {
        Title = "Example";
    }

    protected override void Draw()
    {
        for (var i = 0; i < Colours.Length; i++)
            if (Tab(new Rect(170 + i * 154, 4, 150, 36), Colours[i], i, i == tab)) tab = i;

        // Twenty rows, of which only some fit: the wheel and the bar work by themselves.
        Rows(new Rect(30, 64, 440, 450), 20, 56, ref scroll, (i, row) =>
        {
            if (Button(new Rect(row.x, row.y, row.width, 48), "Row " + (i + 1), i == chosen)) chosen = i;
        });

        if (Button(new Rect(500, 64, 300, 60), on ? "On" : "Off", on)) on = !on;
        if (Button(new Rect(500, 134, 300, 60), "+10 gold"))
        {
            var gold = Traverse.Create(Game("Database")).Field("gold");
            gold.SetValue(gold.GetValue<int>() + 10);
        }
        Button(new Rect(500, 204, 300, 60), "Not possible now", enabled: false);

        Write(new Rect(40, 548, Width - 80, 140), chosen < 0 ? "Click a row." : "You chose row " + (chosen + 1) + ".", 26, Ink, TextAnchor.MiddleLeft, true);
    }
}

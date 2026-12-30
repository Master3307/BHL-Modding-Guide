# Your first mod

At the end of this page, your hero walks faster, and you have made a mod.

## What you need

- The Steam version of the game (Windows, or Linux and Steam Deck with Proton)
- [BepInEx 5](https://github.com/BepInEx/BepInEx/releases) in the **32-bit** version (`win_x86`), also on Linux
- The [.NET SDK](https://dotnet.microsoft.com/download). It turns code into a mod.
- Any code editor, such as [Visual Studio Code](https://code.visualstudio.com)

A word you don’t know? Look it up in [Words explained](./words.md).

## Install BepInEx

1. In Steam, right-click the game and choose **Manage → Browse local files**.
2. Unpack BepInEx there, so that `winhttp.dll` is next to `BHLegacy.exe`.
3. **Linux and Steam Deck only:** right-click the game, choose **Properties → General** and set these launch options:

   ```
   WINEDLLOVERRIDES="winhttp=n,b" %command%
   ```

4. Start the game once and quit. There is now a file `BepInEx/LogOutput.log`.

## Build your first mod

1. Get the templates: open [the guide on GitHub](https://github.com/Master3307/BHL-Modding-Guide), click **Code → Download ZIP** and unpack it.
2. Copy the folder `templates/1-Basic` to a place of your own.
3. Open `BasicPlugin.cs` and change the GUID, for example to `com.yourname.fastwalking`. You [make it up yourself](./publishing#guid), and it tells your mod apart from all others.
4. Open a terminal in that folder and build the mod:

   ```sh
   dotnet build -c Release
   ```

5. Copy the mod’s `.dll` from `bin/Release/net35` to `BepInEx/plugins` in the game folder.
6. Start the game. The hero walks faster, and the log has the line `Ready`.

The setting is in `BepInEx/config`, in a file with your GUID as its name. With the [mod manager](https://github.com/Master3307/BHL-Mod-Manager) you change it inside the game.

The other templates also need the [library](./library.md): put `BHLLibrary.dll` into a folder `lib` next to the `.csproj` to build, and into `BepInEx/plugins` to play.

## What next?

- Copy another [template](./templates.md): an item, a window or a place.
- See [how the game works](./the-game.md) to find what you want to change.

## Good to know

- Mods are written in C#. If you are new to it, Microsoft has a [free course](https://dotnet.microsoft.com/learn/csharp).
- The game runs on **Unity 2018.2** with the old **.NET 3.5**. Newer language features work, newer classes don’t: there is no `ValueTuple`, `Task` or `HttpClient`.
- `JsonUtility` leaves out lists of your own classes, because it doesn’t know types from mods.
- Get the game’s types by name with `AccessTools` and `Traverse`, as the templates do. Then your project needs no files from the game, and you can share all of it.

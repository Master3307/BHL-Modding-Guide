# Getting started

## What you need

- The Steam version of the game (Windows, or Linux and Steam Deck with Proton)
- [BepInEx 5](https://github.com/BepInEx/BepInEx/releases) in the **32-bit** version (`win_x86`), also on Linux
- The [.NET SDK](https://dotnet.microsoft.com/download)
- Any code editor

## Install BepInEx

1. In Steam, right-click the game and choose **Manage → Browse local files**.
2. Unpack BepInEx there, so that `winhttp.dll` is next to `BHLegacy.exe`.
3. **Linux and Steam Deck only:** right-click the game, choose **Properties → General** and set these launch options:

   ```
   WINEDLLOVERRIDES="winhttp=n,b" %command%
   ```

4. Start the game once and quit. There is now a file `BepInEx/LogOutput.log`.

## Build your first mod

1. Copy the folder [`templates/1-Basic`](../templates/1-Basic) to a place of your own.
2. Change the GUID in `BasicPlugin.cs`, for example to `com.yourname.fastwalking`.
3. Build it:

   ```sh
   dotnet build -c Release
   ```

4. Copy the mod's `.dll` from `bin/Release/net35` to `BepInEx/plugins` in the game folder.
5. Start the game. The hero walks faster, and the log has the line `Ready`.

The setting is in `BepInEx/config`, in a file with your GUID as its name. With the [mod manager](https://github.com/Master3307/BHL-Mod-Manager) you change it inside the game.

The other templates also need the [library](3-the-library.md): put `BHLLibrary.dll` into a folder `lib` next to the `.csproj` to build, and into `BepInEx/plugins` to play.

## Good to know

- The game runs on **Unity 2018.2** with the old **.NET 3.5**. Newer language features work, newer classes don't: there is no `ValueTuple`, `Task` or `HttpClient`.
- `JsonUtility` leaves out lists of your own classes, because it doesn't know types from mods.
- Get the game's types by name with `AccessTools` and `Traverse`, as the templates do. Then your project needs no files from the game, and you can share all of it.

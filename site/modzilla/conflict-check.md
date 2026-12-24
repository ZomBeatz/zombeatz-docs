---
description: "Every problem Zom's Modzilla's conflict check reports, what it means, and how to fix it."
---

# The conflict check

Each profile is checked by itself whenever it changes, and the profile shows how many problems it found, on one line above its mods: **Show details** opens them. **Check again** runs it on demand. Most problems come with a button that fixes them.

## What it looks for

| It says | What it means | What to do |
|---|---|---|
| **Files more than one mod has** | Two mods put the same file in the game. The later one in the profile wins. Files that are exactly the same aren't counted. | Usually fine (patches are meant to win). Move a mod down to make it win, or add a load order rule. |
| **Needs a mod that isn't here** | Nexus Mods lists a requirement the profile doesn't have, or has switched off. | **Get** downloads it, **Switch on** turns it on. With **Handle requirements** on, the profile adds and sorts these by itself. |
| **Plugin missing a master** | A Bethesda plugin (.esp, .esm, .esl) needs another plugin that isn't there. The game crashes at start. | Get the mod with that plugin, or switch off the one that needs it. |
| **Plugin before its master** | A plugin loads before a plugin it needs. | Move it after, or **Sort plugins (LOOT)**. |
| **Packed a folder too deep** | The mod's files would land somewhere the game won't look (a mod wrapped in an extra folder). | The app shows where they'd go and where they should go; fix it by reinstalling with the right folder, or ask the author. |
| **Has an installer, and its options haven't been chosen** | The mod comes with choices to make, and none of its files are where the game looks until you do. | **Choose options**, or **Use the collection's options** in a profile made from a collection. |
| **Comes in versions or parts to pick from** | The download has several folders to choose between ("00 Core", "Option A"), with no installer. | Its page says which to use. Unpack that folder, and add it with **Add mod** › your own file. |
| **Has no files, or an empty or damaged file** | The mod was deleted from the library, or its download or unpacking went wrong. | **Get** it again. |
| **Won't load with your game** | A script extender plugin (.dll) in Skyrim Special Edition, Fallout 4 or Starfield says itself that it's made for another version of the game. | **Get** an update, or switch it off. |
| **The script extender or Address Library is for another version** | SKSE, F4SE or SFSE, or the Address Library file, doesn't match the game's version. Usual right after a game update. | Get the one made for your version. |
| **Too many plugins** | Skyrim Special Edition and Fallout 4 load 254 full plugins and 4,096 light ones, Starfield 253 full ones, and the older games 255 in all. The game's own count too. | Switch some off, or use light (ESL) versions. The check warns when you get close. |
| **What a Stardew Valley mod needs** | Its manifest asks for another mod, or a newer SMAPI or game, that isn't here. SMAPI would skip it. | **Switch on** or **Add to profile** when you have it; otherwise its page says where to get it. |
| **The same mod is in twice** | Two copies of one Stardew Valley mod. SMAPI skips both. | Switch one off, or delete the copy in the game's Mods folder. |
| **Needs a loader** | Mods need SKSE, SMAPI, BepInEx, RED4ext or another loader that isn't in the game or the profile. | **Get** it, or see [Game tools](./game-tools#loaders). |
| **Needs a launch option** | Under Proton, a loader that comes as a DLL (winmm, version, dxgi, dwmapi…) won't load without telling Wine to use it. | Copy the launch options the check gives into Steam › the game › Properties › Launch options. |
| **May not work with this version of the game** | A mod that runs code (a DLL, scripts) is older than the game's last update. | Look on its page for an update. If the game crashes, switch it off first. |
| **Has programs in it** | A mod includes .exe files or scripts. Rarely needed; worth a look. | Look inside it; switch it off if you don't trust it. |
| **Mods not downloaded** | The profile lists mods that aren't in the library. | **Get** them. |
| **The game has an older version of this profile** | You changed the profile after its mods last went in. | **Put mods in without starting** (or Play) brings the game up to date. |

## What the game said

After a game started with the profile, the check also shows what the mod loaders logged (SKSE, F4SE, BepInEx, MelonLoader, SMAPI, UE4SS, Cyber Engine Tweaks, RED4ext and more) and names the mods their errors point to. See [When a game won't start](./troubleshooting).

## After a crash

For Skyrim and Fallout 4, the check reads the newest log from a crash logger: Crash Logger, Trainwreck, Buffout 4 or .NET Script Framework. You need one of them in the profile; without it, the game leaves nothing to read. It lists up to three mods whose files the log names, the likeliest first, and what each was doing.

It's a good guess, not proof: the mod on the trace is sometimes only the one that ran into another's problem. **Test without…** is the way to find out.

## When mods go in

Each time a profile goes into the game, every file is looked at again once it's there. A file that isn't is put in a second time, and if that fails too, Play stops and names it. The usual reasons are a full or read-only drive.

## Trying a fix

**Test without…** switches off the mods the game's logs point to and puts the rest in, ready to try. Switch them back on any time. **Find the problem mod** goes further: it switches half the mods off at a time until it finds the one breaking the game.

## Copying the report

**Copy** puts the whole check in your clipboard as text, for asking for help on a forum or a mod's page.

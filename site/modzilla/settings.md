---
description: "Every setting in Zom's Modzilla and what it does, from accounts and storage to how the app looks, with a search to find one by name."
---

# Settings

Settings has nine sections, listed on the left (on a narrow window, pick one from the list, then **All settings** to go back).

**Search settings** at the top finds any setting by its name or a related word: "dark mode", "battery", "uninstall". Pick a result to go to it. Press <kbd>/</kbd> or <kbd>Ctrl</kbd> <kbd>F</kbd> to jump to the search, or <kbd>Ctrl</kbd> <kbd>K</kbd> to find a setting from any page.

## Accounts

| Setting | Does |
|---|---|
| **Nexus Mods** | Your API key (see [Connecting Nexus Mods](./nexus-account)): **Check again**, **Replace key…** and **Remove key** |
| **Website download buttons** | Lets the website's **Mod manager download** buttons send files here |
| **Request saver** | [Browse](./browse) waits for a click before it asks Nexus Mods for anything |
| **Keep the key in my desktop keyring** | In KDE Wallet or GNOME Keyring instead of a file only you can read |
| **mod.io key**, **CurseForge key** | Let Browse show those stores ([more](./browse#gamebanana-mod-io-and-curseforge)) |

## Downloads

| Setting | Does |
|---|---|
| **How files download** | **Match my account**, **One at a time**, or **Several at once** ([Downloads](./downloads#one-at-a-time-or-several-at-once)) |
| **Downloads at once** | 1 to 8 |
| **Speed limit** | The most all downloads together may use |
| **Another speed limit for some hours** | A second limit for part of the day |
| **Download hours** | Only start downloads between these hours |
| **While a game is running** | Carry on, hold new downloads, or pause them |
| **On battery** | New downloads wait below a charge |
| **Unfinished downloads at start** | Carry on, or keep them paused |
| **Try again by itself** | Retry a dropped connection up to 3 times |
| **Keep trying later** | And again after 5 minutes, 30 minutes and 2 hours |
| **Check downloads** | Compare each file with Nexus Mods' copy (one request each) |
| **Unpack downloads** | Unpack zip, 7z and rar files when they finish |
| **Keep archives after unpacking** | Keep the original file too |
| **Unpack on the charger** | On battery, leave unpacking for later |

## Storage

**Library folder**: where mods are kept, and how much room its drive has.

**For each game**:

- **Linked** or **Copied**: mods go into games as hard links, which take no extra space. But a tool that changes files in the game folder changes your library's copy too. **Copied** avoids that, and uses space on the game's drive.
- **Move…** keeps one game's mods in another folder, like on the game's own drive. **Back to the library** undoes it.

**Backup**: **Save a backup…** and **Restore…** ([Data and backups](./data-and-backups#app-backups)).

**Save snapshots before playing**: copies a game's saves each time you press Play ([Saves](./saves)).

## Appearance

**Theme** (**Match my computer**, **Light** or **Dark**), **Size** (100% usual on a desktop, 120% in Steam Deck mode), and **Adult mods** (show, blur their pictures, or hide them from Browse).

## General

- **Start with my computer** and **Open in the tray**.
- **What the Activity page notes**: games played, updates found, and so on.
- **Getting started**: show the first checklist again.

## Steam Deck

**Steam Deck mode** (bigger buttons and controller hints: **Automatic**, **On** or **Off**), **Add to Steam**, the **Steam Deck setup**, and tips. See [Steam Deck](./steam-deck).

## AI help

Optional: see [AI help](./ai-help).

## Troubleshooting

- **This computer**: what's missing (tray, notifications, rar support, Protontricks…), with the command to install it on your Linux. **Show what's ready** lists the rest.
- **Log**: the app's own log, and the folder it's in.
- **Report for getting help**: **Save a report…** makes one file to share when asking for help: versions, this computer, settings, games, profiles and downloads, never your keys.
- **Before uninstalling**: takes every game's mods out, so each game is back to how it came.

## About and updates

Which version you have, and whether it's the newest. **Check for updates** asks GitHub straight away. When a new version is out, the AppImage offers **Update now** here (and on the banner at the top), then **Restart now**. Nothing is installed until you press it.

**Look for updates every day**: a daily check of GitHub's releases.

The guide, the Discord and reporting on GitHub are here too.

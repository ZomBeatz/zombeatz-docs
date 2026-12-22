---
description: "Installing, updating and uninstalling Zom's Modzilla on Ubuntu, Fedora, Arch, the Steam Deck and other Linux systems."
---

# Installing and updating

Zom's Modzilla is one file to download for your Linux. Nothing else has to be installed first.

## Which file

Open the [latest release](https://github.com/ZomBeatz/zoms-modzilla/releases/latest) and look under **Assets** at the bottom:

| Your system | File | How to install |
|---|---|---|
| **Ubuntu, Linux Mint, Pop!_OS, Debian, Zorin** | `Zom.s.Modzilla_(version)_amd64.deb` | Double-click it: your software installer opens it. Press **Install**. |
| **Fedora, Nobara, openSUSE** | `Zom.s.Modzilla-(version)-1.x86_64.rpm` | Double-click it and press **Install**. |
| **Steam Deck, Arch, CachyOS, Manjaro, Bazzite, anything else** | `Zom.s.Modzilla_(version)_amd64.AppImage` | Right-click it › **Properties** › **Permissions** › allow running it as a program, then double-click it. |

From a terminal it's `sudo apt install ./Zom.s.Modzilla_*.deb`, `sudo dnf install ./Zom.s.Modzilla-*.rpm` (`sudo zypper install` on openSUSE), or `chmod +x Zom.s.Modzilla_*.AppImage`. (GitHub writes the apostrophe in "Zom's" as a dot.)

The `.deb` and `.rpm` add Zom's Modzilla to your app menu. The AppImage runs from wherever you keep it: put it in a folder like `~/Applications` so it doesn't get deleted with your downloads.

## On a Steam Deck

1. Switch to **Desktop Mode** (Steam button › Power › Switch to Desktop).
2. Download the AppImage with the browser, make it runnable as above, and open it.
3. The first-run setup offers **Add to Steam**, so it shows up in Game Mode with its artwork. See [Steam Deck](./steam-deck).

## The first start

*Getting started* at the top of the app walks through four steps: [connect your Nexus Mods account](./nexus-account), let the website's download buttons open the app, find your games, and get your first mod. **Settings › Troubleshooting** checks what's set up and gives the exact command for anything missing on your Linux.

### Optional extras

The app runs without these. Each one adds something, and **Settings › Troubleshooting** says which you have:

| For | Arch-based | Ubuntu, Debian, Mint | Fedora | openSUSE |
|---|---|---|---|---|
| A tray icon (keep downloading with the window closed) | `libayatana-appindicator` | `libayatana-appindicator3-1` | `libayatana-appindicator-gtk3` | `libayatana-appindicator3-1` |
| Notifications | `libnotify` | `libnotify-bin` | `libnotify` | `libnotify-tools` |
| Unpacking `.rar` mods (zip and 7z always work) | `libarchive` | `libarchive-tools` | `bsdtar` | `bsdtar` |
| Windows parts in Proton prefixes | `protontricks` | `protontricks` | `protontricks` | `protontricks` |

On a Steam Deck, Protontricks comes from **Discover** in Desktop Mode.

## Updating

Zom's Modzilla checks GitHub once a day and shows a banner when a newer version is out (you can turn that off in **Settings › About and updates**). The **AppImage** updates itself: press **Update now** on the banner or in **Settings › About and updates** (where **Check for updates** looks straight away), then **Restart now**, or it starts the new version next time. From 0.0.5 and older, download the new AppImage once and replace the old one. For a `.deb` or `.rpm`, download the new file and install it over the old one. Your mods, profiles, settings and download list all stay.

## Uninstalling

Uninstall it like any other app: from your software center or package manager, or by deleting the AppImage.

**Before uninstalling**, take each game's mods out (**Settings › Troubleshooting › Before uninstalling**), so every game goes back to how it came. Uninstalling keeps your mods and settings; to remove them too, delete the folders listed in [Data and backups](./data-and-backups).

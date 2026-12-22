---
description: "How to install, update and uninstall Zomello on Windows, Linux, Android, iPhone and iPad, and how to try it in your browser first."
---
# Installing and updating

## Windows 10 and 11

1. Download `Zomello_(version)_x64-setup.exe` from the [latest release](https://github.com/ZomBeatz/Zomello/releases/latest) (under **Assets**).
2. Open it. If Windows says **"Windows protected your PC"**, click **More info > Run anyway**. (The installer isn't signed with a paid certificate yet; it's built by GitHub straight from the public code.)
3. It installs for your user only, so no administrator password is needed, and adds Zomello to the Start menu.

**Update:** download and run the newer installer; your boards stay. **Uninstall:** Windows Settings > Apps > Zomello > Uninstall. Your boards stay in `%APPDATA%\com.zombeatz.zomello` unless you delete that folder.

### Portable (no installing)

Download `Zomello_(version)_x64-portable.zip`, unzip it anywhere (a USB stick works) and open **Zomello.exe**. Nothing is installed: while the **Zomello Data** folder sits next to Zomello.exe, your boards, attached files, backups and settings all stay in that folder and nothing is left on the computer. Move or copy the two together. It needs the Microsoft Edge WebView2 Runtime, which Windows 10 and 11 already have. New in version 0.6.1.

The same works on Linux and Mac: make a folder named **Zomello Data** next to the `.AppImage` or next to **Zomello.app**, and Zomello keeps everything in it.

## Mac

Download `Zomello_(version)_universal.dmg` from the [latest release](https://github.com/ZomBeatz/Zomello/releases/latest), open it and drag **Zomello** to **Applications**. One app for Apple silicon and Intel Macs, macOS 11 or newer. If the Mac says it can't check the app, open it once with right-click > **Open**. A Mac App Store version is on its way.

## Linux

Pick one from the [latest release](https://github.com/ZomBeatz/Zomello/releases/latest):

| File | For | How |
|---|---|---|
| `.deb` | Ubuntu, Linux Mint, Debian, Pop!_OS | Open it with your software installer, or `sudo apt install ./Zomello_*.deb` |
| `.rpm` | Fedora, openSUSE | Open it with your software installer, or `sudo dnf install ./Zomello-*.rpm` |
| `.AppImage` | Any Linux | Right-click > Properties > allow running as a program (or `chmod +x Zomello_*.AppImage`), then open it |

**Update:** install the newer package the same way (an AppImage: replace the old file). **Spell check:** install a dictionary such as `hunspell-en_us` if mistakes aren't underlined.

## Android

**From the release (now):**

1. On the phone, download `Zomello.apk` from the [latest release](https://github.com/ZomBeatz/Zomello/releases/latest).
2. Open it. Android asks to allow installs from your browser or Files app: allow it, then tap **Install**.

**From Google Play:** coming soon.

**Without Google (for F-Droid users):** the same release has `Zomello-fdroid-arm64.apk`, built without Google's Firebase. It can't show notifications from a Zomello Server while Zomello is closed; everything else is the same. It's for 64-bit phones, which is nearly every phone from the last several years. To get updates without checking yourself, add it to [Obtainium](https://obtainium.imranr.dev/) with the link `https://github.com/ZomBeatz/Zomello` and the APK filter `fdroid`. New in version 0.7.3.

**Update:** install the newer APK over the old one; your boards stay. (A copy from Google Play can't be updated with an APK, or the other way around; move your boards to your computer before switching.)

## iPhone and iPad

Get Zomello free from the [App Store](https://apps.apple.com/app/zomello/id6826080954). Updates come through the App Store too.

## Zomello Server

- **On your own computer or NAS**, with Docker or without: [Setting up a Zomello Server](./server).
- **On a hosting service**, if you don't have a computer that stays on: [Run it on Railway](./railway). Railway charges for hosting.

## Try it first

The [online demo](https://zombeatz.github.io/Zomello/) runs in your browser with example boards. Changes stay in your browser only; **Reset demo** starts over.

## Before uninstalling a phone or tablet app

Everything on the phone is deleted with the app. Move boards to your computer first ([Moving boards between devices](./moving-boards)) or save them as [board files](./board-files).

---
description: "Every setting in Zom's HaRM, in the same groups as the app: features, appearance, locking, phones, AI Assist, data, shortcuts and About."
---

# Settings

Every option under **Settings** in HaRM, in the same order as the app, plus the control panel's settings. A server's own settings (address, port, backups kept) are on [Server settings](./server-settings).

![Settings](/img/harm/settings.webp)

## Features

Turn whole parts of HaRM on or off, for everyone using this HaRM. New in version 0.3.7.

- **Run your gear**: **Online checks** (Status, the uptime report and alerts), **Services**, **Admin over SSH** (Maintenance, Docker, Actions, Run on machines, and a device's terminal, files and screen), **Virtual machines**, and **Networks and discovery**.
- **Keep track of your gear**: **Racks and places** (with cables), **Spare parts** (Components), **PC builder** (with the parts library), and **Prices and warranty**.
- Three quick choices fill in the ticks for you: **Everything**, **Monitoring and admin** (no spare parts, racks, PC builds or prices) and **Inventory** (no online checks, services or SSH).

A feature that's off leaves the menu, Home, **+ New**, search and the help, and its background work stops: online checks, machine checks or the watch for new devices. Nothing is deleted. Turn it back on, or press **Turn it on** on its page, and everything is where you left it. The setup guide asks the same question on its first step.

## Appearance

- **Match my computer** (or **Match my phone**, **Match my tablet**): light or dark, following the device's own setting. This is the default.
- **Light** and **Dark**: always that look.

The choice is kept on each device, so your phone and computer can differ. The light look:

![HaRM in the light look](/img/harm/home-light.webp)

**Find a setting…** at the top of the page shows only the settings that mention what you type.

### Reading and comfort

Kept on each device too, so a phone and a wall screen can differ. New in version 0.3.2.

- **Text size**: **Normal**, **Large** or **Larger**. Everything grows, like zooming in, which phones' installed apps can't do otherwise.
- **Spacing**: **Comfortable**, or **Compact** to fit more rows of a table on the screen.
- **Dates**: `2026-11-20`, `Nov 20, 2026` (in your language), `20/11/2026` or `11/20/2026`.
- **Clock**: like your device, `1:30 PM` or `13:30`.
- **Lengths**: **Millimetres** or **Inches**, for rack depth and PC part sizes. Fan and radiator sizes stay in mm, as they're sold.
- **Motion**: like your device, or **Less motion** to stop animated logos and fades.
- **Contrast**: **High** makes lines, secondary text and the keyboard focus easier to see.
- **Notes and tasks**: newest or oldest first, and **Tuck finished tasks away** (a **Show finished** button brings them back).
- **Sound when something goes offline**: two short notes (and a buzz on phones) while the Status page is open.

### Menu

Untick pages you don't use (PC builder, Discover…) to shorten the sidebar on that device. They still open from search and links; Settings always stays.

### Wall display

**Use this computer as a wall display** turns a screen into a status board: it opens on Status without the menu and bars, fills the screen at the first tap, and doesn't lock itself while it shows. It still needs unlocking after the HaRM server restarts and after **Sign in again after** (a week suits a wall screen). **Leave wall display** is in the corner of the Status page.

### On every device

- **Currency**: how prices and values are shown, US dollars at first. Amounts already saved aren't converted.
- **Name of this HaRM**: shown on the lock screen, in the menu and in the browser tab, to tell more than one HaRM apart.
- **New parts start in** and **New devices start in**: a room and holder for things added from **+ New** or a list (not when adding them into a device, rack or room).
- **Start on**: the page HaRM opens on: **Home**, **Status**, **Devices**, **Tasks & notes**, **Racks & storage**, or **Where I left off** (on that device). A wall display might start on Status.

## Locking and security

- **Locking**: **Lock when not used for** 5 minutes to 8 hours (30 minutes at first), or **Only when I lock it**; and **Sign in again after** 4 hours to a week (12 hours at first), even while in use. It always locks when the HaRM server restarts. **Lock now** locks it straight away. New in version 0.3.2: before, only a server setting could change these.
- **Master password > Change password…**: a new master password. Saved logins are kept, and every other device is signed out.
- **Two-factor authentication > Set up 2FA**: unlocking also asks for a 6-digit code from an authenticator app (Aegis, 2FAS, Bitwarden, 1Password, Google Authenticator and others). **Turn off 2FA** asks for the master password.
- **Recovery code > New recovery code…**: makes a new code after asking for the master password. The old one stops working at once.
- **Terminal and screen in HaRM**: on at first. Turn it off to hide **⌨ Terminal in HaRM**, **📁 Files** and **🖥 Screen in HaRM** from **🔌 Connect** and refuse new ones. See [Connecting to your machines](./connect).
- **HaRM's SSH key**: **🗝 Make a key**, then **🗝 Add to my machines…** puts it on every machine with a saved SSH login (or add it to one with **🔌 Connect**). **⟳ New key…** replaces it (and can swap it on your machines) and **Delete…** removes it. See [HaRM's SSH key](./connect#harm-s-ssh-key).

How it all protects your logins: [Security and privacy](./security).

## Phones & tablets

- **Phone app > How to connect a phone…**: the QR codes and steps for each kind of phone. See [Phones and tablets](./phones-and-tablets).
- **Install on this device**: shows on browsers that can install HaRM as an app right away.
- **Certificate**: downloads `harm-ca.crt`, for devices that need to trust HaRM.
- **Camera and scanning**: whether this connection is secure (the camera needs it), whether live camera scanning, server-side barcode reading and text recognition are available, and the address this device uses.

## Status and actions

- **Check**: how often HaRM checks which devices answer, from **Every minute** to **Every hour**, or **Never (only when I press Check now)**. Every 5 minutes at first. While the Status page is open, it checks every minute anyway.
- **Alerts**: a message by ntfy, email or a webhook when a device or service stops answering, when it's back, and when a certificate runs out soon, with optional **quiet hours**. **Set up alerts…** chooses how and when; **Send a test** checks it works, and the list under it shows the last alerts sent. See [Alerts](./alerts).
- **Maintenance**: **Write what HaRM does in the device's notes** (on at first), **Check machines in the background** and how often, when a Proxmox VM's newest backup counts as late, **Also read Proxmox in the background**, and **Remind me about passwords not changed in** (3 months to 2 years, or never). See [Maintenance](./maintenance).
- **New devices on the network**: **Watch for new devices…** picks the networks to scan, how often, and whether to alert; **Scan now** scans straight away. See [New devices on the network](./new-devices).
- **Actions** opens your saved one-click commands.

To leave one device out of the checks, edit it and untick **Check if it's online**; to keep checking it without alerts, untick **Send alerts about it**. See [Status](./status) and [Actions](./actions). New in version 0.3.2.

## AI Assist

- **Use AI features**: on unless you turn it off. Untick it and every AI button disappears (from **+ New**, Components, racks, locations and Help), and HaRM refuses AI requests. The settings below are kept for if you turn it back on. New in version 0.3.2.
- **AI service**: Claude (Anthropic), ChatGPT (OpenAI), Gemini (Google), or **Other / local** for any OpenAI-compatible service such as Ollama, LM Studio or OpenRouter. Off until you pick one.
- **API key**: your own key for that service, kept encrypted in your vault. **Remove saved key** deletes it.
- **Model**: which model to use. Leave it blank for the recommended one; it must be able to see images.
- **Service address**: for **Other / local** only, for example `http://localhost:11434/v1` for Ollama.
- **Let it search the web for prices and specs**: the AI looks up what parts cost new and what they sell for now.

Photos go only to the service you pick, and logins are never sent. Without a service, AI Assist still works by copy and paste with any AI app. See [AI Assist](./ai-assist).

## Data & backups

- **Backups**: every backup, with **Restore…** next to each, where they're kept, and how many to keep: the last 7, 14, 30 or 90 days (14 at first). **Back up now** makes today's again, and **Restore from a file…** takes one you kept somewhere else. See [Restoring a backup](./data-and-backups#restoring-a-backup).
- **Copy to a second place**: **Choose a folder…** on another disk (a NAS share or USB drive) and how many copies to keep; **Copy now** copies straight away. See [Data and backups](./data-and-backups#copying-backups-to-a-second-place). New in version 0.3.2.
- **Download backup (.db)**: the whole database in one file. Logins stay encrypted inside.
- **Export CSV**: a spreadsheet of each list. The logins file has names and usernames only, never passwords.

More in [Data and backups](./data-and-backups) and [Export and share](./export-and-share).

## Shortcuts (computers only)

The keyboard shortcuts, the same as on [Keyboard shortcuts](./keyboard). Phones and tablets don't show this group.

## About

![Settings > About](/img/harm/settings-about.webp)

- The version of HaRM, and its license (MIT, free and open source).
- **See the code** opens the project on GitHub. **What's new in** your version shows its changes inside HaRM (new in version 0.3.7).
- **Report a bug or get help**: **Join the Discord**, **Report a bug** and **Request a feature** open the ZomBeatz Discord (bugs and ideas in #harm-feedback, chat in #harm-chat). **Report on GitHub** opens a new issue with your version filled in, and **Email us** starts an email. The card shows your HaRM version and how it runs (Docker, Windows or Linux), with **Copy**. Nothing personal is sent. See [Contact and feedback](./contact).
- **Check for new versions**: off until you say yes (Home asks once). HaRM then asks GitHub about twice a day, says here whether you have the newest version, and shows a note on **Home** when a newer one is out, with [**Update now**](./installing#updating) and **What's new**. **Check now** asks straight away. Nothing else is sent. New in version 0.3.2; the question on Home and Check now are new in 0.3.7.
- **Read the guide** opens this guide, and **Setup guide** runs the first-time guide again.

## The control panel (computer only)

The desktop app's own settings: **Let phones and other devices connect**, **Use HTTPS**, **Port**, **Start HaRM when I log in**, **Keep running in the tray when this window is closed** and **Tell me when a new version is out**. See [The desktop app](./desktop-app#settings).

## Related

- [Server settings](./server-settings): settings for a server, in docker-compose.yml
- [Security and privacy](./security): what the locking settings protect
- [Keyboard shortcuts](./keyboard): the full list
- [The desktop app](./desktop-app): the control panel on your computer

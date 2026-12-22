---
description: "The Zom's HaRM desktop app: start, stop and update the server, see its addresses, set up phones, fix the certificate, and keep it running in the tray."
---

# The desktop app

The desktop app (the control panel) starts, stops and updates HaRM, shows the addresses to use, and helps connect phones. HaRM itself runs in your browser; the control panel just looks after the server.

![The control panel while HaRM is running](/img/harm/desktop-app.webp)

## Starting and stopping

- **Start**, **Stop** and **Restart** control the server. While it runs, the panel shows how long it's been up (for example *Up 3d 4h 17m 09s*), whether it uses HTTPS, and whether it's shared on your network.
- **Open HaRM** opens it in your browser.
- Closing the window keeps HaRM running in the **system tray**. Right-click the tray icon to open HaRM, start or stop it, check for updates, or quit. Quitting asks whether to stop the server too.
- Opening the app again brings the same window forward. After an update from the browser, a bar offers to reload the panel (the server keeps running). On Windows, it restarts by itself.

![Before starting: only the settings that matter are shown](/img/harm/desktop-app-stopped.webp)

## Updating

New in version 0.3.8.

**Check for updates**, at the top next to the version you have, asks GitHub straight away. It works while the server is stopped too. When a newer version is out, a card shows:

![A newer version in the control panel](/img/harm/desktop-app-update.webp)

- **What's new**: that version's changes.
- **Update now**: downloads the new version, checks it, saves a copy of your database and installs it. If the server was running, it restarts on the new version: HaRM is away for about a minute, and then you unlock it as usual. The panel opens again and says **Updated to** the new version.

With a `.deb` or `.rpm`, your computer asks for its own password to install the package. If something doesn't check out, the panel says why and keeps the version you have.

**A copy run from its source code** (a git folder on Linux) updates here too. The panel moves the folder to the exact code the release was built from, after trying it first. If you changed HaRM's own files or added commits, it leaves everything as it is and says so.

If a newer version is installed but the server still runs the old one, the panel says to press **Restart**.

## Where to open it

Once running, the panel lists **This computer** (`https://localhost:8077`) and, when shared, the address for phones, each with **Copy**.

If the computer's IP address changes and the certificate doesn't cover it, the panel says so and offers **Fix certificate**. HaRM re-issues the certificate from the same authority, so phones that already trust HaRM keep trusting it.

## Settings

| Setting | What it does |
|---|---|
| **Let phones and other devices connect** | Shares HaRM on your network. Off means only this computer can use it. |
| **Use HTTPS** | Needed for phones (camera, installing the app). |
| **Port** | 8077 unless another program uses it. |
| **Start HaRM when I log in** | Starts the server in the tray when you sign in to your computer. |
| **Keep running in the tray when this window is closed** | Closing the window hides it instead of quitting. |
| **Tell me when a new version is out** | Asks GitHub when the panel opens and twice a day after that. The tray icon tells you once for each version. The same setting as **Check for new versions** in HaRM's [Settings > About](./settings#about). It appears after HaRM's first start. New in version 0.3.8. |

Changes to sharing, HTTPS or the port take effect after **Restart**.

## Looks

The control panel follows your computer's light or dark setting, with the same colors as HaRM itself. New in version 0.3.2.

## Bringing in an older HaRM's data

Versions before 0.3.2 kept data next to the app. Until the installed app has data of its own, the panel shows **Used HaRM before?** with **Bring in data from an older HaRM…**: pick the old HaRM folder, and its devices, logins, certificates and backups are copied into the [data folder](./data-and-backups#where-your-data-is). The old folder isn't changed.

## Phone setup

**Phone setup** opens a step-by-step guide with QR codes and a checklist that follows your phone's progress. See [Phones and tablets](./phones-and-tablets).

## Server log

**Server log** at the bottom shows what the server is doing. If HaRM won't start, the reason is there.

## Related

- [Installing and updating](./installing): installing, the first start, and every way to update
- [Phones and tablets](./phones-and-tablets): Phone setup, step by step
- [Troubleshooting](./troubleshooting#starting-harm): when it won't start

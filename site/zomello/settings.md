---
description: "Everything in Settings (bottom of the menu), section by section. The buttons at the top jump to each section."
---
# Settings

Everything in **Settings** (bottom of the menu), section by section. The buttons at the top jump to each section.

![Settings](/img/zomello/settings.webp)

## Appearance

| Setting | Choices |
|---|---|
| **Language** | Same as this device, or one you pick. The globe at the top of Settings brings you here. **Add or translate…** adds a [language file](./languages). New in version 0.6.2 |
| **Theme** | System (follows your device), Light, Dark |
| **Accent** | The color of buttons and highlights: Zomello blue or any other color |
| **Density** | Compact, Normal, Comfortable |
| **Week starts on** | Sunday or Monday (calendars and "this week") |
| **New boards open in** | Board, List, Calendar or Timeline view |
| **Side menu** | Show or hide the **Focus timer** and the **Archive** in the side menu, to make room. A running countdown still shows, and the Archive is also under **Data & backups**. New in version 0.6.1 |
| **Side menu spacing** | **Compact** leaves less space between rows and sections. **Smallest** also turns Home, My Day and the rest into one row of icons, so more boards fit |

Each board also has its own look: [Customizing a board](./customize-board).

## Features

Choose how much Zomello shows, so it can start simple and grow with you. Pick a starting point, then turn single groups on or off:

| Preset | What's there |
|---|---|
| **Simple** | Boards, buckets and cards, checklists, labels, people, due dates, reminders, the calendar, My Day and search |
| **Standard** | Simple, plus Planning extras, Linking tasks, More views and Board looks |
| **Everything** | Every group below |

| Group | What it adds |
|---|---|
| **Planning extras** | Start dates and repeating tasks (also "every monday" typed in a title) |
| **Linking tasks** | Sub-tasks, tasks that block each other, related tasks |
| **More views** | List, Timeline and Charts (Board and Calendar are always there) |
| **Board looks** | Backgrounds, card covers and per-bucket card display |
| **Time tracking** | The timer, focus countdowns, estimates and tracked time |
| **Custom fields** | Your own fields on cards |
| **Bucket automation** | [Bucket rules](./buckets#bucket-rules) and work-in-progress limits |
| **Board chat** | The chat of boards that have one, on a Zomello Server. On in every preset. See [Chat and inbox](./chat) |
| **Sprints** | Plan work a week or two at a time. Off until you turn it on. See [Sprints](./sprints) |
| **AI tools** | Work orders and [AI tools](./ai-tools) |

The groups are sorted under **Planning your work**, **Your boards and cards** and **Other people and AI**. If you use a preset, **Did you know?** on Home now and then mentions a group that's switched off, with a button to turn it on.

**Turning a group off never deletes anything.** It hides the buttons and menu items that start it. A card that already uses a hidden feature (a start date, a repeat, a custom field) still shows it, so you can change it or take it off. **Time tracking** goes further: with it off, tracked time is hidden on every card, in My Tasks and in Charts (a timer that's still running stays until you stop it). The time is kept. Turning a group back on brings everything back.

New installs ask in the welcome guide: Standard on computers, Simple on phones and tablets. If you've used Zomello before this setting existed, everything stays on.

## Accessibility

See [Accessibility](./accessibility): zoom, high contrast, reduce motion, strong focus outline, larger click targets, readable spacing, underline links, and **Mouse wheel scrolls boards sideways** (turn it off and the wheel only scrolls up and down; Shift and the wheel still go sideways). The wheel setting is new in version 0.7.6.

## People

The people you can assign cards to. **Me** is you: it decides what's on Home and in My Tasks, and which reminders are yours. Click a name to rename it everywhere; the × removes it; **Add a person…** adds one.

## Notifications

- **Notifications** on or off.
- **Also while Zomello is closed** (on a [Zomello Server](./server-people)): get them on this device even when Zomello isn't open. See [below](#while-zomello-is-closed).
- **Daily summary** of late and due-today tasks, at a time you choose.
- **Send a test notification** to check they show up.

**Basic** (the usual) is one choice of what notifies you, on a [Zomello Server](./server-people):

| Choice | What notifies you |
|---|---|
| **Everything** | All of it, every chat message too |
| **What's for you** | Cards given to you, mentions and replies, comments on cards you follow, requests and invitations. Moves and new due dates on cards you follow wait in the inbox |
| **Only reminders** | Card reminders, the daily summary and focus countdowns. The rest waits in the [inbox](./chat#inbox) |

**Advanced** gives each kind its own choice: **Notify**, **Inbox only** (no notification) or **Off** (not even in the inbox). Card reminders, the daily summary, focus countdowns and new versions of the desktop app are there too, so you can turn just one off. Advanced also has:

- **Chats:** each board's chat on its own: every message, mentions and replies, or nothing. The bell at the top of a chat does the same.
- **Quiet hours:** no notifications between two times, for example 22:00 to 07:00. Card reminders and the daily summary still come; everything else waits in the inbox or the chat.

Switching back to Basic keeps your Advanced choices for next time. While you're using Zomello, news from other people shows as a note at the bottom instead of a notification. New in version 0.7.1.

### While Zomello is closed

On a Zomello Server, messages, mentions, cards given to you and the rest can arrive even while Zomello is closed, on each device you turn it on for:

- **Browsers** (Chrome, Edge, Firefox, Safari): a little after you open Zomello, it asks once whether you want them, with a **Turn on** button. Or tick **Also while Zomello is closed, in this browser**. The browser then asks to allow notifications. The server needs an https address for this.
- **Android, iPhone and iPad apps:** coming in an update after 0.7.2; until then they say they can't get them yet. Once they can, it's on by itself once you allow notifications. Untick **Also while Zomello is closed, on this device** to stop them.
- **The desktop app** shows them while it runs. To keep it running with the window closed, turn on **Settings > Desktop app > Keep running in the tray**.

They follow your choices above (Basic or Advanced, each chat's bell and quiet hours) and come in your language. Tap one to open the card or chat. **Send a test notification** goes through the server, so it also checks this part.

Phones and tablets only take notifications signed by the app's maker, so theirs go through a small relay run by ZomBeatz Media. Each one is locked with that phone's own key: the relay can't read it, and keeps nothing. Browsers get them straight from the server. The server's admins can turn the relay off ([Admin page](./server-people#the-admin-page-admins-only)). New in version 0.7.1.

## Adding tasks

- **Read repeats in titles:** end a new task's title with how often ("every monday", "monthly on the 1st") and Zomello sets its Repeat. On unless you turn it off. Dates and times in titles are always read. See [typing dates and repeats in the title](./home-and-search#quick-add). New in version 0.5.4.

## Templates

Your card templates: rename or delete them. See [Templates](./templates).

## Servers

- **Zomello Servers:** add one by address, or **Find servers on this network**. Each opens in its own window on a computer, or under its own heading in the phone app's menu. See [Zomello Server](./server).
- **Boards on your computer** (phone and tablet apps): connect to your computer, scan its QR code, and **Let my other devices see this phone's boards**. See [Your computer's boards on your phone](./phone-and-computer).
- **Back up this phone's boards on my computer** (phone and tablet apps), optionally with private boards locked by a password. See [Device backups](./device-backups).

## Desktop app (computer only)

- **Keep running in the tray when I close the window:** phones stay connected and reminders keep coming.
- **Start Zomello when I log in:** it starts quietly in the tray. (Installed from the Microsoft Store: turn it on in Windows Settings > Apps > Startup.)

## Phones & tablets (computer only)

Let your phones and tablets use this computer's boards: turn it on, allow it through the firewall, install the certificate on each device, pair devices, and manage paired devices. Step by step: [Your computer's boards on your phone](./phone-and-computer). **Device backups** lists the copies your phones and tablets asked this computer to keep: see [Device backups](./device-backups).

## Data & backups

- Where your data is stored.
- **Open the Archive** (archived boards, buckets and cards), also when it's hidden from the side menu.
- **Export JSON**, **Restore from Zomello JSON**, **Import a board**, **Clean up unused files**.
- **Automatic backups** with **Restore**.

See [Data and backups](./data-and-backups).

## About and Shortcuts

The version you're running, and (on a computer) every keyboard shortcut.

**Tell me when there's a new version** (the Windows, Linux and Mac downloads, and a Zomello Server's admins): Zomello checks GitHub once a day and tells you when a new version is out. On the Windows installer, the AppImage and the Mac download (from 0.7.13), Zomello downloads the new version from GitHub by itself, checks it's really from ZomBeatz Media, and installs it when you quit Zomello; **Restart now** installs it right away. Untick **Download new versions by themselves and install them when I quit Zomello** to decide each time with **Update now**. The note and this page show what the new version brings. The .deb, .rpm and portable Windows copies get a link straight to their new file instead. **Skip this version** stops it mentioning that one. Nothing about you or your boards is sent; GitHub sees your internet address, like any website. It's on unless you turn it off: you're asked when you first set up Zomello (or in the "New in Zomello" note after updating), and you can untick it here any time. Copies from an app store get their updates from the store instead. New in version 0.7.0.

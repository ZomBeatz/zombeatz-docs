---
description: "Where Zom's HaRM keeps your data, its daily backups, downloading and restoring a backup, and moving HaRM to another computer."
---

# Data and backups

Where HaRM keeps your data, how it backs itself up, and how to restore a backup or move to another computer. On a server, see also [Backups, recovery and security](./server-backups).

## Where your data is

Everything HaRM knows lives in one folder:

| HaRM installed with | Folder |
|---|---|
| The Windows installer | `%APPDATA%\com.zombeatz.zoms-harm` |
| The Linux `.deb`, `.rpm` or AppImage | `~/.local/share/com.zombeatz.zoms-harm` |
| Docker | `./data` next to `docker-compose.yml` |
| The Linux service, or from source | the `data` folder next to HaRM |

Inside it:

| | What it is |
|---|---|
| `harm.db` | The database: every place, device, part, network, note and (encrypted) login |
| `backups/` | The daily backups |
| `tls/` | HaRM's certificate authority and HTTPS certificate. Phones trust HaRM because of these. |
| `alerts.key` | The key for [alert](./alerts) passwords. Not in backups: after restoring on another computer, enter them again. |
| `logs/` | The server log the control panel shows |

The app itself is somewhere else, so updating or reinstalling never touches this folder.

## Automatic backups

HaRM saves a copy of the database every day in `backups/` and keeps the last 14. Keep 7, 30 or 90 instead in **Settings > Data & backups**, which also lists them.

- Each backup is opened and checked before it counts. A power cut or a full disk can't leave half a backup that looks like a good one.
- **Back up now** makes today's backup again, with everything in HaRM at that moment. Use it before a big change.
- If a backup doesn't work, **Home** says so under **Needs attention**, and so do your [alerts](./alerts) if they're on.

HaRM also keeps a backup from before the last update, and from before each restore (the last five). Your own files in the `backups` folder are never cleaned up.

::: info What's in a backup
Everything in the database, including your saved logins. They stay encrypted inside the backup and only open with your master password or recovery code, so a copied backup doesn't give them away.
:::

A backup on the same disk doesn't help if the disk dies. Have them copied to a second place, as described next.

## Copying backups to a second place

A backup on the same disk as HaRM doesn't help when that disk dies. **Settings > Data & backups > Copy to a second place** copies each day's backup to another disk as well. New in version 0.3.2.

1. Connect the other disk to the computer HaRM runs on: a USB drive, or a NAS share mounted as a drive or folder.
2. Press **Choose a folder…** and enter the folder's whole path, like `D:\HaRM backups` on Windows or `/mnt/nas/harm-backups` on Linux.
3. Choose how many copies to keep there: the last 7, 14, 30 or 90.
4. Press **Save**. HaRM copies the newest backup straight away, then once a day.

The card shows the last copy, or why it failed ("isn't there. Is the drive or share connected?"). **Copy now** makes a fresh backup and copies that. Logins stay encrypted in the copies, like in every backup; `alerts.key` isn't copied.

::: tip In Docker
The folder has to be inside the container. Add it under `volumes:` in `docker-compose.yml`, like `- /mnt/nas/harm-backups:/backup-copies`, run `docker compose up -d`, and pick `/backup-copies` in HaRM. The folder must be writable by the container's user (ID 10001).
:::

## Downloading a backup

**Settings > Data & backups > Download backup (.db)** saves the whole database to your Downloads, whenever you like. It's the same kind of file as the daily ones.

**Export CSV** in the same place gives spreadsheets of each list instead: devices, parts, racks, locations, networks, interfaces, services, cables and slots. The logins file has names and usernames only, never passwords. More ways to get data out: [Export and share](./export-and-share).

What HaRM looks after for you:

- Each copy is compared with the original, and a damaged copy is replaced.
- If the drive or share isn't connected, nothing is copied, even if its empty folder is still there. After two days without a copy, **Home** and your alerts say so.
- A folder on the same disk as HaRM works, but the card warns you: if that disk dies, the copies go with it.
- Each HaRM needs a folder of its own. HaRM refuses a folder that holds another HaRM's backups.

## Restoring a backup

New in version 0.3.9.

1. Open **Settings > Data & backups**. Press **Restore…** next to a backup, or **Restore from a file…** for one you kept somewhere else.
2. HaRM shows how many devices, logins, parts and so on are in the backup, next to what's in HaRM now.
3. Enter the master password the backup was made with. It's usually the one you use now. If the backup had 2FA on, enter a code too.
4. Press **Restore this backup**.

HaRM goes back to how it was at that moment, and other phones and tabs have to unlock again. A backup from an older version is upgraded on the way in. The second place you chose for copies stays as it is now.

**Changed your mind?** HaRM saves how it was first, as **Before a restore** in the same list. Restore that one to go back.

**Only have the recovery code?** Choose **Use the recovery code instead**. HaRM then asks you to choose a new master password with the same code.

### On a new computer

If the old computer died, all you need is a backup file (from the second place, or one you downloaded) and its master password or recovery code.

1. [Install HaRM](./installing) on the new computer and open it.
2. On the first screen, choose **Used HaRM before? Restore a backup** instead of making a master password.
3. Choose the file, enter its master password, and press **Restore this backup**.

A few things aren't in backups, and HaRM lists the ones you need to do again:

- Phones and tablets have to trust the new computer's certificate ([Phones and tablets](./phones-and-tablets)).
- [Alert](./alerts) passwords have to be entered again.
- [Background checks](./maintenance#background-checks) have to be turned on again for each machine.

To bring those along too, copy the whole data folder instead, if you still can: see [Moving to another computer](#moving-to-another-computer).

### If HaRM's database is damaged

A failing disk or a power cut can damage `harm.db`. HaRM still starts: it puts the damaged file aside in the data folder as `harm-damaged-….db`, and its first screen lists your newest backups. Press **Restore…** next to the first one, and check the disk.

### By hand

Before version 0.3.9, or if HaRM doesn't open at all:

1. Stop HaRM: **Stop** in the control panel (Docker: `docker compose stop`; service: `sudo systemctl stop zoms-harm`).
2. In the data folder, rename `harm.db` to `harm-old.db`. Delete `harm.db-wal` and `harm.db-shm` if they're there.
3. Copy the backup into the data folder and name it `harm.db`.
4. Start HaRM and unlock with the master password you had when the backup was made.

A backup from an older version is upgraded by itself when HaRM starts.

## Moving to another computer

1. Install HaRM on the new computer and open it, but don't press **Start**.
2. On the old computer, press **Stop**, then copy its whole data folder.
3. On the new computer, paste it over the new data folder (the table above says where).
4. Press **Start**. Your inventory, logins and master password come along, and so do the certificates, so phones keep trusting HaRM.
5. If the new computer has a different address, the control panel offers **Fix certificate**. On a server, update `HARM_CERT_NAMES`.

### From an older HaRM folder

Before version 0.3.2, HaRM kept its data in a `data` folder next to the app. The installed app's **Bring in data from an older HaRM…** button copies it over for you. See [Installing and updating](./installing#used-harm-before-version-0-3-2).

## Related

- [Installing and updating](./installing): updating keeps this folder as it is
- [Backups, recovery and security](./server-backups): the same for a server, plus recovery
- [Security and privacy](./security): how logins are protected inside the database
- [Export and share](./export-and-share): spreadsheets, text and sheets for other people

---
description: "What a Zomello Server stores and where, daily and manual backups, restoring, resetting passwords, and how accounts are kept safe."
---
# Server backups, recovery and security

## What's stored where

Everything is in the data folder (the `zomello-data` volume in Docker, `/data` inside the container):

| Path | What |
|---|---|
| `zomello.db` | Accounts, boards and cards (a SQLite database) |
| `attachments/` | Files attached to cards |
| `backups/` | A copy of the database every day; the last 14 are kept, all but the newest packed (`.db.gz`) to take less room |
| `tls/` | The server's own certificate, if `ZOMELLO_TLS` is `self` |
| `settings.env` | Settings (without Docker) |

## Backups

- **Daily, automatic:** a copy of the database lands in `backups/` every day. All but the newest are packed (`.db.gz`), which takes a fraction of the room.
- **Any time:** **Admin > Download a backup now**.
- **Everything, files included:** back up the whole data folder or volume. With Docker:

  ```bash
  docker run --rm -v zomello-data:/data -v "$PWD":/out alpine tar czf /out/zomello-data.tgz -C /data .
  ```

Keep a copy somewhere other than the server (another computer, a USB drive, a cloud drive).

## Restoring

1. Stop Zomello (`docker compose stop`, or stop the program).
2. Put the backup back:

   ```bash
   docker compose run --rm zomello restore zomello-2026-12-01.db.gz
   ```

   Without Docker: `zomello-server restore zomello-2026-12-01.db.gz`. Give a daily backup's name (run it without one to see the list) or the path of any backup, packed (`.db.gz`) or not. The database it replaces is kept in `backups/` as `zomello-before-restore-<date>.db`, so you can go back. It won't run while the server does.
3. Start Zomello again (`docker compose start`).

By hand works too: unpack a `.db.gz` (double-click it on a Mac, 7-Zip on Windows, `gunzip` on Linux), put it in the data folder as `zomello.db`, and remove `zomello.db-wal` and `zomello.db-shm` if they're there.

## Saving room

- **Big photos** are made smaller when they're attached: photos (JPEG and WebP) bigger than 2560 pixels are saved at that size, still sharp on any screen and often a quarter of the size or less. Other files are never changed. To keep photos exactly as they're sent (for printing, say), turn off **Admin > Storage > Make big photos smaller when they're attached**.
- **Files nothing uses** (from deleted cards, replaced profile pictures and the like) are removed 15 days after their last use, so any daily backup can still bring them back. **Admin > Storage** shows how many there are; **Remove them now** removes them right away (except ones sent in the last day, which may be about to be used).
- **The same file sent twice** is kept once.
- **Backups:** all but the newest are packed.
- **The database** gives back the room deleted things left, by itself.

**Admin > Storage** shows what takes how much room: pictures, videos, other files, the database, the backups, and how much room is left on the disk (not shown on Windows). New in version 0.7.1.

## Forgotten password or locked out

Run these on the server.

| Command | Does |
|---|---|
| `zomello-server reset-password <username>` | Sets a new password (asks for it), turns the account back on and signs it out everywhere |
| `zomello-server create-admin <username>` | Adds a new admin account |

With Docker, put `docker exec -it zomello` in front, e.g. `docker exec -it zomello zomello-server reset-password alex`.

## Security

- Passwords are stored as Argon2 hashes, never as plain text.
- The first (admin) account needs the setup code the server prints when it starts, so nobody else can claim a new server.
- Admins add people and reset passwords with sign-in links that work once, for a week, so passwords aren't sent around. Links and sign-ins are stored hashed.
- After 5 wrong passwords, that account waits a minute before the next try, and longer (up to 15 minutes) if it keeps happening. The answer never reveals whether a username exists.
- Sign-ins end after 60 days without use. Changing a password or turning an account off signs that account out everywhere. Everyone can see and sign out their devices in **Settings > Account**.
- No two people can have the same name, so nobody can pose as someone else to get at cards assigned to them.
- Requests from other websites are refused.
- Attached files can only be opened by people who can see them on a board. Knowing a file's address isn't enough: a board can't take in a file its editor can't open.
- Calendar feeds are only fetched from addresses saved on a board, only from the internet (not the server's own network), and only when the answer really is a calendar.
- Admins can see and manage every board on the server, so only make people admins you trust with everything.

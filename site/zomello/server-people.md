---
description: "How accounts, shared boards and the Admin page work once a Zomello Server is running."
---
# Zomello Server: people and sharing

How accounts, shared boards and the Admin page work once a [Zomello Server](./server) is running.

## Signing in

Open the server's address in a browser (or add it in **Settings > Servers** in the Zomello app). Sign in with the username and password an admin gave you. Change your password and display name in **Settings > Account**.

## Your own boards

Everyone has their own boards. Nobody else sees them unless you share them.

## Sharing a board

1. Open the board > **Share** (at the top of the board, or **⋯ > Share…**).
2. Type a person's **username**, pick what they can do, and invite them.
3. They see the invitation on their **Home** page and accept it.

What each person can do:

| Level | What they can do |
|---|---|
| **Can edit** | Add, change, move and complete anything on the board |
| **Check off** | Comment on any card. On cards assigned to them, set the status and tick checklist items |
| **View only** | See the board and its cards, change nothing |

The owner can change someone's level any time in **Share**. Someone with **Check off** or **View only** sees a small lock chip next to the board's name; if they change something they can't, it goes back and Zomello tells them why. These are the same levels as [People on this board](./people-at-home) at home. New in version 0.6.2.

Changes show up live for everyone. The faces of everyone on a board show at the top of it (on a wide enough screen); click them to see who's on it. A card's **Activity** says who made each change.

| The board's owner can | Others on the board can |
|---|---|
| Invite and remove people, and change what they can do | See who's on it (**People on this board…**) |
| Make someone else the owner | **Leave board** |
| Archive or delete the board | Whatever their level allows |

A small people icon in the menu marks boards that are shared.

## The Admin page (admins only)

**Admin** in the menu:

- **Server:** how many people, boards and cards, how much is stored, the version, and where the data lives. A database backup is kept every day (the last 14); **Download a backup now** gives you one.
- **People:** **Add a person** (Zomello suggests a password and gives you sign-in details to send), rename, make admin or remove admin rights, set a new password, turn an account off (signs them out everywhere) or back on, delete an account (their boards are handed to you).
- **Boards:** every board on the server. Change its owner, add or remove people, or delete it for everyone.

## Forgotten admin password

On the server: `docker exec -it zomello zomello-server reset-password <username>`. More in [Server backups, recovery and security](./server-backups).

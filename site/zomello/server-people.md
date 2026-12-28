---
description: "How accounts, shared boards and the Admin page work once a Zomello Server is running."
---
# Zomello Server: people and sharing

How accounts, shared boards and the Admin page work once a [Zomello Server](./server) is running.

## Signing in

Open the server's address in a browser (or add it in **Settings > Servers** in the Zomello app) and sign in. To get an account:

- **A sign-in link from an admin:** open it, pick a password, and you're in. Your username is shown on that page; you'll use it with your password on your other devices. The link works once, for a week.
- **A join link:** open it and make your own account (username, name and password).
- **A username and password** an admin set for you: sign in, then change the password in **Settings > Account**.

Forgot your password? Ask an admin for a new sign-in link.

The first time, you agree to the server's house rules. Change your password and display name in **Settings > Account**. Names are unique on a server (cards are assigned by name), so if yours is taken, add a last name or an initial.

### Your profile

In **Settings > Account** you can also:

- **Add a picture.** Pick a photo, then drag it and zoom until the part you want is in the circle, and choose **Use this picture**. It's saved small (256 pixels square), so it takes almost no room. **Remove** takes it away again.
- **Pick a color** for your initials, if you'd rather not have a picture. The first choice (no color) is the one Zomello picks from your name.
- **Write a line about you**, up to 160 letters, like what you do here.

Your picture shows wherever your initials did: on cards, in the chat and on the board. Click someone's picture or name in the chat, in a comment, in **Share** or in **Teams** to open their **profile card** with their picture, username and line. New in version 0.7.1.

### Where you're signed in

**Settings > Account > Where you're signed in** lists your devices (for example "Zomello app · Android" or "Chrome · Windows") and when each was last used. Sign out one you don't recognise with its **×**, or **Sign out everywhere else**, then change your password. Changing your password also signs out your other devices. New in version 0.7.1.

### Two-step sign-in

Turn on **Settings > Account > Two-step sign-in** and signing in asks for a six-digit code from an authenticator app after your password. Any app that makes these codes works, like Bitwarden, Aegis, 2FAS or Google Authenticator.

1. Choose **Turn on two-step sign-in** and type your password.
2. In your authenticator app, add an account and scan the QR code. If you can't scan it, type the key shown under **Can't scan it?**.
3. Type the code the app shows, then choose **Turn on**.
4. Save the eight **backup codes** somewhere safe, like your password manager. Each one signs you in once without your phone. They're only shown then; **New backup codes** makes a fresh set (the old ones stop working).

To turn it off, choose **Turn off** and type your password and a code. Lost your phone and your backup codes? Ask an admin to turn it off for you. New in version 0.7.7.

## Your own boards

Everyone has their own boards. Nobody else sees them unless you share them.

## Sharing a board

1. Open the board > **Share** (at the top of the board, or **⋯ > Share…**).
2. Type a person's **username**, pick what they can do, and invite them.
3. The invitation shows up in their **inbox** and on their **Home** page, with **Accept** and **Decline**. It leaves the inbox once they answer, or when you cancel it.

Someone who blocked you can't get your invitations. The owner can give the board to someone already on it (**Make owner** next to their name).

What each person can do:

| Level | What they can do |
|---|---|
| **Can edit** | Add, change, move and complete anything on the board |
| **Check off** | Comment on any card. On cards assigned to them, set the status and tick checklist items |
| **View only** | See the board and its cards, change nothing |

The owner can change someone's level any time in **Share**. Someone with **Check off** or **View only** sees a small lock chip next to the board's name; if they change something they can't, it goes back and Zomello tells them why. These are the same levels as [People on this board](./people-at-home) at home. New in version 0.6.2.

### Simple or Roles

The owner picks a style for each board in **Share > Permissions**:

- **Simple:** the three levels above. Good for most boards.
- **Roles:** make your own roles, each with a name and a color. Choose what each one can do, bucket by bucket: hide a bucket, only see it, work in it, or be in charge of it. A role can also let people invite others, delete chat messages, or only read the chat.

It starts with **Editor**, **Helper** and **Viewer**, which match the simple levels, so nobody's access changes when you switch. Roles higher in the list outrank the ones below: someone who can invite people can only give out lower roles. Going back to Simple isn't possible while someone has a role that hides a bucket; give them another role first.

New in version 0.7.0.

### Teams

A team is a group of people on the server. Share a board with a team and everyone in it is on the board. New in version 0.7.1.

1. Go to **Settings > Teams**, give the team a name and **Make a team**. You're its manager.
2. Add people by their username. They hear about it in their inbox.
3. Open a board > **Share**. Under **Teams**, pick the team and what its people can do, and **Share**.

- People who join the team get its boards; people who leave the team (or are taken off it) lose them.
- In **Share**, people who are there through a team say **through** and the team's name. To take one of them off the board, take them off the team, or take the team off the board. Picking a level for one of them gives them that level on their own, and then they stay even if they leave the team.
- Someone in two teams on the same board gets the better of the two levels. Someone you invited yourself keeps the level you gave them.
- A team's **managers** add and remove people, rename the team or delete it. A team always has at least one manager. Anyone can make a team, and the server's admins see every team.
- You can share a board with the teams you're in. Someone who blocked you can't be added to your teams.
- To leave a board you're on through a team, leave the team.

### Open to everyone on the server

The board's owner can open it to everyone on the server: **Share > Everyone on this server**, then pick what people who join can do. New in version 0.7.1.

Open boards are listed on everyone's **Home** page, under **Boards on this server**, each with a **Join** button. Turning it off again keeps the people already on the board. Nothing is open to the internet: people still need an account on the server. For people without an account, there's the [request form](#request-form).

## Public link

**Share > Public link** gives the board a read-only page anyone can open, no account needed. It shows the buckets and open cards, with their labels, dates, status and checklists. People, comments, files, the [board message](./boards#board-message) and the card history are never shown, and search engines are asked not to list it. Only the board's owner (or an admin) can turn it on. Turning it off stops the link; turning it on again makes a new one, so an old link that went too far stops working. New in version 0.7.2.

## Request form

**Share > Request form** (or **Request form…** in the board's ⋯ menu, new in version 0.7.6) gives the board a link where people without an account can ask for something. Each request becomes a card in the bucket you pick, and you get it in your inbox. They can't see the board. **New link** stops the old one from working. New in version 0.7.0.

**Questions, look and new cards** (the button under the link) shapes the form. New in version 0.7.1.

- **Questions:** the request itself (it becomes the card's title) is always asked. Choose whether to ask for a name (required, optional or not at all) and whether there's a box for details. Then add your own questions: a short answer, a paragraph, a choice list, checkboxes, a date, an email or a number. Each can be required, and the arrows change the order.
- **Answers on the card:** every answer is written in the card's description, as plain text. An answer can also fill in one of the board's [custom fields](./custom-fields): pick it under **Fills in**. A question with the same name as a field fills it in by itself.
- **Every new card gets:** labels, people it's assigned to (they hear about each new request too), a priority, and a due date (the same day, the next day, in a few days, a week, two weeks or a month).
- **Look:** a color for the page, and a logo (a PNG, JPEG, GIF or WebP picture). Without a logo, the page shows the board's icon.
- **Files:** let people attach up to 3 files, 10 MB each (less if the server takes less). They're kept on the card.
- **Change the wording:** your own words for the boxes, the button and the thank-you message. The page is in the language Zomello was in when you set it up.

If someone leaves out a required answer, the form comes back with what they typed still there. A form takes up to 30 requests an hour.

### Sending requests from another app

Another app or web page can send requests to the same form, so it doesn't need its own place to collect them. Any website may use these two addresses; they need no sign-in and show nothing the form page doesn't. New in version 0.7.9.

- **`GET /form/<token>/info`** gives the form's questions as JSON: `title`, `intro`, `name` (`required`, `optional` or `off`), `details` (true or false), `labels`, and `questions`, each with `id`, `label`, `type`, `required` and, for choices and checkboxes, `options`.
- **`POST /form/<token>/json`** with `Content-Type: application/json` sends one request: `{ "name": "…", "what": "…", "details": "…", "answers": { "<question id>": … } }`. A choice is the option's words (any case) or its number; checkboxes take a list. The answer is `{ "ok": true, "card": "<card id>" }`, or `{ "ok": false, "error": "…" }` with the same checks and the same 30-an-hour limit as the page.

**Sending a picture** (new in version 0.7.19): if the form has **Attach files** on, add `"picture"` to the JSON: one PNG, JPEG or WebP, as base64 text or a `data:` address. It lands on the card as a file, and counts toward the form's hourly limits. `/info` says whether the form takes one (`picture`, true or false) and how big it may be in MB (`pictureMb`, usually 2). If the form doesn't take pictures, or the picture is too big or another kind of file, the answer is an error and no card is made. Other files can only be sent from the page.

If the form is off or the link is wrong, both answer 404.

## Reporting and blocking

- **Report** a message, comment or person from its menu (**⋯**, or the flag on a comment). It goes to the server's admins with your name. The person isn't told.
- **Block** someone in the chat or in **Share**. You stop seeing their messages and comments, and they can't reach your inbox. Undo it in **Settings > Account**.

A Zomello Server is run by its own admins, not by ZomBeatz Media.

## Live changes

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
- **People:** **Add a person**: type their name and a username, and you get a **sign-in link** to send them (by text, email or chat). They pick their own password with it, so nobody has to send one around. The key button next to someone makes a new link when they've forgotten their password (their old one works until they use it), or lets you **Set a password yourself**. Also: rename, make admin or remove admin rights, turn an account off (signs them out everywhere) or back on, delete an account (their boards are handed to you), and **Turn off two-step sign-in** for someone who lost their phone and their backup codes (only when you're sure it's really them). Sign-in links are new in version 0.7.1.
- **Join link** (under People): lets people make their own account. Choose how many can use it. It works for 7 days, and you can turn it off any time.
- **Keeping it friendly:** open reports, the house rules everyone agrees to, and a word filter (English, plus your own words).
- **Storage:** what takes how much room, files nothing uses any more (with **Remove them now**), the free room on the disk, and whether big photos are made smaller when they're attached. See [Saving room](./server-backups#saving-room). New in version 0.7.1.
- **Boards:** every board on the server. Change its owner, add or remove people, or delete it for everyone.
- **Notifications while Zomello is closed:** how many browsers and phones get them, and whether phones' notifications go through ZomBeatz Media's relay (it can't read them; see [Settings](./settings#while-zomello-is-closed)). Turning it off stops notifications to phones and tablets; browsers still get them. New in version 0.7.1.

## Forgotten admin password

On the server: `docker exec -it zomello zomello-server reset-password <username>`. Lost the phone for your two-step sign-in as well? `docker exec -it zomello zomello-server turn-off-2fa <username>` turns it off. More in [Server backups, recovery and security](./server-backups).

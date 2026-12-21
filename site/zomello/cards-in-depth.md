---
description: "Everything a card can do: repeating tasks, reminders, checklists and sub-tasks, linked tasks, files and covers, notes, time tracking, focus and activity."
---
# Cards in depth

Everything a card can do beyond the basics. Open any card to follow along.

![A card with everything filled in](/img/zomello/card.webp)

## Repeating tasks

**Repeat** (in the card, or right-click > **Repeat**) makes a card come back:

- **Daily**, **Weekdays**, **Weekly**, **Every 2 weeks**, **Monthly**, **Yearly**, or **Custom…**
- Custom: **every N** days, weeks, months or years; for weekly, the **days of the week**; and optionally **until** a date.

When you complete a repeating card, Zomello makes the next one with the next due date (and start date, if it had one), so chores never fall off the board. The finished one stays under **Show completed**; the new one starts fresh: checklist unticked, no notes or tracked time, same title, description, labels, people and priority. Repeating stops after the **until** date. Cards show the rule when **Dates** is set to Details.

## Reminders and the daily summary

- **Reminder** (in the card) picks a date and time. Right-click > **Remind me** has shortcuts: **In 1 hour**, **In 3 hours**, **Tomorrow 9:00**, **Next Monday 9:00**.
- **Settings > Notifications > Daily summary** sends one notification a day (at the time you choose) listing what's late and due today.
- Notifications appear while Zomello is running. On a computer, turn on **Settings > Desktop app > Keep running in the tray** so they keep coming after you close the window. On a phone or tablet, they arrive even when the app is closed (from version 0.5.4; before that, only while it was open). The daily summary there counts your cards as they were when you last opened Zomello.
- **Done and Snooze:** on a phone or tablet, a card's reminder has **Done** (marks the card complete) and **Snooze 1 hour** buttons, and tapping the reminder opens its card. New in version 0.5.4.
- **Send a test notification** in Settings checks they work.

## Checklists and sub-tasks

![Checklist on a phone](/img/zomello/phone-card.webp){.phone}

- **Add an item…** then **Enter**. Keep typing to add more.
- **Drag** the dots on the left to reorder, or hover between two items and click **+** to insert one there.
- Each item can have **labels** (the tag icon).
- The card shows a count (2/5) and a progress bar; the board can also show the items themselves (see [Customizing a board](./customize-board)).

### Turn a step into its own task (sub-tasks)

Big steps deserve their own card:

- **Spin off into its own task** (the arrow on an item): pick a bucket, and the item becomes a new card. The item stays in the checklist, linked to it: ticking either one ticks both.
- **Link to an existing task** (the link icon on an item): the item now mirrors another card.
- **Add to a parent task** (under Linked tasks): makes this card a sub-task of another card.

Cards show **Sub-task** and **sub-task count** badges. Pointing at one highlights its parent or its sub-tasks on the board. Zomello stops you from making loops (a card can't end up inside itself).

## Linked tasks

**Link a task** connects two cards:

- **Related to:** just connected.
- **Blocks** / **Blocked by:** one has to finish first. See [Blocked cards](#blocked-cards).

Click a linked card to open it. A trail at the top shows the cards you came through; **Alt ←** goes back. Right-click > **Show related tasks** filters the board to a card and everything linked to it.

### See what a card is linked to

**Tap or click a link badge on a card** ("Blocks 2", "Blocked by…", the sub-task count or the parent's name) to open the **Linked** sheet. It lists everything the card is connected to, grouped into **Part of**, **Sub-tasks**, **Blocked by**, **Blocks** and **Related**, with each card's bucket, progress and due date. Tap one to open it. **Show on board** filters the board to the card and its links.

On a phone the sheet slides up from the bottom. On a computer, pointing at a card also outlines its linked cards on the board. The card menu has **Linked tasks…** too.

### Blocked cards

A card that's **Blocked by** an unfinished card:

- shows a red **Blocked by…** badge with the other card's name (or how many it's waiting on), and looks faded on the board;
- asks before you mark it complete: "Still blocked by … Mark it complete anyway?"

When the last card it waits on is completed, it goes back to normal, and Zomello says which card is no longer blocked. To find them all, use **Filter > Blocked** ([Filters](./filters)).

## Files, links and covers

- **Attach files** (or drag files from your file manager onto the open card). Files are **copied into Zomello**, so they keep working if you move or delete the original.
- **Paste a link** (a website or a file path) with an optional name. A file path can be copied in later with the copy button next to it.
- Pictures show a preview; click to see them big (**←** and **→** for the next one).
- **Read a file without downloading it:** click it. PDFs, Word, Excel and PowerPoint files, OpenDocument files, text, CSV, Markdown and JSON, zip files (to see what's in them), music and video open inside Zomello. **←** and **→** go through the card's files. **Open in app** opens it in the program for that kind of file, and **Download** saves a copy: to your Downloads folder on a computer, where you pick on Android, or with **Save to Files** on an iPhone or iPad. Formatting is kept simple: fonts, page layout and charts aren't shown, so open the file in its app for those. Files in a board's chat open the same way. New in version 0.7.1.
- **Programs stay closed:** a file or link that would run something (a program, script, installer or shortcut) is shown in its folder instead of opened, and links to network shares don't open, even if someone else added them. New in version 0.6.1.
- **Cover:** a color strip, or one of the card's pictures. Choose **Strip** (a band on top) or **Full card** (the picture fills the card).

## Comments

Comments are a running log on the card: type, then **Add comment** (or **Ctrl Enter**). Each one shows who wrote it (the name in **Settings > People**) and when. A comment you're typing is kept even if you close the card. Comments support the same formatting as the description, without styles or forms, and a picture from the web shows when you click it. Called Notes before version 0.6.1.

### Mention people and link cards

In a comment, type `@` to name a person, or `#` to link a card or board, and pick from the list. You can also paste a card's address from your browser.

- A link always shows the card's current name. Click it to open the card.
- Someone who can't open the card sees **Private card**, not its name.
- On a [Zomello Server](./chat), the person you mention gets it in their inbox.
- Each name or link is one bubble, already while you type. **Backspace** or **Delete** next to one removes all of it, and the arrow keys step over it. **Ctrl+Z** brings it back. New in version 0.7.1.
- In chat, a message that names you stands out, and your name in it is a brighter bubble. New in version 0.7.1.

New in version 0.7.0.

## Time tracking and focus

| Feature | How |
|---|---|
| **Timer** | **Start** in the card's Time section (or **T** while pointing at the card). One timer runs at a time and shows in the menu; **Pause** keeps the time so far |
| **Log time** | Type **1h30m** or **45m** and press Enter |
| **Estimate** | How long you think it takes, e.g. **6h**. The card and Charts compare tracked time against it |
| **Focus** | A countdown (10, 15, 25, 30 minutes or your own) that also tracks the time on this card |
| **Show log** | Every time entry, each one removable; **Reset** clears all |

## Moving a card

- **Move to board** (in the card or its menu) moves it, with its checklist, notes and files, to another board's bucket. **Copy to board** in the menu leaves the card where it is and puts a copy there. Both work on all selected cards (see [Copying and pasting cards](./copy-paste-cards)).
- **Move to bucket** in the menu, or just drag it.
- **Duplicate** makes a copy next to it.

## Activity

**Activity** at the bottom of the card lists every change: moves, progress, dates, priority, people, renames and archiving, with when they happened. Changes made by a [bucket rule](./buckets#bucket-rules) say so, and name the bucket. On a board more than one person works on (a [shared server board](./server-people) or a board [shared with people at home](./people-at-home)), each change also says who made it. New in version 0.6.2.

## Hide what you don't use

Point at a part of the card window you never use on this board (for example Time & focus on a shopping list) and click the eye by its name: it's hidden on every card of the board. **Undo** shows right away, and **Customize > Card details window** brings it back (**Show or hide parts of cards**, under Move to board, opens that list; it's the way on phones). Nothing is deleted. New in version 0.7.1.

To hide time tracking everywhere, turn **Time tracking** off in [Settings > Features](./settings). Tracked time is kept and comes back when you turn it on.

## Related

- [Custom fields](./custom-fields)
- [Templates](./templates)
- [Keyboard shortcuts](./keyboard)

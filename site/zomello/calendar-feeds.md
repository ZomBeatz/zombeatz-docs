---
description: "Show your calendar's events next to your cards in a board's Calendar view: appointments, school dates, shifts. Events are read-only; Zomello never changes…"
---
# Calendar feeds

Show your calendar's events next to your cards in a board's **Calendar** view: appointments, school dates, shifts. Events are read-only; Zomello never changes your calendar.

## Get your calendar's link

You need the calendar's private iCal (ICS) address:

| Calendar | Where to find it |
|---|---|
| **Google Calendar** | On a computer: Settings > click your calendar on the left > **Integrate calendar** > **Secret address in iCal format** |
| **Outlook / Microsoft 365** | Settings > Calendar > **Shared calendars** > Publish a calendar > copy the **ICS** link |
| **Apple iCloud** | Calendar app: right-click the calendar > **Share Calendar** > tick **Public Calendar** > copy the link (it starts with `webcal://`) |

::: warning Keep it private
These links let anyone who has them see the calendar. Zomello only keeps it on the board, and leaves it out of board files you send to others.
:::

On a Zomello Server, the server fetches the calendar, and only from the internet: an address on the server's own network (like a calendar on your NAS) needs `ZOMELLO_LOCAL_CALENDARS=on` in the [server settings](./server-settings).

## Add it to a board

1. Open the board > **Customize** > **Calendars**.
2. Give it a name (for example "Family"), paste the link, and press **Enter** or click **Add calendar**.
3. Pick a color. Untick **Show this calendar's events** to hide it for a while, or remove it with the trash.

## What you see

- Events appear in the board's **Calendar** view in the calendar's color, alongside cards due that day.
- They refresh every 15 minutes. The refresh button next to the month fetches them right away.
- Add several calendars to one board, or different calendars to different boards.

## Your Zomello dates in your calendar app

The other way around: your dated cards in Google Calendar, Outlook or Apple Calendar.

- **A calendar file:** a board's menu > **Save dates as a calendar file…**, or **Settings > Data & backups > Calendar file (.ics)** for every board (private boards are left out; save one from its own menu if you want it). Import it in your calendar app (Google Calendar: **Settings > Import & export**). It's a snapshot: export again after changes.
- **A calendar link that stays up to date** (Zomello Server): **Settings > Account > Your dates in your calendar app > Make my calendar link**. Subscribe to it (Google Calendar: **Other calendars > + > From URL**; Outlook: **Add calendar > Subscribe from web**; Apple Calendar: the link opens it). Google and Outlook fetch it from the internet, so the server must be reachable from outside your home network, for example with your own domain. Anyone with the link sees those cards: keep it to yourself, and **Make a new link** if it gets out.

Both leave out completed and archived cards. New in version 0.5.4.

## Related

- [Views](./views)
- [Customizing a board](./customize-board)

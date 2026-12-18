---
description: "Access keys and the Zomello Server API: let another app or an AI helper use some of your boards, with only the permissions you pick."
---
# Zomello Server: access keys and the API

An access key lets another app, or an AI helper, use some of your boards on a [Zomello Server](./server). For example, it can send feedback from another app into a bucket, read cards for a report, or do work on cards for you. New in version 0.7.9.

## Making a key

**Settings > Access keys > New key.**

1. **Name:** the app that will use it, like Echelon or Claude. It shows on cards the key makes, like "Pat (Echelon)".
2. **Boards:** tick each board the key may use. For each one, pick:
   - **Buckets:** all of them, or only some. Cards in other buckets don't exist as far as the key can tell.
   - **Permissions:** start from a preset, then tick or untick each one:
     - **Send in requests** only adds cards.
     - **Read only** sees the board, its cards and comments.
     - **Helper** reads, adds, changes, moves and completes cards, and writes comments.

   **All my boards, now and later** gives the key every board you're on, including new ones, with one set of permissions.
3. **Websites (optional):** only for web pages that call Zomello straight from the browser, like an app on SharePoint. Leave it empty for apps and AI helpers that run elsewhere. The key then can't be used from any web page.
4. **Ends:** never, or in 7, 30 or 90 days, or a year.
5. **Your password:** making a key gives an app part of your access, so Zomello asks for it.

The key (it starts with `zmk_`) is shown once. Zomello keeps only a scrambled copy, so copy it straight away and keep it as private as a password.

## The permissions

| Permission | What it allows |
|---|---|
| `board.read` | See the board: its buckets, labels, custom fields and the people on it |
| `cards.read` | See cards |
| `comments.read` | See comments on cards |
| `cards.create` | Add cards |
| `cards.edit` | Change a card's title, description, dates, priority, labels and checklist |
| `cards.assign` | Assign people |
| `cards.move` | Move cards between buckets (both buckets must be the key's) |
| `cards.complete` | Mark cards and checklist items done |
| `comments.write` | Write comments |
| `cards.archive` | Archive and restore cards |
| `cards.delete` | Delete cards |

Reading and changing are separate, so a feedback key can add cards without seeing any. A change that needs a permission the key doesn't have is refused whole: nothing in it is saved.

## What keeps it safe

- **Never more than you:** a key acts as you, and never reaches more than you can. If you're taken off a board, or your role there can't do something, the key can't either. Approvers on a bucket, and the rules of a role, apply to it too.
- **Your sign-in doesn't count:** the API only takes keys, never your signed-in session. A key does nothing in the rest of Zomello.
- **Activity:** everything a key does is listed under the key's **Activity** button, including what it was refused. Changes on cards show the key's name.
- **Turning it off:** the power button stops a key at once. Turning it back on, or changing what it reaches, asks for your password again. Deleting it is for good.
- **Limits:** 120 requests a minute per key, 50 keys per person.

## For admins

**Who can make keys** (in Settings > Access keys) is **Admins** at first. Choose **Everyone** to let anyone on the server make keys, or **Nobody** to stop every key at once. Admins can also tick **Show everyone's keys** to see them all, and turn off or delete any of them.

## The API

Send the key with each request, as `Authorization: Bearer zmk_…`. Answers are JSON. Errors come as `{ "error": "…" }` with a status: 401 for a key that's wrong, off or expired, 403 for a missing permission, 404 for something the key doesn't reach, and 429 for too many requests.

| Request | What it does | Needs |
|---|---|---|
| `GET /api/v1` | The key's name, and each board it reaches with its permissions and buckets | |
| `GET /api/v1/boards/{id}` | The board's buckets, labels, custom fields and people | `board.read` |
| `GET /api/v1/boards/{id}/cards` | Its cards. Optional: `bucket=`, `q=` (words in the title or description), `done=true` or `false`, `archived=true` | `cards.read` |
| `GET /api/v1/cards/{id}` | One card | `cards.read` |
| `POST /api/v1/boards/{id}/cards` | A new card | `cards.create` |
| `PATCH /api/v1/cards/{id}` | Change a card | see below |
| `POST /api/v1/cards/{id}/comments` | A comment: `{ "text": "…" }` | `comments.write` |
| `DELETE /api/v1/cards/{id}` | Delete a card | `cards.delete` |

A new card takes `title` (required) and, optionally, `bucket` (its id or name; the key's first bucket if left out), `description`, `priority` (`low`, `medium`, `high` or `urgent`), `startDate` and `dueDate` (like `2026-12-31`), `labels` (names or ids), `checklist` (a list of item texts), and `assignees` (names, needs `cards.assign`).

A change takes any of these:
- `cards.edit`: `title`, `description`, `priority`, `startDate`, `dueDate`, `labels`, `checklist` (the whole list), `addChecklist` (items to add)
- `cards.assign`: `assignees`
- `cards.complete`: `progress` (`notStarted`, `inProgress` or `completed`), `check` (`{ "<item id>": true }`)
- `cards.move`: `bucket`
- `cards.archive`: `archived`

The answer has the card, if the key has `cards.read`, or just its id.

```bash
curl -X POST https://your-server/api/v1/boards/BOARD_ID/cards \
  -H "Authorization: Bearer zmk_…" -H "Content-Type: application/json" \
  -d '{"title": "Login is slow", "description": "Sent from our app", "bucket": "Team Feedback"}'
```

Only want a form for people without an account? A [request form](./server-people#request-form) needs no key, and other apps can send to it too.

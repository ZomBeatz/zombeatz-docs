---
title: "Run Zomello Server on Railway: self-hosted kanban without your own hardware"
description: "Put a Zomello Server online in a few minutes with Railway: deploy it, make the admin account, add people, keep backups, and what it costs."
---
# Run it on Railway

[Railway](https://railway.com) is a hosting service that runs apps for you. It's a way to have a [Zomello Server](./server) without a computer that stays on at home, and your server gets an https address, so phones can use it right away.

You'll need a Railway account. New accounts start with a free trial.

[![Deploy on Railway](/img/zomello/deploy-on-railway.svg)](https://railway.com/deploy/zomello?referralCode=XE5qvD&utm_medium=integration&utm_source=button&utm_campaign=zomello)

::: info Where your boards are
On Railway, your boards are stored on Railway's computers, in your own account there. To keep them on hardware you own, [set up a server at home](./server) instead.
:::

## Set it up

1. Press **Deploy on Railway** above and sign in. You can leave the settings as they are.
2. Wait until the service says it's running, then open it and go to its **Deploy Logs**.
3. Find the line that starts `First run` and open the link on it. That link has your **setup code**.
4. Make the **admin account** (that's you).
5. Turn on [two-step sign-in](./server-people#two-step-sign-in) in **Settings > Account**. Your server is on the internet, so it's worth having.

If the server restarts before you've made the account, the code changes. Use the newest `First run` line.

## Add people and devices

- **People:** go to **Admin > Add a person** and send them the sign-in link it makes. More in [People and sharing](./server-people).
- **In a browser:** open your server's address, which ends in `.up.railway.app` unless you add your own.
- **In the Zomello app:** **Settings > Servers > Add server**, then type that address.

## Settings

These are in the service's **Variables** tab on Railway.

| Variable | Set to | What it's for |
|---|---|---|
| `ZOMELLO_PUBLIC_URL` | your Railway address | The address shown on the Admin page. Change it if you add your own domain. |
| `ZOMELLO_MAX_UPLOAD_MB` | `25` | The largest file someone can attach, in MB. Raise it if you have room. |
| `PORT` | `7311` | Leave it. Railway uses it to check that the server is running. |
| `RAILWAY_RUN_UID` | `0` | Leave it. Without it, Zomello can't save to its volume. |

Leave `ZOMELLO_TLS` unset, because Railway takes care of https. The rest are in [Server settings](./server-settings).

## Updates

The template uses Zomello's `latest` image, which only changes when a version is released. To get a new version, redeploy the service.

Railway can also do it for you: in the service's **Settings**, under **Source**, choose **Configure Auto Updates**.

Your boards are on the volume, so they stay when the server updates. The server is offline for a moment while it restarts.

## Backups

Zomello copies its database every day, but those copies are on the same volume as your boards. Keep another copy too:

- **Download one:** **Admin > Download a backup now**. It has the accounts, boards and cards, but not attached files.
- **On Railway:** the service's **Backups** tab can back up the whole volume, attached files included, every day, week or month. The schedule is off until you turn it on.

::: warning Deleting the volume
Deleting or wiping the volume on Railway deletes your boards, and wiping it deletes Railway's backups of it too. Download a backup first.
:::

## What it costs

Zomello is free. Railway charges for the memory, processor time, storage and traffic your server uses, and its plans include some of that. See [Railway's pricing](https://railway.com/pricing) for current prices.

ZomBeatz Media gets a share of what Railway earns from servers set up with the button on this page. It doesn't add to your price.

On Railway's free plan, the server goes to sleep when nobody is using it. It wakes up when someone opens it, which can take a moment. If your plan's credit runs out, the server stops until the next month or until you upgrade.

## If something's wrong

- **The server keeps stopping, and the log says `can't open the database`:** check that `RAILWAY_RUN_UID` is `0` and that the volume's mount path is `/data`.
- **Your boards are gone after an update:** the service probably has no volume at `/data`. Don't delete anything, and [ask for help](./contact).
- **There's no `First run` line:** an admin account already exists. Open the server's address and sign in.
- **Anything else:** see [Troubleshooting](./troubleshooting) or [get in touch](./contact).

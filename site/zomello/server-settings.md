---
description: "Every Zomello Server setting (port, address, https, names, network discovery) and where to put it, with Docker or without."
---
# Server settings

Settings are environment variables.

- **With Docker:** in `docker-compose.yml` under `environment:`, then `docker compose up -d`.
- **Without Docker:** in `settings.env` inside the [data folder](./server#without-docker-windows-linux-macos). Zomello creates the file with every setting listed; remove the `#` in front of the ones you want and restart. The server prints the file's location when it starts. (Environment variables win if both are set.)

| Setting | Default | What it does |
|---|---|---|
| `ZOMELLO_PORT` | `7311` | The port it listens on |
| `ZOMELLO_BIND` | `0.0.0.0` | Which address it listens on. `127.0.0.1` when a proxy on the same machine is in front |
| `ZOMELLO_DATA` | the system's data folder (`/data` in Docker) | Where everything is stored |
| `ZOMELLO_TLS` | `off` | https: `off`, `self` or `files` ([Turning on https](./server-https)) |
| `ZOMELLO_HOSTS` | | Extra names or addresses for the `self` certificate, e.g. `zomello.lan,192.168.1.50` |
| `ZOMELLO_TLS_CERT`, `ZOMELLO_TLS_KEY` | | Your certificate and key files, for `files` |
| `ZOMELLO_PUBLIC_URL` | | The address people use, shown on the Admin page |
| `ZOMELLO_NAME` | `Zomello on <computer name>` | The name the Zomello app shows when it finds this server on your network |
| `ZOMELLO_DISCOVERY` | `on` (`off` in Docker) | Announce the server on your network so **Find servers on this network** lists it |
| `ZOMELLO_MAX_UPLOAD_MB` | `512` | The largest file someone can attach, in MB. Lower it on a small cloud server with little disk space |
| `ZOMELLO_PUSH_RELAY` | ZomBeatz Media's relay | `off`: no [notifications to phones and tablets while Zomello is closed](./settings#while-zomello-is-closed) (browsers still get them). The relay can't read them: each is locked with the phone's own key. Admins can also turn it off on the Admin page |
| `ZOMELLO_LOCAL_CALENDARS` | `off` | `on` lets [calendar feeds](./calendar-feeds) use addresses on your home network (like a calendar on your NAS). Off, the server only fetches calendars from the internet |

## Finding the server on your network (Docker)

Network announcements don't get out of a normal Docker container. To use **Find servers on this network** with Docker, in `docker-compose.yml`:

1. Uncomment `network_mode: host` and remove the `ports:` lines.
2. Uncomment `ZOMELLO_DISCOVERY: "on"` (and optionally `ZOMELLO_NAME`).
3. `docker compose up -d`.

Otherwise just add the server by its address.

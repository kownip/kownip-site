---
title: Back up and restore
description: Everything kownip knows lives in one folder.
sidebar:
  order: 8
---

kownip keeps all of its state in its config folder (`/config` in the container): the database, the settings file,
logs and the transcode cache. Your media is not in it: back that up on its own.

## Back up

1. Stop kownip: `docker stop kownip`.
2. Copy the whole config folder somewhere safe.
3. Start kownip again: `docker start kownip`.

Stop it first. While kownip runs, part of the database can be in a second file, and a copy can miss it.

If you moved the database or the settings file with `KOWNIP_SERVER_DB_DSN` or `KOWNIP_SERVER_CONFIG`, copy those too.

## Restore

1. Stop kownip.
2. Put the copied folder back in place of the config folder.
3. Start kownip.

Use the build that made the backup, or a newer one.

## Copies kownip makes by itself

kownip also saves copies of its database in the `backups` folder of the config folder:

| Copy | When |
|---|---|
| `moss-<time>-daily.db` | Once a day |
| `moss-<time>-pre-migrate.db` | Before a newer build upgrades the database |

It keeps the newest 7 of each. These copies hold only the database, and they are on the same disk. They do not replace a
backup of the whole folder.

To go back to one, stop kownip and copy it over `moss.db` in the config folder. Remove `moss.db-wal` and `moss.db-shm`
if they are there. Then start kownip.

## Updates and older builds

A newer build upgrades the database when it starts. After that, an older build refuses to open it. To go back to an older
build, restore a copy from before the update.

:::caution[Pre-alpha]
A config folder from the very first development builds cannot be upgraded. If kownip refuses yours, start with an empty
folder.
:::

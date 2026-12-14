---
title: Back up and restore
description: Everything kownip knows lives in one folder.
sidebar:
  order: 8
---

kownip keeps all of its state in its config folder (`/config` in the container): the database, the settings file,
logs and the transcode cache. Your media folder is only read, so it needs no backup from kownip.

## Back up

1. Stop kownip: `docker stop kownip`.
2. Copy the whole config folder somewhere safe.
3. Start kownip again: `docker start kownip`.

Stop it first, so the database is not copied halfway through a write.

## Restore

Stop kownip, put the copied folder back in place of the config folder, and start kownip.

:::caution[Pre-alpha]
A backup restores into the same build that made it. The database layout still changes between builds, and an older
config folder is not upgraded.
:::

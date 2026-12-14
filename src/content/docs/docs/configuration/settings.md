---
title: Settings reference
description: Every setting has a KOWNIP_ variable. How kownip picks a value, and the settings only the environment can set.
sidebar:
  order: 1
  label: Settings
---

Every setting has an environment variable named `KOWNIP_<AREA>_<NAME>`. For each setting kownip uses the first of
these that has a value:

1. the value saved in the admin portal,
2. the environment variable,
3. the default.

## Set only by the environment

kownip needs these five before it can open its database, so the admin portal cannot change them.

| Variable | Meaning |
|---|---|
| `KOWNIP_SERVER_HTTP_ADDR` | Address kownip listens on. The image sets `0.0.0.0:23976`. |
| `KOWNIP_SERVER_DATA_DIR` | The config folder. The image sets `/config`. |
| `KOWNIP_SERVER_DB_DRIVER` | `sqlite` (default) or `postgres`. |
| `KOWNIP_SERVER_DB_DSN` | Database DSN. Default: `<config folder>/moss.db`. |
| `KOWNIP_SERVER_CONFIG` | Path of the settings file. Default: `<config folder>/settings.toml`. |

## Everything else

All other settings can be changed in the admin portal.

- **Plain settings** are saved in the settings file, a TOML file with one table per page. kownip reads it once at
  start and writes it on each change. A bad file stops the start, and the error names the key.
- **Secrets**, such as a TMDB API key, are saved in the database and never shown again.
- **Start-up settings** are read once at start. After a change the admin portal says a restart is needed.

## HTTPS

kownip can serve HTTPS and HTTP/2 on a second port, with your own certificate. It creates no certificates. A proxy in
front of kownip that serves HTTPS needs none of this.

| Variable | Default | Meaning |
|---|---|---|
| `KOWNIP_SERVER_TLS` | `false` | Serve HTTPS. The HTTP port stays on. |
| `KOWNIP_SERVER_TLS_PORT` | `8443` | The HTTPS port. |

:::note[Not complete yet]
A full table of every setting, generated from the server's settings registry, comes later.
:::

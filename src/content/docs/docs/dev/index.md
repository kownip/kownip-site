---
title: Developer documentation
description: How kownip is built, how to work on it, and its HTTP API.
---

These pages are for people who work on kownip or build something against its API. To run kownip, read the
[user guide](/docs/).

- [Architecture overview](/docs/dev/architecture/overview/): the parts and how they fit together
- [Development setup](/docs/dev/contributing/setup/): build the server and the web app, and run the checks
- [API overview](/docs/dev/api/): sign in, read a library, play a title

## Names in the code

A person who uses kownip sees only the name kownip. The code uses these names:

| Name | What it is |
|---|---|
| moss | The server and its HTTP API |
| vod | The streaming engine inside the server |
| kow | The web app: the screens for watching, and the admin portal |
| nip | The native apps (Native Interface for Playback) |

## Where the code is

| Repository | What it holds |
|---|---|
| [kownip-server](https://github.com/kownip/kownip-server) | moss, vod and kow. Licence: AGPL-3.0-only. |
| [kownip-site](https://github.com/kownip/kownip-site) | This website |

The repositories of the native apps are not public yet.

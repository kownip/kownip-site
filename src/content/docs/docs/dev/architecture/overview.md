---
title: Architecture overview
description: How moss, vod, kow and the native apps fit together.
---

kownip is one server process. Every client talks to it over the same HTTP API.

```text
  web app, native apps            other apps
          |                           |
    HTTP API /api/v1/     WebDAV, .strm, Jellyfin API
          |                           |
          +----------- moss ----------+
                        |
           +------------+------------+
           |                         |
     vod (streams)         /config: database,
           |               settings, artwork,
  ffmpeg (to convert)      cache, logs
```

## moss, the server

moss is a Rust workspace. The root package holds the app and the HTTP server. The rest is in crates under `crates/`, one for
each area: `accounts`, `catalog`, `scan`, `metadata`, `search`, `playback`, `files`, `jobs`, `acquisition` and so on.

- **Data.** SQLite in the config folder. The code also supports Postgres, which is kept for a later setup with more than one
  server. SQL migrations are in `migrations/` and built into the binary.
- **Background work** (scans, metadata, detection of intros) runs as jobs with tasks that you can see, pause and retry.
- **Settings** are described once, in `crates/config/src/registry.rs`. The admin portal, the environment variables and the
  [settings reference](/docs/configuration/settings/) all come from that list.
- **The spec** `api/openapi.yaml` is written by hand and built into the binary. A test fails when the routes and the spec
  differ.

## vod, the streaming engine

vod serves HLS and DASH from MP4, MKV, WebM and MPEG transport stream files. It copies the compressed frames into a new
container (a remux) and does not re-encode them. When a client cannot play the video, vod runs ffmpeg and converts segment by
segment.

vod is in `crates/vod`. The rest of the server uses it only through the crate `crates/vodengine`, and a script checks that.

A client never builds a stream address itself. It sends what it can play, and moss answers with a signed link. See
[Play a title](/docs/dev/api/#play-a-title).

## kow, the web app

kow is React, TypeScript and Vite, an npm workspace in `kow/`. moss serves the build at `/app/`.

- `apps/app` holds the screens for watching. The admin portal is in `apps/app/src/admin` and loads only when someone opens it,
  at `/app/#/admin/`.
- `packages/shared` holds the design tokens, the components and the typed API client. Its types are generated from the spec.

## The native apps

Both are in development, and both use the same API as kow.

- **Apple**: SwiftUI for iPhone, iPad and Apple TV, from iOS 26 and tvOS 26. The API client is generated from the spec.
- **Android**: Kotlin and Compose, from Android 7. There is one app for phones and tablets, and one for Android TV and Google TV.
  They share the code for the API, the player and the design.

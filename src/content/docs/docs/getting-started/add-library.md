---
title: Add a library
description: Point kownip at a folder of films or shows.
sidebar:
  order: 3
---

A library is one folder of films or one folder of shows. You need an admin account to add one.

## Before you start

- **Your media is mounted.** kownip sees only the folders you gave the container. With the
  [install guide](/docs/getting-started/install/), your media is at `/media`.
- **The files are readable** by the user kownip runs as (`PUID` and `PGID`).
- **You have a TMDB key.** Posters, cast and summaries come from TMDB, and the development image has no key of its own.
  A key is free: make one at [themoviedb.org](https://www.themoviedb.org/settings/api).

## Save your TMDB key

1. Open the admin portal at `http://<host>:23976/app/#/admin/`.
2. Go to **Library**, open its settings, and choose the **Metadata** tab.
3. Paste your key in **TMDB** and save it. kownip never shows the key again.

You can do this later. Without a key, kownip still finds and plays your files, but the titles have no artwork or details.

## Add the library

1. In the admin portal, go to **Library** and choose **Add library**.
2. **Where is it?** Pick the folder, for example `/media/movies`. If you pick a folder that holds several folders, kownip
   can add them as several libraries at once.
3. **What do you want to call it?** Type a name and choose the type:
   - **Movies**: one folder or file per movie.
   - **Series**: shows with seasons and episodes.
4. **Options.** Choose how often kownip looks for new files. It is **manual** unless you change it, so new files show up
   only after you start a scan. Every 6 hours is a good start.
5. Choose **Add library**. The titles appear while kownip scans.

:::note
Keep movies and shows in separate folders. A library holds one type.
:::

## Name your files

kownip reads the title, the year, the season and the episode from the names. These patterns work best:

```text
movies/
  Some Movie (2021)/Some Movie (2021).mkv

shows/
  Some Show/
    Season 1/
      Some Show - S01E01 - First Episode.mkv
      Some Show - S01E02.mkv
    Specials/
      Some Show - S00E01.mkv
```

In a Series library, a file without an episode number is left out. See
[Libraries and scanning](/docs/server/libraries/) for the other names kownip understands.

## If nothing shows up

- Open the library's details on the **Library** page. They list the files kownip skipped and the titles it could not match.
- Check that the folder has files inside the container: `docker exec kownip ls /media`.

---
title: Libraries and scanning
description: How kownip reads your folders and keeps libraries up to date.
sidebar:
  order: 1
---

Each library is one folder and one type: **Movies** or **Series**. To make one, see
[Add a library](/docs/getting-started/add-library/).

## What a scan does

1. It looks through the folder and all folders inside it for video files.
2. It reads each new file: its length, video, audio and subtitle tracks.
3. It looks up each new title for a poster, cast and summary, unless you turned that off for the library.

kownip plays `mkv`, `webm`, `mp4`, `m4v`, `mov`, `ts`, `m2ts` and `mts` files. A scan also finds `avi`, `wmv`, `mpg` and
`mpeg` files, but kownip cannot play those yet. Files and folders whose name starts with a dot are skipped.

## When kownip scans

You choose a schedule for each library:

| Schedule | Example |
|---|---|
| Manual | Only when you start a scan. This is the default for a new library. |
| Every so often | `6h`, from one minute to a year |
| At a fixed time | `0 3 * * *` runs every night at 3:00 (a cron line) |

- To change it, open the menu of the library on the **Library** page and choose **Edit library**.
- To scan now, choose **Scan library** in the same menu.
- Fixed times use the server's time zone. Set it with `KOWNIP_SERVER_TIMEZONE` if the container uses another one.

## Names kownip understands

**Movies**

- `Some Movie (2021)/Some Movie (2021).mkv`
- `Some Movie (2021) - Director's Cut.mkv` for an edition
- `Some.Movie.2021.1080p.mkv`

Put the year in the name. Without it, two movies with the same title are easy to mix up.

**Series**

- `S01E02`, `1x02`, `Season 1 Episode 2`
- `S01E01-E02` for one file with two episodes
- `Episode 4` or `E04` inside a season folder
- `Some Show - 03.mkv`, when the folder has a run of numbered files
- A folder named `Specials` is season 0

## Titles that did not match

1. Open the library's details on the **Library** page. They list titles without a match, and files that kownip skipped.
2. Check the name and the year of the file or folder, and fix them.
3. Scan the library again. Then choose **Refresh metadata** in its menu.

If no title matches at all, check that you saved a [TMDB or TVDB key](/docs/server/metadata/).

## Rename, delete and remove

- **Rename files** in the library's menu renames files to one clean pattern. It needs a folder kownip can write to.
- **Remove library** takes the library out of kownip. Your files stay, unless you also tick
  **Also delete the files from disk**.
- When a file disappears from the folder, kownip keeps what it knows about it for 30 days. If the file comes back in that
  time, nothing is lost.

If you mount your media read-only (`:ro`), as in the install guide, kownip cannot rename or delete anything.

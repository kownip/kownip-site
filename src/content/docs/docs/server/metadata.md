---
title: Metadata
description: Posters, cast and summaries from TMDB and TVDB.
sidebar:
  order: 2
---

kownip gets posters, cast, summaries and episode names from TMDB, from TVDB, or from both. In the admin portal, go to
**Library**, open its settings, and choose the **Metadata** tab.

## Choose where it comes from

| Choice | Movies | Series |
|---|---|---|
| **TMDB** (default) | TMDB | TMDB |
| **TVDB** | TVDB | TVDB |
| **Hybrid** | TMDB | TVDB |

A service without a key is skipped. kownip does not use the other one in its place.

## Add your keys

- **TMDB**: use a v3 key or a v4 read token from your [TMDB account](https://www.themoviedb.org/settings/api). The
  development image has no built-in key, so you need your own.
- **TVDB**: use a v4 project key. You need it only for **TVDB** or **Hybrid**.

Paste the key and save it. The server keeps it and never shows it again. You can also set
`KOWNIP_METADATA_TMDB_API_KEY` and `KOWNIP_METADATA_TVDB_API_KEY`.

After you add a key, open the menu of each library and choose **Refresh metadata**.

## Language and country

- **Language** is the language of titles and summaries. The default is `en-US`.
- **Country** decides whose age ratings you see. The default is `US`.

Both apply after you restart kownip. Titles that you already have change at their next refresh.

## Keeping it fresh

Once a day kownip asks which titles changed, and refreshes those. To refresh now, use **Refresh metadata** in the menu of
a library.

## Episode numbers

Some shows, often anime, are numbered in one long run in place of seasons. Edit the title and set **Episode numbering** to
**Seasons and episodes** or **Absolute**.

## Where artwork is stored

Artwork is in the config folder, with everything else kownip knows.

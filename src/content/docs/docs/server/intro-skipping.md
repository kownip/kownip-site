---
title: Intro and credit skipping
description: How kownip finds intros and credits, and how to correct them.
sidebar:
  order: 5
  label: Intro skipping
---

The player can show a button that skips an intro, a recap or the credits. kownip finds the times by itself, and you can
correct them by hand.

## How kownip finds them

kownip compares the sound and picture of the episodes in a season. This is on by default and sends nothing to anyone.

- It never reads files while someone is watching.
- New episodes are read right away. The rest are checked every 6 hours.
- To keep the work to certain hours, set the quiet hours, for example `01:00-06:00`.
- Movies are not checked, because that needs an extra model file that does not come with kownip.

If a file has chapters that mark the intro or the credits, kownip uses those.

In the admin portal, go to **Library**, open its settings, and choose **Segments**. You can turn detection off there,
choose the libraries, and set how much may be read in a day.

## Community sources

Three services share times that other people found. All three are **off** until you turn them on.

| Source | Covers | What kownip sends |
|---|---|---|
| IntroDB | Intros and credits | Nothing about your library. It downloads one file a day. |
| TheIntroDB | Intros and credits | The TMDB id, season, episode and length. The service sees which titles you have. |
| AniSkip | Anime openings and endings | The MyAnimeList id and episode number. The service sees which titles you have. |

kownip uses these times only when it has none of its own, or when two sources agree, and only when they fit your file.
A change here needs a restart.

## Correct the times by hand

1. Open the episode as an admin.
2. In the menu of the title, choose **Intro/Credits**.
3. Choose **Set Times** or **Change Times**, and save.

Times that you set by hand always win, and a later check does not change them. In the same place you can check one episode
or the whole series again, and choose whether kownip checks this series by itself.

## Turn the button off

Each person can hide the button: **Preferences**, **Player**, **Skip Intro Button**.

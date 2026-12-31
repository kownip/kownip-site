---
title: Fix playback problems
description: When a title does not play, plays badly, or keeps buffering.
sidebar:
  order: 1
---

Start here, then go to the part that fits.

1. Try another title. If only one fails, the problem is likely in that file.
2. Try another browser or device. If only one fails, the problem is likely there.
3. As an admin, open **Insights**, **Live** while the title plays. Select the session to see how it plays.

## It keeps stopping to load

- **If it says transcode**, the server may be too slow for it. Turn on [your GPU](/docs/server/playback/#use-your-gpu), or
  choose a lower quality in the player.
- **If it does not**, the connection is likely too slow for the file. Choose a lower quality in the player, or use a cable
  in place of Wi-Fi.

## kownip says the server is busy

Too many videos are being converted. Wait until someone stops, or raise **Video conversions at once** under **Playback**,
settings, **Transcoding**. Do not raise it far: the server can run out of memory.

## It does not start at all

- **The file cannot be read.** Check that kownip's user (`PUID` and `PGID`) can read it, and that the disk is mounted. After
  you fix a file, wait 10 minutes and try again.
- **kownip cannot play this kind of file.** That is so for `avi`, `wmv`, `mpg` and `mpeg`.
- **The library is gone or empty.** A disk that is not mounted looks like an empty folder. Mount it, then restart the
  container.

## The picture is worse than the file

Look at the reason in **Insights**, **Live**. Picture subtitles, a lower quality or an old browser can cause a transcode.
Turn the subtitles off, set the quality to the original, or try another browser.

## Read the server log

- In the admin portal, open **Logs**. You can filter by level and time.
- Or run `docker logs kownip`.
- The files are in the `logs` folder of your config folder.

For more detail, go to **Settings**, **Diagnostics** and turn on **Debug logging** for an hour. Then play the title again. It
turns itself off.

Still stuck? [Report the problem](/docs/help/report/).

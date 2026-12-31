---
title: Playback and transcoding
description: The original picture when a screen can play it, a conversion when it cannot.
sidebar:
  order: 4
---

kownip sends the video as it is whenever the screen can play it. It converts the video only when it must.

## The three ways a title plays

| Way | What kownip does | Work for the server |
|---|---|---|
| **Direct play** | Sends the file as it is. | Almost none |
| **Direct stream** | Puts the same video in another container, or converts only the audio. | Little |
| **Transcode** | Makes a new video while you watch. | A lot |

The picture is the same in the first two.

## When kownip transcodes

- The screen cannot play the video format, for example because of its codec or bit depth.
- The person chose a lower quality, or the connection needs one.
- The subtitles are pictures, as on most Blu-ray discs and DVDs, and the screen cannot draw them. kownip then draws them
  into the video. Text subtitles do not need this.

HDR video is converted to normal colours for a screen that has no HDR.

## See what is happening

In the admin portal, open **Insights** and choose **Live**. It lists who is watching now. Select a session to see how it
plays and, for a transcode, why.

## Use your GPU

Transcoding works on the processor alone, but a GPU does it with much less effort.

1. Give the container access to the GPU. See [Hardware transcoding](/docs/getting-started/install/#hardware-transcoding).
2. In the admin portal, go to **Playback**, open its settings, and choose **Transcoding**.
3. Turn on **Hardware Acceleration**. kownip tests what your server has when it starts, and uses the fastest one that works.

| Method | Hardware |
|---|---|
| Quick Sync (`qsv`) | Intel |
| VAAPI (`vaapi`) | Intel and AMD on Linux |
| VideoToolbox (`videotoolbox`) | Mac |
| NVENC (`nvenc`) | NVIDIA, experimental |
| AMF (`amf`) | AMD, experimental |
| `rkmpp`, `v4l2m2m` | Small boards, experimental |

If the GPU cannot take a video, kownip uses the processor.

## How many at once

**Video conversions at once** limits transcodes. **Automatic** chooses a number from the memory and the processor of your
server. When the limit is reached, the next person who needs a transcode gets a message. Direct play and direct stream are
never refused.

## Defaults for everyone

An admin can set the default audio language, the default subtitle language and when subtitles show. A title counts as
watched at 90% of its length. Each person can choose their own languages in [their preferences](/docs/watch/preferences/).

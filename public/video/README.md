# Recordings of the real app

| File | What |
|---|---|
| `playback.webm` / `playback.mp4` / `playback-poster.jpg` | Ratatouille's title page: switch audio to English, turn on English subtitles, press Play, the film plays. 1440x900, 30 fps, 13.9 s, muted, with a 0.35 s fade in and 0.45 s fade out for the loop. |

Recorded 2026-12-14 on a verify-kownip run (private moss + kow on a copy of the dev library), viewer renamed "Sam".
Frames come from Chrome's screencast (CDP), not Playwright's recordVideo. The only addition to the page is a pointer
overlay, since headless Chrome draws no cursor. The pause after Play is the real player start-up and is not cut.

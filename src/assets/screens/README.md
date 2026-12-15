# Screenshots of the real app

Every piece of app UI on the site is one of these files: real kow screens, never HTML imitations.

| File | What | Source |
|---|---|---|
| `home-laptop.png` | Home, viewer, 1440x900 @2x | verify-kownip run 2026-12-14 (copy of the dev library) |
| `home-phone.png` | Home, viewer, 390x844 @3x, touch | same run |
| `home-tv.png` | Home, viewer, 1920x1080 @1x | same run |
| `title-movie.jpg` | Film page (Ratatouille), 1440x900 | `kownip-server/docs/screenshots/`, commit 5c3e5fd7 |
| `library.jpg` | Anime library grid, 1440x900 | `kownip-server/docs/screenshots/`, commit 5c3e5fd7 |

To retake the home shots: the verify-kownip skill in the kownip repo (`launch`, a journey that opens the viewer's
home at each size and waits for every image, `stop`). The artwork is TMDB's; the footer carries TMDB's notice.

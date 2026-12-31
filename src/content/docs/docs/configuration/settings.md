---
title: Settings reference
description: Every setting, its KOWNIP_ variable, its default, and how kownip picks a value.
sidebar:
  order: 1
  label: Settings
---

Every setting has an environment variable named `KOWNIP_<AREA>_<NAME>`. For each setting kownip uses the first of
these that has a value:

1. the value saved in the admin portal,
2. the environment variable,
3. the default.

## Set only by the environment

The admin portal shows these but cannot change them. kownip needs the first five before it can open its database.

| Variable | Meaning |
|---|---|
| `KOWNIP_SERVER_HTTP_ADDR` | Address kownip listens on. The image sets `0.0.0.0:23976`. |
| `KOWNIP_SERVER_DATA_DIR` | The config folder. The image sets `/config`. |
| `KOWNIP_SERVER_DB_DRIVER` | `sqlite` (default) or `postgres`. |
| `KOWNIP_SERVER_DB_DSN` | Database DSN. Default: `<config folder>/moss.db`. |
| `KOWNIP_SERVER_CONFIG` | Path of the settings file. Default: `<config folder>/settings.toml`. |
| `KOWNIP_SERVER_LOG_DIR` | Folder of the text log `moss.log` (10 MB per file, 5 files). Default: `<config folder>/logs`. |

## Everything else

All other settings can be changed in the admin portal.

- **Plain settings** are saved in the settings file, a TOML file with one table per page. kownip reads it once at
  start and writes it on each change. A bad file stops the start, and the error names the key.
- **Secrets**, such as a TMDB API key, are saved in the database and never shown again. In the environment you can
  give a file in place of the value: add `_FILE` to the name, for example `KOWNIP_METADATA_TMDB_API_KEY_FILE`.
- **Start-up settings** are read once at start. After a change the admin portal says a restart is needed.

## HTTPS

kownip can serve HTTPS and HTTP/2 on a second port, with your own certificate. It creates no certificates. A proxy in
front of kownip that serves HTTPS needs none of this.

| Variable | Default | Meaning |
|---|---|---|
| `KOWNIP_SERVER_TLS` | `false` | Serve HTTPS. The HTTP port stays on. |
| `KOWNIP_SERVER_TLS_PORT` | `8443` | The HTTPS port. In Docker, publish it too: `-p 8443:8443`. |
| `KOWNIP_SERVER_TLS_CERT` | | Full path of the certificate chain, a PEM file. Required. |
| `KOWNIP_SERVER_TLS_KEY` | | Full path of its private key, a PEM file without a password. Required. |
| `KOWNIP_SERVER_TLS_REDIRECT` | `false` | Send people who use the HTTP port to HTTPS. |

They apply after a restart. A renewed certificate does not need one: kownip reads both files again every minute.

A wrong setup, such as a missing file, stops kownip at the start, and the error names the setting. To start without
HTTPS, set `tls = "false"` under `[server]` in the settings file, or `KOWNIP_SERVER_TLS=false` if the environment
turned it on.

## All settings

These are the settings of the development image of 30 December 2026. An empty default means that nothing is set. A
schedule is an interval such as `6h`, or a cron line such as `0 3 * * *`.

The image sets two of them for you: `KOWNIP_SERVER_WEB_DIR` and `KOWNIP_TRANSCODE_FFMPEG_PATH`. Leave those as they are.

### Server and network

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_SERVER_WEB_DIR` |  | The built web app to serve at /app/. Empty serves no web app. Set at start-up only. |
| `KOWNIP_SERVER_LOG_LEVEL` | `info` | The process log level. One of `debug`, `info`, `warn`, `error`. |
| `KOWNIP_SERVER_NAME` |  | The name of this server, shown on the admin dashboard. Empty for no name. |
| `KOWNIP_LOCAL_DISCOVERY` | `true` | Answer when a kownip app on the same network [searches for a server](/docs/server/connect/). Only devices on a private network get an answer. |
| `KOWNIP_LOCAL_DISCOVERY_PORT` | `0` | The UDP port of that search; `0` uses the number of the HTTP port. The apps ask on `23976` and `8080`. |
| `KOWNIP_SERVER_PUBLIC_URL` |  | The address people use to reach this server, such as https://media.example.com. Passkeys and signing in to other apps need an https address with a host name (or localhost); an IP address cannot have passkeys. Empty for none. A change applies at once. |
| `KOWNIP_SERVER_TRUSTED_PROXIES` | `127.0.0.1, ::1` | IP addresses or ranges (CIDR), one per line. The default trusts this computer (127.0.0.1 and ::1). |
| `KOWNIP_SERVER_TLS` | `false` | Serve HTTPS and HTTP/2 on a port of its own, with your certificate. The HTTP port stays on. Browsers show a warning, and passkeys do not work, when the browser does not trust the certificate. Applies after a restart. |
| `KOWNIP_SERVER_TLS_PORT` | `8443` | The port HTTPS uses. It must differ from the HTTP port. Applies after a restart. |
| `KOWNIP_SERVER_TLS_CERT` |  | The full path of the certificate, a PEM file with the server's certificate first and the intermediate ones after it. kownip reads a renewed file within a minute. A new path applies after a restart. |
| `KOWNIP_SERVER_TLS_KEY` |  | The full path of the certificate's private key, a PEM file without a password. kownip reads a renewed file within a minute. A new path applies after a restart. |
| `KOWNIP_SERVER_TLS_REDIRECT` | `false` | Answer requests on the HTTP port with a redirect to HTTPS. This computer and trusted proxies still use HTTP. Other apps with an http:// link to this server need a certificate they trust, or a new https:// link. File links (/x/, as in .strm files) stay on HTTP. While HTTPS is on, WebDAV (/dav) on the HTTP port is refused (403) with or without this setting, but a client that sends its WebDAV credentials before it is asked (rclone, Finder with saved credentials) has already sent them over HTTP when it gets the 403: change its address to https. A trusted proxy on another computer reaches this server over plain HTTP. No effect on redirects while HTTPS is off. Applies after a restart. |
| `KOWNIP_METRICS_TOKEN` |  | A Prometheus server on another computer sends this token to read /metrics. Leave empty to allow only admins and this computer. |
| `KOWNIP_SERVER_TIMEZONE` | the host's time zone | The time zone cron schedules run in, as an IANA name such as Europe/London or America/New_York. Empty uses the host's zone. |

### Sign-in

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_ACCOUNTS_SESSION_TTL` | `720h` | How long a sign-in session lasts without activity; activity renews it. Applies after a restart. |
| `KOWNIP_ACCOUNTS_SESSION_MAX_AGE` | `2160h` | The longest a sign-in session lasts, counted from sign-in, however active. Applies after a restart. |
| `KOWNIP_ACCOUNTS_COOKIE_SECURE` | `false` | Whether the sign-in cookie of the HTTP port is marked Secure. Set true when a proxy in front of kownip serves HTTPS. The cookie of kownip's own HTTPS port is always Secure. Applies after a restart. |
| `KOWNIP_ACCOUNTS_SIGNIN_METHODS` | `both` | How people sign in: both (password or passkey), password (passkeys are off and none can be added; saved passkeys are kept), or passkey (password sign-in is refused). Passkeys need a public URL with a host name (https, or localhost). While they cannot work, passwords stay on. One-time sign-in codes work in every mode. You can choose passkey only after you add a passkey to your own account. A change applies at once. |
| `KOWNIP_SIGNIN_ARTWORK` | `forest` | The picture beside the sign-in form: forest (a photo that ships with kownip) or posters (up to 5 posters from your libraries, picked again every hour). Posters are shown to people who are not signed in. A library with fewer than 3 posters shows the forest photo. A change applies at once. |

### Libraries

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_LIBRARIES_DEFAULT_SCAN_SCHEDULE` | `manual` | When a new library is scanned automatically: every so often (30m, 6h) or on a cron schedule such as 0 3 \* \* \*; manual means only when asked. Libraries that already exist keep their own schedule. |
| `KOWNIP_MEDIA_DIR` |  | The folder the folder browser opens at when you add a library, such as /media in a container. Empty opens at /. Set it to an absolute path to a folder that exists. |

### Metadata

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_METADATA_LANGUAGE` | `en-US` | The language titles and overviews are fetched in, as a BCP 47 tag such as en-US. Both metadata servers use it; TVDB gets the matching three-letter code. Read at start; restart to change it. |
| `KOWNIP_METADATA_COUNTRY` | `US` | The ISO 3166-1 country whose content rating titles are shown with, on either metadata server. Read at start; restart to change it. |
| `KOWNIP_METADATA_CHANGES_SCHEDULE` | `24h` | When kownip asks the metadata provider which titles changed and refreshes them: every so often (6h) or on a cron schedule such as 0 3 \* \* \*, in the server time zone. An interval also runs at start when it is overdue; a missed cron time is skipped. |
| `KOWNIP_METADATA_SWEEP_SCHEDULE` | `24h` | When kownip checks stored provider data for titles that are stale or gone: every so often (24h) or on a cron schedule such as 0 4 \* \* \*, in the server time zone. An interval first runs a minute after start. |
| `KOWNIP_METADATA_STILLS` | `all` | Full-size episode stills, shown in episode details. off keeps only the small ones. One of `all`, `off`. |
| `KOWNIP_METADATA_STILLS_MAX_SIZE` | `0` | The most space full-size stills may use, in GB. The least recently viewed go first. 0 means no limit. |
| `KOWNIP_METADATA_STILLS_MAX_AGE` | `0s` | Full-size stills not viewed for this long are deleted, and downloaded again when someone opens them. 0 means keep them. |
| `KOWNIP_METADATA_EPISODES_WITHOUT_FILES` | `keep` | keep lists every episode the provider knows, also the ones you do not have, and shows them as missing. off lists only the episodes that have a file, and switching to off deletes the details, stills and credits of the others. One of `keep`, `off`. |
| `KOWNIP_METADATA_TMDB_RATE` | `40` | Requests per second kownip sends to TMDB, for searches and background lookups together. |
| `KOWNIP_METADATA_TMDB_BURST` | `40` | Requests that may go to TMDB at once before the rate limit holds them back. |
| `KOWNIP_METADATA_TMDB_TASK_SHARE` | `80` | Percent of the TMDB rate background lookups may use; the rest stays free for searches. |
| `KOWNIP_METADATA_PROVIDER` | `tmdb` | Where titles are matched and described: tmdb for movies and series from TMDB; tvdb for both from TVDB; hybrid for movies from TMDB and series from TVDB. A server that has no key is skipped, never replaced by the other one. A change applies to the next refresh; titles already described keep their metadata until refreshed. |
| `KOWNIP_METADATA_TMDB_API_KEY` |  | Your own TMDB API key (v3 key or v4 read token). Without one, kownip uses its built-in key when it has one; with neither, TMDB lookups are skipped. The key is never shown again after it is saved. |
| `KOWNIP_METADATA_TVDB_API_KEY` |  | Your TVDB v4 project API key. Needed when TVDB is the metadata server for series; without it TVDB lookups are skipped. The key is never shown again after it is saved. |

### Search

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_SEARCH_ONLINE_FOR_USERS` | `true` | Whether users who are not administrators may search the metadata providers online; administrators always may. |
| `KOWNIP_SEARCH_ONLINE_PER_MINUTE` | `10` | Online searches one user may send to the providers per minute; cached answers do not count. 0 means no limit. |
| `KOWNIP_SEARCH_METADATA_MAX_AGE` | `3600h` | How long stored provider metadata is kept before it is fetched again, or deleted when no library holds it. TMDB allows at most 6 months (4320h); longer values are capped. |
| `KOWNIP_SEARCH_METADATA_MAX_SIZE` | `0` | The most space the images of stored provider data no library holds may use, in GB. The least recently used titles go first. 0 means no limit. |
| `KOWNIP_SEARCH_ALIAS_LANGUAGES` | `en` | Comma-separated ISO 639-1 languages whose translated titles are searchable, besides each title's original language. Reindex search to apply it to existing titles. |
| `KOWNIP_SEARCH_ALIAS_COUNTRIES` | `US` | Comma-separated ISO 3166-1 countries whose alternative titles are searchable. Reindex search to apply it to existing titles. |

### Intros and credits

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_SEGMENTS_DETECT` | `true` | Find intros and credits in episodes from their own audio and picture, so players can offer Skip intro and Skip credits. Files are read only in the quiet hours and never while someone is watching. Applies after a restart. |
| `KOWNIP_SEGMENTS_QUIET_HOURS` |  | When intro and credits detection may read files, as HH:MM-HH:MM in the server time zone, for example 01:00-06:00 or 23:00-07:00. Empty means any time. Applies after a restart. |
| `KOWNIP_SEGMENTS_SCHEDULE` | `6h` | How often kownip looks for episodes to detect intros and credits in: every so often (6h) or on a cron schedule such as 0 2 \* \* \*, in the server time zone. Applies at once while detection is on. |
| `KOWNIP_SEGMENTS_NEW_ANYTIME` | `true` | Read the season of a newly added episode right away, outside the quiet hours, so its Skip intro button is there soon. Never while someone is watching. Applies after a restart. |
| `KOWNIP_SEGMENTS_INTRODB` | `false` | Import intro and credits times from the IntroDB daily export (introdb.app, ODbL). kownip downloads one file a day and sends nothing about your library. Detection and admin edits come first; IntroDB times are used only where they fit the file. Applies after a restart. |
| `KOWNIP_SEGMENTS_THEINTRODB` | `false` | Ask TheIntroDB (theintrodb.org) for intro and credits times. kownip sends the TMDB id, season, episode and file duration of each episode and movie in scope, so the service sees which titles you have. At most 20 requests per 10 seconds; answers are kept for 7 days (no data) or 30 days. Applies after a restart. |
| `KOWNIP_SEGMENTS_ANISKIP` | `false` | Ask AniSkip (aniskip.com) for anime opening and ending times. kownip sends the MyAnimeList id and episode number, so the service sees which titles you have. Only episodes with a MyAnimeList id are asked. Applies after a restart. |
| `KOWNIP_SEGMENTS_TRUST_COMMUNITY` | `false` | Read only three episodes per season where a community source already has intro and credits times that fit the files, to check its intros; read the whole season if they do not match. A movie with community credits is not read. Saves reads on slow storage; detection checks every file when this is off. Detect now always reads. Applies after a restart. |
| `KOWNIP_SEGMENTS_CREDITS_MODEL` |  | Path to a credits model file. With a model, kownip finds credits that have no shared music, and the credits of movies. Empty means no model. Applies after a restart. |

### Playback

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_PLAYBACK_LINK_TTL` | `6h` | How long a signed playback link stays valid, as a duration such as 6h. |
| `KOWNIP_PLAYBACK_SUBTITLE_DEFAULT_LANGUAGE` | `none` | ISO 639-1 language for subtitles when a playback request does not choose; none for no language. A request's own languages win. |
| `KOWNIP_PLAYBACK_SUBTITLE_DEFAULT_MODE` | `off` | When subtitles show by default: off; forced_only for forced subtitles in the audio language; foreign_only when the audio is not in the subtitle language; always. A request's own subtitle_mode wins. |
| `KOWNIP_PLAYBACK_AUDIO_DEFAULT_LANGUAGE` | `none` | ISO 639-1 language for audio when a playback request names none; none starts a title in the language it was made in. A request's own languages win. |
| `KOWNIP_PLAYBACK_AUDIO_USE_DEFAULT_TRACK` | `true` | When the file has neither a preferred language nor the title's original one, take the track the file marks as default (true) or the first audio track (false). |
| `KOWNIP_PLAYBACK_RESUME_MIN_PERCENT` | `0` | A title resumes only when its saved position is at least this percent of its length; 0 resumes any position. |
| `KOWNIP_PLAYBACK_RESUME_MAX_PERCENT` | `90` | A position at or above this percent of the length counts as watched. |
| `KOWNIP_PLAYBACK_SAVE_TITLES` | `true` | People can save films and episodes in the kownip app on a phone or tablet and watch them without a connection. They can save only what they may watch. When off, saved titles stay on the device and new ones cannot be saved. |
| `KOWNIP_PLAYBACK_MEDIA_CACHE_BYTES` | `1073741824` | The memory that kownip may use to keep media files ready between requests. When it is full, the files used least recently go first. A file that alone needs more is still played, and is the only one kept. Type a size such as 512M or 2G. Default 1G. Applies after a restart. |

### Transcoding

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_TRANSCODE_SEGMENT_DURATION_MS` | `0` | The transcoded segment length in milliseconds; 0 uses kownip's default. Applies after a restart. |
| `KOWNIP_TRANSCODE_FFMPEG_PATH` |  | The ffmpeg binary. Unset, kownip uses the ffmpeg on PATH; set it empty to disable transcoding. Applies after a restart. |
| `KOWNIP_TRANSCODE_WORK_DIR` |  | Where kownip keeps transcoded segments; defaults to &lt;config folder&gt;/transcode. kownip owns the contents and deletes them. Applies at the next restart. |
| `KOWNIP_TRANSCODE_CACHE_BYTES` | `0` | The most disk space that finished stream segments may use. Type a size such as 512M or 2G; 0 sets the limit automatically. Applies after a restart. |
| `KOWNIP_TRANSCODE_HWACCEL` | `none` | The GPU backend streams are encoded with; none turns hardware encoding off. The admin portal offers the backends kownip found usable at the start (nvenc, amf, rkmpp and v4l2m2m are experimental). Applies to streams that start afterwards. One of `none`, `videotoolbox`, `qsv`, `vaapi`, `nvenc`, `amf`, `rkmpp`, `v4l2m2m`. |
| `KOWNIP_TRANSCODE_HWACCEL_DEVICE` |  | The render node or GPU index, for example /dev/dri/renderD128; empty picks one. A new device is probed again in the background, and applies to streams that start afterwards. |
| `KOWNIP_TRANSCODE_HWACCEL_DECODE` | `off` | Decode and scale on the GPU as well as encode. Only VideoToolbox does this today. Applies to streams that start afterwards. One of `on`, `off`. |
| `KOWNIP_TRANSCODE_HWACCEL_MAX_SESSIONS` | `0` | Concurrent hardware encodes before kownip falls back to software; 0 means no limit. Applies to streams that start afterwards. |
| `KOWNIP_TRANSCODE_HWACCEL_PREFER` | `efficiency` | efficiency prefers hardware to save CPU; speed prefers whichever encodes fastest. Applies to streams that start afterwards. One of `efficiency`, `speed`. |
| `KOWNIP_TRANSCODE_MAX_CONVERSIONS` | `0` | How many videos the server converts at the same time. Automatic chooses the number from its memory and CPU cores. With no limit, the server can run out of memory. `0` is automatic, `-1` is no limit. |

### Sharing with other apps

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_EXPORT_STRM_ENABLED` | `false` | Whether kownip writes a .strm file for each library file into the export folder, so a media server such as Jellyfin, Emby or Kodi can play it through kownip. Turning it off leaves the folder as it is. |
| `KOWNIP_EXPORT_STRM_DIR` |  | The absolute folder the .strm files go in. It must not be inside a library folder or the data folder, and no library folder may be inside it. kownip only writes into an empty folder or one it made; changing it leaves the old folder as it is. |
| `KOWNIP_EXPORT_STRM_KEY` |  | The id of the access key whose URLs the .strm files hold. The files show what the key's user may see; revoking the key stops every file. |
| `KOWNIP_EXPORT_STRM_BASE_URL` |  | The URL the .strm files start with, as the media server reaches kownip. Empty uses the public URL. |
| `KOWNIP_EXPORT_STRM_FILES` | `on_demand` | on_demand writes a .strm only for files kownip streams on demand (Usenet, torrents); add the library folder and the export folder to one media server library. all writes one for every file, for a media server that cannot reach kownip's disks. One of `on_demand`, `all`. |
| `KOWNIP_EXPORT_WEBDAV_ENABLED` | `false` | Whether kownip serves the libraries as a read-only WebDAV share at &lt;public URL&gt;/dav/library/, for video players and file managers. Sign in with any user name and an access key's secret as the password; the share shows what the key's user may see. With the key of an administrator, and while kownip downloads, the share also has the files of completed Usenet downloads (/dav/content/), and an NZB file put in /dav/nzbs/ is downloaded. Use it over HTTPS only: over plain HTTP the secret crosses the network readable. Off, /dav/ does not exist. |
| `KOWNIP_EXPORT_SABNZBD_ENABLED` | `false` | Whether Sonarr, Radarr and other apps can use kownip's built-in Usenet client as if it were SABnzbd. It must be a client in download mode: one that streams on demand writes no files an app could import. In the app, add SABnzbd with kownip's address and port, the URL base /sabnzbd, and the secret of an administrator's access key as the API key. The apps see only the downloads they added. Use HTTPS when the app is on another computer: the key is part of every address it asks for. Off, /sabnzbd/ does not exist. |
| `KOWNIP_EXPORT_SABNZBD_CATEGORIES` | `tv,movies,music` | Comma-separated names of the download categories other apps may use. Each is a folder in the Usenet client's folder. Use the category set in each app (Sonarr's is tv, Radarr's is movies). The category of kownip's own downloads cannot be one of them. |
| `KOWNIP_EXPORT_NFS_ENABLED` | `false` | Whether kownip serves the libraries as a read-only NFSv3 export on 127.0.0.1, for a mount on this machine. It shows what the mount key's user may see. Turning it on needs a mount key; turning it off stops the listener and every connection at once. |
| `KOWNIP_EXPORT_NFS_PORT` | `11111` | The port on 127.0.0.1 the NFS export listens on; the mount protocol uses the same port. A change moves the listener at once. |
| `KOWNIP_EXPORT_MOUNT_KEY` |  | The id of the access key whose user's libraries the NFS export and the library mount show. Revoking the key empties both. |
| `KOWNIP_EXPORT_MOUNT_PATH` |  | An absolute folder on this machine where kownip mounts the libraries read-only, such as a kownip folder in your home folder (/Users/&lt;you&gt;/kownip), so other apps (Plex, Jellyfin, a file manager) read them as files. It needs a mount key; on macOS it also needs the NFS export on, and on Linux a build with FUSE support. The folder must belong to the user kownip runs as, or be creatable in a folder that user owns (so not under /Volumes); it must be empty, and not inside a library folder or the data folder. kownip keeps the mount healthy and unmounts it when it stops. Empty mounts nothing. |
| `KOWNIP_EXPORT_JELLYFIN_ENABLED` | `false` | Whether kownip answers Jellyfin apps (Infuse, Plezy) on a port of its own, on the same address as the web server (KOWNIP_SERVER_HTTP_ADDR). People sign in with their kownip account and see the libraries they may see. Turning it off stops the listener and every connection at once. |
| `KOWNIP_EXPORT_JELLYFIN_PORT` | `8096` | The port Jellyfin apps connect to. 8096 is the port of a Jellyfin server, which the apps try first. A change moves the listener at once. |

### Acquisition

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_ACQUISITION_ENABLED` | `false` | Whether kownip finds and downloads new media, or only serves the libraries it has. Applies after a restart. |
| `KOWNIP_ACQUISITION_REQUIRE_APPROVAL` | `true` | Whether a request from a user who is not an administrator waits for an administrator to approve it before kownip searches; an administrator's request never waits. |
| `KOWNIP_ACQUISITION_MINIMUM_AGE_MINUTES` | `0` | How old a Usenet post must be before kownip downloads it, in minutes, so it has time to reach your provider. A newer post waits until it is old enough. 0 for no minimum. |
| `KOWNIP_ACQUISITION_RETENTION_DAYS` | `0` | How many days your Usenet provider keeps a post. An older post is not downloaded. 0 for no limit. |
| `KOWNIP_ACQUISITION_MAXIMUM_SIZE_MB` | `0` | The largest release kownip downloads on its own, in MB. A season pack counts as one release. 0 for no limit. |
| `KOWNIP_ACQUISITION_RSS_INTERVAL_MINUTES` | `15` | How often kownip reads the newest releases of every indexer, in minutes: at least 10. 0 turns it off; the searches for missing media still run. Indexers have their own rules on how often you may ask. |
| `KOWNIP_ACQUISITION_USENET_CACHE_BYTES` | `8589934592` | The most disk space for parts of films that are played from Usenet. kownip saves them so that a second viewer does not download them again. It uses less when the disk has little free space, and deletes them when it stops. Type a size such as 4G; 0 turns it off. |

### Background jobs

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_JOBS_WORKERS` | `0` | Background tasks (scan, probe, metadata) that run at once in total; 0 picks max(4, CPU cores). |
| `KOWNIP_JOBS_DISK_SLOTS` | `0` | Background tasks that read files (walk, probe) at once; 0 means 4. |
| `KOWNIP_JOBS_CPU_SLOTS` | `0` | CPU-heavy background tasks at once; 0 picks max(1, CPU cores / 2). |
| `KOWNIP_JOBS_TMDB_SLOTS` | `0` | Background tasks that call the metadata provider at once; 0 means 1. |
| `KOWNIP_JOBS_AGE_AFTER` | `6h` | How long a background task may wait before it is ordered like normal work, so maintenance cannot starve. 0 means 6h. |
| `KOWNIP_JOBS_KEEP` | `200` | Newest finished jobs kept in the job history; older ones are deleted with their log. |
| `KOWNIP_JOBS_MAX_AGE` | `720h` | A finished job older than this is deleted with its log. 0 means 720h. |
| `KOWNIP_JOBS_LOG_MAX_AGE` | `168h` | Job log lines older than this are deleted, and never outlive the job history age. 0 means 168h. |
| `KOWNIP_JOBS_PRUNE_SCHEDULE` | `1h` | When kownip deletes finished jobs, tasks and log lines that are past the history limits: every so often (1h) or on a cron schedule such as 30 \* \* \* \*, in the server time zone. |
| `KOWNIP_JOBS_SNAPSHOT_SCHEDULE` | `24h` | When kownip writes a copy of the database (SQLite only): every so often (24h) or on a cron schedule such as 0 4 \* \* \*, in the server time zone. Pick a quiet hour. It cannot be turned off here. An interval first runs ten minutes after start. |

### Logs

| Variable | Default | What it does |
|---|---|---|
| `KOWNIP_LOGS_STDERR` | `true` | Whether log lines also go to stderr, for docker logs and journald. |
| `KOWNIP_LOGS_MAX_SIZE_MB` | `256` | The largest size of the stored log (logs.db) in MB. Over it, the oldest rows are deleted, lowest priority first. Job logs have their own limits and do not count. |
| `KOWNIP_LOGS_MAX_AGE_LOW` | `48h` | Debug rows older than this are deleted from the stored log. |
| `KOWNIP_LOGS_MAX_AGE_NORMAL` | `336h` | Normal-priority rows and request lines older than this are deleted from the stored log. |
| `KOWNIP_LOGS_MAX_AGE_HIGH` | `2160h` | Warnings, errors and panics older than this are deleted from the stored log. |
| `KOWNIP_LOGS_DEBUG_UNTIL` |  | Debug lines go to the stored log and moss.log until this time (RFC 3339). A duration such as 1h means that long from now. Empty turns it off; it turns off by itself when the time passes. |

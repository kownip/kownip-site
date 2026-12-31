---
title: API overview
description: Sign in to the kownip server, read a library and play a title over HTTP.
---

The web app and the native apps use the same HTTP API, and so can you. It is still changing: before the first release, a new
build can break a client.

## The full reference

Every server has the reference for its own build. Sign in as an admin and open **Settings**, **API**. The same spec, in
OpenAPI 3.1, is at `/openapi.yaml` and `/openapi.json` for admins, and in the repository as
[`api/openapi.yaml`](https://github.com/kownip/kownip-server/blob/main/api/openapi.yaml).

## Basics

- Everything under `/api/v1/` is JSON. Send `Content-Type: application/json` with a body, or the answer is 415.
- Ids are UUID strings. Do not read a meaning into them.
- A list is `{"items": [...]}`. Long lists have a cursor for the next page.
- An error has a stable code. Check the code, not the message:

  ```json
  { "error": { "code": "not_found", "message": "…", "request_id": "…" } }
  ```

- The header `X-Request-Id` has the same id. The server log finds a request by it.
- An operation is for admins, for users, or for both. A user who calls an admin operation gets 403.

`GET /api/v1/server` needs no sign-in. It gives the name of the server, the version of the spec, the ways to sign in, and
whether acquisition is on.

## Sign in

```sh
curl -s http://localhost:23976/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username": "ada", "password": "correct horse battery"}'
```

The answer has a `token`, the time it expires, and the user. Send the token with each request:

```sh
curl -s http://localhost:23976/api/v1/libraries -H "Authorization: Bearer $TOKEN"
```

A browser on the server's own pages can use the session cookie in place of the token. A changing request from another site
with only the cookie gets 403.

A device without a keyboard can ask for a code that the user approves elsewhere:

1. `POST /api/v1/auth/device-sign-in` gives a six-digit `code` to show and a `secret` to keep.
2. `POST /api/v1/auth/device-sign-in/poll` says whether the user approved it.
3. `POST /api/v1/auth/device-sign-in/redeem` gives the session.

## Read a library

| Request | Gives |
|---|---|
| `GET /api/v1/libraries` | The libraries the user may open |
| `GET /api/v1/libraries/{id}/titles` | The titles in one |
| `GET /api/v1/movies/{id}`, `GET /api/v1/series/{id}` | One title |
| `GET /api/v1/series/{id}/episodes` | Its episodes |
| `GET /api/v1/search` | Titles, episodes and libraries that match |
| `GET /api/v1/continue-watching` | What the user is in the middle of |
| `GET /images/movies/{id}/poster` | A poster |

## Play a title

1. `POST /api/v1/items/{id}/playback` with a `profile`: the protocols, containers and codecs that your client can play.

   ```json
   {
     "profile": {
       "protocols": ["hls"],
       "packagers": ["fmp4"],
       "video_codecs": ["h264"],
       "audio_codecs": ["aac"]
     }
   }
   ```

2. Play the address in the answer. It is signed and works for some hours. Use it as it is, and never build a `/video/` address
   yourself.
3. Save the position with `PUT /api/v1/items/{id}/progress`.
4. When you are done, send `DELETE /api/v1/playback/sessions/{id}`.

A `503` with the code `transcode_busy` means that the server already converts as many videos as it may.

`GET /api/v1/items/{id}/segments` gives the times of intros and credits.

## More

| Area | Requests |
|---|---|
| Watch Party | `/api/v1/watch-party/rooms`, and a WebSocket for each room at `/api/v1/watch-party/rooms/{id}/ws` |
| Saved titles | `POST /api/v1/saves`, `POST /api/v1/saves/check`, `DELETE /api/v1/saves/{id}` |
| Preferences | `/api/v1/me/preferences/{key}` |
| Calendar | `/api/v1/me/calendar` |
| Live changes | A WebSocket at `/api/v1/events` |

## Without the API

For a player that only needs files, WebDAV or a `.strm` export is less work. See [Other apps](/docs/server/other-apps/).

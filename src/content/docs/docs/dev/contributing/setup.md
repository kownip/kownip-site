---
title: Development setup
description: Build the server and the web app, run them, and run the checks.
---

The server and the web app are in one repository.

```sh
git clone https://github.com/kownip/kownip-server.git
cd kownip-server
```

## What you need

- **Rust**, through [rustup](https://rustup.rs). The version is pinned in `rust-toolchain.toml`.
- **Node 22** and npm.
- **ffmpeg** with the `zscale` filter. With Homebrew that is `ffmpeg-full`: the plain `ffmpeg` has no `zscale`, and the HDR
  tests fail.

## Run it

```sh
(cd kow && npm install)
./dev mock
```

`./dev mock` starts a whole instance in a throwaway folder: moss, the development server of kow, sample media, test users and
stand-ins for the outside services. It needs no keys and no accounts. The first run downloads 65 MB of sample media.

| Address | What |
|---|---|
| `http://localhost:5174/` | kow, with live reload |
| `http://localhost:5174/#/admin` | The admin portal |
| `http://localhost:8080/` | moss |

The test users and their passwords are in `seed/base/users.toml`. `./dev list` shows the other presets.

## Build it

```sh
cargo build --locked --release
(cd kow && npm ci && npm run build -w @kow/app)
KOWNIP_SERVER_WEB_DIR=kow/dist/app target/release/moss
```

moss then listens on `127.0.0.1:8080`, and the web app is at `/app/`.

## Check a change

| Command | Where | What it does |
|---|---|---|
| `make check-quick` | root | Checks only the crates you changed and the ones that use them |
| `make check` | root | Formatting, lints and all tests. This is the gate for the server. |
| `npm run typecheck`, `npm run lint`, `npm test` | `kow/` | The checks for the web app |
| `npm run gen:api` | `kow/` | Makes the API types again after a change to `api/openapi.yaml` |

A change to the API starts in `api/openapi.yaml`. Commit the new types with it.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:` and so on.

## This website

[kownip-site](https://github.com/kownip/kownip-site) is Astro with Starlight. Run `npm ci`, then `npm run dev`. `npm run build`
checks the types and builds the site.

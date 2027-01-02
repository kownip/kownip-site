# TODO

Older items that have no GitHub issue yet. **Add nothing here:** new work and every bug is an issue in
`kownip/kownip-site`. When you start on an item, file an issue for it and delete the item in the same change.

1. **Generate the API reference from the moss OpenAPI spec.** Pin a copy of
   `moss/api/openapi.yaml` in `api/` with a `PIN.md` (source commit, how to re-copy), the same
   way kow pins it. Render it with `starlight-openapi` (supports Astro 7 and Starlight 0.43)
   under `/docs/dev/api/` (Developers topic), next to the handwritten `api/index.md` overview.
   Gate: `npm run build` passes, and `/docs/dev/api/` lists every operation in the pinned spec.
2. **Create the GitHub repo `kownip/kownip-site`** and push `main`.
   Gate: `git remote -v` shows it, and `main` is pushed.
3. **Credits page.** A page that credits the services and projects kownip uses, including the IntroDB attribution line its
   terms ask for (and AniSkip, TheIntroDB, TMDB, TVDB as their terms require; check each one's wording). Decided 2026-12-09:
   kow gets no About page; credits live here. Gate: `npm run build` passes, and the page lists each source with its link and
   required wording.
   Owner asked 2026-12-10: the page also credits **every project whose code we ported or copied**, with its licence. Known so
   far (audit the code for the full list first: `Derived from` / `port of` headers, `moss/LICENSES/`, design docs):
   - InfiniDysk (MIT): the in-house Usenet engine (`moss-usenet`) is forked from its crates; list in `moss/docs/usenet-engine.md`
     section 9. Credit it once U4 retires the InfiniDysk dependency, and keep it credited after.
   - usenet-rs (MIT): the yEnc SIMD kernels.
   - SharpCompress: archive test fixtures (`LICENSE-SharpCompress.txt`).
   - kaltura nginx-vod-module: vod began as a port of it (vod/reference, vod source comments).
   - Pocket ID: the passkeys and outside sign-in work was ported from it (check how much code, and its licence).
   - liquid-glass-js (MIT, Armagan Amcalar): the player's liquid glass in kow is a rewrite of what it does.
   - Any other port the audit finds (Sonarr/Radarr parity work, Go-era code), with a decision per item on whether it is a
     code credit or only an inspiration.
   Gate also: each credited project's licence terms are met (notice text, link); the list matches the audit.

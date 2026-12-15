# Pinned from kow

The site copies kow's design tokens instead of importing them, because the two repos build and deploy
separately (see `AGENTS.md`). Do not edit these files here: change them in kow, then copy them again.

| File here | Source in the kownip repo | Commit |
|---|---|---|
| `kow.css` | `kow/packages/shared/src/tokens/kow.css` | `a54b531c` |
| `schemes.css` | `kow/packages/shared/src/tokens/schemes.css` | `a54b531c` |
| `../../assets/fonts/inter-latin-wght-normal.woff2` | `kow/packages/shared/src/assets/fonts/` | `a54b531c` |
| `../../assets/fonts/open-sauce-sans-bold-latin.woff2` (+ `OpenSauceSans-OFL.txt`) | `kow/packages/shared/src/assets/fonts/` | `a54b531c` |
| `../../assets/brand/kownip-wordmark-nav.svg` | `kow/design/branding/kit/wordmark/` | `a54b531c` |
| `../../assets/brand/kownip-mark.svg` | `kow/design/branding/kit/mark/` | `a54b531c` |

To re-copy, from this repo's root with the kownip repo beside it:

```sh
K=../kownip-server/kow
cp $K/packages/shared/src/tokens/{kow.css,schemes.css} src/styles/kow/
cp $K/packages/shared/src/assets/fonts/{inter-latin-wght-normal.woff2,open-sauce-sans-bold-latin.woff2,OpenSauceSans-OFL.txt} src/assets/fonts/
cp $K/design/branding/kit/wordmark/kownip-wordmark-nav.svg $K/design/branding/kit/mark/kownip-mark.svg src/assets/brand/
```

Then update the commit column (`git -C ../kownip log -1 --format=%h`) and run `npm run build`.

kow has a dark theme only, so the site is dark only too (Starlight's theme picker is removed).

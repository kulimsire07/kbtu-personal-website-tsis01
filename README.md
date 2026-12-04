# Eleonora Tursynkul — Personal Website (KBTU · Software Engineering · TSIS #01)

A trilingual (Kazakh · Russian · English) personal website built through a documented vibe-coding workflow:
requirements → design → Bolt.new prototype → refinement → testing → agentic review → launch.

- **Live site:** https://eleonora-tursynkul.freedev.app (verified 2026-12-04, HTTPS)
- **Hosting:** InfinityFree free subdomain (static files in `htdocs/`)
- **Vibe-coding platform:** Bolt.new (free plan), first version saved in `prototype/bolt-v1/`

## Repository map
| Path | Purpose |
|---|---|
| `htdocs/` | **Everything that is deployed** (mirrors InfinityFree `htdocs/` 1:1) |
| `htdocs/index.html` | Single semantic page; every text node has a `data-i18n` key |
| `htdocs/css/styles.css` | Design tokens, responsive layout, reduced-motion support |
| `htdocs/js/i18n.js` | Language engine (`?lang=` → localStorage → browser → `en`) |
| `htdocs/js/nav.js` | Menu, progress bar, scroll reveal, Journey stepper, lightbox |
| `htdocs/js/contact.js` | Contact form validation + Web3Forms (fetch) + offline fallback |
| `htdocs/locales/{kk,ru,en}.json` | All translatable text (same keys in every file) |
| `htdocs/assets/` | Own photos and artwork (EXIF/GPS removed), favicon |
| `htdocs/.htaccess` | HTTPS 301 redirect, security headers, caching |
| `docs/` | Requirements, privacy review, design, UML (Mermaid), checkpoints, defects, AI evidence |
| `prototype/bolt-v1/` | First usable output of Bolt.new (not deployed) |
| `tests/` | Automated checks (`node --test`) |
| `screenshots/` | Evidence for the report |

## Run locally
The site loads JSON with `fetch`, so it must be served over HTTP (opening the file directly will not translate):

    cd htdocs
    python3 -m http.server 8080
    # open http://localhost:8080

Alternative: `npx --yes serve -l 8080 htdocs`

## Tests

    node --test tests/site-checks.test.mjs

## Deploy
Upload the **contents** of `htdocs/` (including the hidden `.htaccess`) to InfinityFree → File Manager → `htdocs/`.

## Licence
Code: MIT (see `LICENSE`). Photos and artwork: © Eleonora Tursynkul, all rights reserved.
Third-party components: see `THIRD_PARTY_LICENSES.md`.

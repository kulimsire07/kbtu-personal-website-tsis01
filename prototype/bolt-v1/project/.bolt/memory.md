# Project memory

## Product intent & audience

- Project is a plain static website (no framework) that is deployed via a publish pipeline expecting `npm run build`.
- Site includes language files, indicating multi-language / i18n support.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred beyond basic static-page structure (HTML page + styles + scripts + language files).

## Decisions, constraints & rationale

- Keep the zero-framework setup intact; no build tooling (no bundler) introduced.
- Deployment requires a `build` script; added one that copies site files (page, styles, scripts, language files) into `dist` for publishing — no behavioral change to site code.
- `DEFAULT_TO_DEV` framework setting noted.

## Open questions & assumptions

- Assume the static site needs no preprocessing/optimization in the build step (plain copy is sufficient).
- Audience, purpose, and design direction of the site are still unknown.
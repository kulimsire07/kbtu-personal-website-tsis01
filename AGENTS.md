# AGENTS.md — instructions for AI coding agents

## Scope
Static trilingual personal website for Eleonora Tursynkul (KBTU, Information Systems).
Only files in `htdocs/` are deployed. Do not add a backend, a build step or a framework.

## Context to read first
1. `docs/01-requirements.md`: FR, NFR, user stories, acceptance criteria (AC-01…AC-13)
2. `docs/02-content-privacy.md`: what may and may not be published
3. `docs/03-design.md`: architecture, language switching, design decisions

## Commands

    cd htdocs && python3 -m http.server 8080   # local preview
    node --test tests/site-checks.test.mjs                          # automated checks

## Conventions
- Vanilla HTML5 / CSS3 / ES6 modules. No dependencies at runtime except Google Fonts and the Web3Forms API.
- Every visible string lives in `htdocs/locales/{kk,ru,en}.json`; all three files must have **identical keys**.
- Markup uses `data-i18n="key"` (text) and `data-i18n-attr="attr:key;attr2:key2"` (only `alt`, `aria-label`, `placeholder`, `content`, `title`).
- Dynamic text is written with `textContent`. **Never use `innerHTML`, `eval` or inline event handlers.**
- External links: `target="_blank" rel="noopener noreferrer"` + localized "(opens in a new tab)" text.
- Colours come from CSS custom properties in `:root`; text contrast must stay ≥ 4.5:1.
- Respect `prefers-reduced-motion`; `[hidden]` must always win over component `display` rules.
- Commit messages: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `style:`, `chore:`).

## Hard rules (privacy & honesty)
- Never invent facts, awards, metrics, dates or quotes. Only use content from `docs/` or the author.
- Never publish: student ID, date of birth, phone, home address, IIN, grades, documents, photos of other people.
- No login page, no cookies, no analytics.
- The Web3Forms access key in `js/contact.js` is a public client key; no other secrets may be committed.

## Acceptance criteria (summary)
Language switch keeps scroll position and updates `lang`, title and description (AC-01, AC-02) ·
chronological journey (AC-03) · safe project links (AC-04) · accessible lightbox with Escape (AC-05) ·
localized form validation and failure fallback (AC-06, AC-07) · skip link (AC-08) · localized alt text (AC-09) ·
no horizontal scroll at 320–375 px (AC-10) · HTTPS redirect (AC-11) · privacy statement (AC-12) ·
keyboard-operable Journey stepper (AC-13).

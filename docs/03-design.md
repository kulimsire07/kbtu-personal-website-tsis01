# 03 — Software Design

## 1. Sitemap (single page, anchored sections)

    index.html (?lang=kk|ru|en)
    ├── #top        Hero (name, role, intro, portrait)
    ├── #journey    Journey timeline (Atyrau → Astana → Almaty/KBTU → Master's)
    ├── #education  Education (KBTU · Information Systems · Binom School)
    ├── #subjects   Completed subjects (4 cards)
    ├── #projects   Projects (Koktem Park Hotel · RentLook)
    ├── #creative   Creative & Hobbies (gallery + lightbox, riding, reading, writing)
    ├── #plans      Future plans
    ├── #contact    Contact form + GitHub / LinkedIn
    └── footer      Privacy statement · © · language switcher

## 2. Low-fidelity wireframes

**Desktop (≥ 1024 px)**

    ┌──────────────────────────────────────────────────────────────┐
    │▓▓▓▓▓▓▓░░░░░░░░ reading progress bar                          │
    │ E.T.  Journey Education Subjects Projects Creative Contact   │
    │                                          ҚАЗ | РУС | ENG     │  ← sticky glass nav
    ├──────────────────────────────────────────────────────────────┤
    │  Eleonora Tursynkul (serif H1)          ┌────────────┐        │
    │  Information Systems student · KBTU     │  portrait  │        │
    │  short intro paragraph                  │            │        │
    │  [View projects] [Contact]              └────────────┘        │
    ├──────────────────────────────────────────────────────────────┤
    │  Journey  ●──── Atyrau ────●──── Astana ────●──── KBTU ────○  │
    ├──────────────────────────────────────────────────────────────┤
    │  Subjects  [card] [card] [card] [card]                        │
    │  Projects  [ Koktem Park Hotel ] [ RentLook ]                 │
    │  Creative  [art1] [art2] [horse]  + reading / writing text    │
    │  Plans     text block                                         │
    │  Contact   [name][email][message][Send]   GitHub · LinkedIn   │
    │  Footer    privacy statement                                  │
    └──────────────────────────────────────────────────────────────┘

**Mobile (375 px)**

    ┌─────────────────────┐
    │▓▓▓░░░ progress      │
    │ E.T.  ҚАЗ|РУС|ENG ☰ │
    ├─────────────────────┤
    │   ┌───────────┐     │
    │   │ portrait  │     │
    │   └───────────┘     │
    │ Eleonora Tursynkul  │
    │ IS student · KBTU   │
    │ [Projects][Contact] │
    ├─────────────────────┤
    │ ● Atyrau            │
    │ │                   │  ← vertical timeline
    │ ● Astana            │
    │ │                   │
    │ ● KBTU              │
    ├─────────────────────┤
    │ [subject card]      │  ← one column
    │ [project card]      │
    │ [art1] [art2]       │  ← 2-column gallery
    │ [contact form]      │
    └─────────────────────┘

## 3. Architecture
Static client-side site, no backend, no build step.
- **index.html:** semantic landmarks (header, nav, main, section, footer); every text node has a data-i18n key; English text is inline as the no-JS fallback.
- **css/styles.css:** design tokens as CSS custom properties, mobile-first, prefers-reduced-motion.
- **js/i18n.js:** loads locales/{lang}.json, applies textContent, alt, aria-label, placeholder, title, meta description and html lang.
- **js/nav.js:** mobile menu, active-section highlight, reading-progress bar, IntersectionObserver reveal, lightbox.
- **js/contact.js:** validation, honeypot, fetch POST to Web3Forms, aria-live status, offline fallback.
- **htdocs/.htaccess:** HTTP → HTTPS 301 redirect, security headers.

## 4. Language-switching mechanism & storage
Resolution order: ?lang= → localStorage "lang" → navigator.language (kk/ru) → en.
On switch: fetch the dictionary (cached in memory) → update DOM via textContent → update html lang, title, meta description → save to localStorage → history.replaceState to ?lang=xx (no reload, so the scroll position is kept).
**Storage:** only one localStorage key (lang); no cookies; no server-side storage.

## 5. Design decisions & trade-offs
| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Vanilla HTML/CSS/ES6, no framework | React/Vite, Tailwind | + tiny, fast, uploads directly to InfinityFree, easy to explain line by line; − more manual code, no component system |
| DD-02 | Translations in separate JSON files loaded with fetch | Inline JS object; three separate HTML pages | + content separated from presentation, one structure for all languages; − needs HTTP (does not work from file://), one extra request per language |
| DD-03 | Web3Forms AJAX for the contact form | PHP mail(), mailto: only | + works on static hosting, no email exposed; − depends on a third-party service, so an offline fallback is required |
| DD-04 | Single page with anchors | Multi-page site | + language switch never loses position, simple navigation; − longer page, so a progress bar and sticky nav are needed |

## 6. Reuse & licences
Google Fonts (Playfair Display, Inter — SIL OFL 1.1); Web3Forms API (third-party service, free tier). No other third-party code. Details in THIRD_PARTY_LICENSES.md.

## 7. UML (editable Mermaid sources)
- docs/diagrams/sequence-language-switch.mmd: sequence diagram
- docs/diagrams/sequence-contact-form.mmd: sequence diagram
- docs/diagrams/component-diagram.mmd: component diagram

## 9. Iteration 2 — "Scrapbook Collage" (v2.0, 2026-12-5)
- **New structure:** hero collage → about (note + polaroids) → journey (+ school photos) → education + skills & certifications → experience (phone-frame videos) → projects + achievements → creative (drawings, riding, playlist records, bookshelf) → plans → contact.
- **Theme:** pink and sage paper bands with wavy edges, taped polaroids, grid-paper notes with a clip, hand-drawn arrows/labels, stickers from the author's own photos (CSS drop-shadow outline). References were mood inspiration only.
- **Engineering:** optional media hides itself if missing; videos load lazily (preload none, poster), play only when visible and never under prefers-reduced-motion, with a pause button; a media script strips EXIF/GPS and resizes photos, compresses videos.

| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-06 | Original "Scrapbook Collage" theme from the author's own life | Inside Out theme; copying a reference design; generic style | + consistent, personal, copyright-safe · − heavier media, needs lazy loading and compression |
| DD-07 | Evolve the same repository to v2.0 | Delete and restart | + keeps the evidence trail and tags · − old screenshots labelled "before" |

# 05 — Defects Log

| ID | Found in | Found by | Severity | Description | Fix | Status |
|---|---|---|---|---|---|---|
| D-01 | Bolt v1 · css/styles.css | Author (manual check) | High | `.lightbox { display: grid; }` overrode the HTML `[hidden]` attribute, so the dark lightbox overlay with the close button covered the whole site on load. | Global rule `[hidden] { display: none !important; }`; lightbox opened/closed only through the `hidden` property. | Fixed (v1.0) |
| D-02 | Bolt v1 · css/styles.css | Author | Medium | Typo in the CSS reset: `- { margin: 0; }` instead of `* { margin: 0; }`, so default margins were not reset. | Corrected selector to `*`. | Fixed (v1.0) |
| D-03 | Bolt v1 · Journey | Author | Low (UX) | The Journey timeline was a static list and did not let the visitor explore stages. | Rebuilt as an interactive, keyboard-operable stepper (ARIA tabs, arrows, swipe, progress line); vertical on phones. | Fixed (v1.0) |
| D-04 | Bolt v1 · Journey text (RU) | Author (fact check, risk R-01) | High (false claim) | The AI invented the sentence "School years in Atyrau, where my love for drawing began", which is not a verified fact. | Replaced with verified text only ("studied at a gymnasium until 2022"). | Fixed (v1.0) |
| D-05 | Bolt v1 · Journey labels | Author (translation review) | Medium | Labels "2024–PRESENT" and "NEXT" stayed in English on the Russian version (incomplete translation, T5). | All labels moved to `locales/*.json`; automated test checks key parity. | Fixed (v1.0) |
| D-06 | v1.0 refinement · mobile 320 px | Automated browser check | Low | Decorative frame behind the portrait caused 2 px horizontal scroll at 320 px. | Narrower portrait on phones + `overflow-x: clip` on body. | Fixed (v1.0) |
| D-07 | v1.0 refinement · index.html | Author (W3C preparation) | Low | `role="tabpanel"` was placed on `<article>`, which ARIA in HTML does not allow (validator error). | Journey panels changed to `<div role="tabpanel">`. | Fixed |
| D-08 | v1.0 refinement · index.html | Author (W3C preparation) | Low | Redundant `role="list"` on `<ul>` (validator warning). | Attribute removed; list styling moved to classes. | Fixed |
| D-09 | v1.0 · index.html line 336 | W3C Nu HTML Checker | Low | `autocomplete="off"` on the honeypot `<input type="checkbox">`: the attribute is only allowed on text-like input types (1 validator error). Not caught by the automated tests. | Attribute removed; HTML re-validated with 0 errors. | Fixed |

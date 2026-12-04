# 06 — Test Plan, Execution & Results

**Tester:** Eleonora Tursynkul (author) · **Peer tester:** see `docs/07-peer-test.md`
**Environments:** local `http://localhost:8080` (Iteration 2) and live `https://eleonora-tursynkul.freedev.app` (Iteration 3)
**How to record:** replace ☐ with ✅ Pass or ❌ Fail, add the date and the screenshot file name. A failed test goes into `docs/05-defects-log.md`.

## A. Automated checks — `node --test tests/site-checks.test.mjs`
16 automated checks (AT-01…AT-16): locale key parity, untranslated strings, Kazakh letters, document basics, skip link, alt/width/height, labels, anchors, missing files, safe external links, no innerHTML/eval, no private data, .htaccess HTTPS + CSP, unit tests for language resolution and form validation.
Result: ☐ (paste the summary line, e.g. "# pass 16 / # fail 0") · Evidence: `03-node-tests.png`, `docs/test-results/automated-tests.txt`

## B. Manual test cases
| ID | Area | Traces to | Steps | Expected result | Result | Evidence |
|---|---|---|---|---|---|---|
| TC-01 | Navigation | FR-11, US-01 | Click each menu item (Journey → Contact). | Page scrolls to the right section; the active item is underlined; the sticky header stays visible. | ✅ | 03-tc01-nav.png |
| TC-02 | Language switching | AC-01, NFR-07 | Scroll to Projects in ENG, click ҚАЗ, then РУС. | All text, the tab title and `<html lang>` change; the view stays at Projects. | ✅ | 03-tc02-lang-switch.png |
| TC-03 | Language persistence | AC-02 | Choose РУС, reload (Cmd+R); then open `?lang=kk`. | After reload: Russian. With `?lang=kk`: Kazakh. | ✅ | 03-tc03-persist.png |
| TC-04 | Journey stepper | AC-03, AC-13 | Click "Астана"; then focus a stage with Tab and press → / ← / Home / End. | Stages are in order Atyrau → Astana → Almaty → Master's; one panel visible; counter and progress line update. | ✅ | 03-tc04-journey.png |
| TC-05 | Links | AC-04 | Click "View on GitHub" (Koktem Park Hotel), the LinkedIn and the GitHub profile links. | Each opens in a new tab at the correct page; no broken links. | ✅ | 03-tc05-links.png |
| TC-06 | Lightbox | AC-05 | Click a drawing; press Escape. Repeat with the keyboard (Tab to the image, Enter). | Image opens large with a caption; Escape closes it; focus returns to the image. | ✅ | 03-tc06-lightbox.png |
| TC-07 | Form validation | AC-06 | Submit an empty form; then an email without "@" (test in KK and RU). | Localized errors under each field + summary message; nothing is sent. | ✅ | 03-tc07-form-errors.png |
| TC-08 | Form sending | AC-07, FR-09 | Fill in valid data and send. | "Thank you! Your message has been sent." The e-mail arrives in the owner's inbox. | ✅ | 03-tc08-form-success.png, 03-tc08-inbox.png |
| TC-09 | Error handling | AC-07 | DevTools → Network → "Offline", then send the form. | Localized "offline" message + LinkedIn/GitHub fallback links; the page does not break. | ✅  | 03-tc09-offline.png |
| TC-10 | Keyboard accessibility | AC-08, NFR-02 | Reload, press Tab once, then Enter; continue through the page with Tab only. | "Skip to content" appears and jumps to the main content; every control is reachable with a visible focus ring. | ✅ | 03-tc10-skip-link.png |
| TC-11 | Accessibility audit | AC-09, NFR-02 | Lighthouse (Mobile) → Accessibility; inspect an image `alt` in ҚАЗ. | Accessibility ≥ 90; alt text is in the selected language. | ✅ | 03-lighthouse-local.png |
| TC-12 | Responsive layout | AC-10, NFR-01 | DevTools device mode: 320 px, iPhone 12 Pro (390), iPad (768), desktop 1440. | No horizontal scroll; burger menu on phones; Journey vertical on phones; readable text. | ✅ | 03-tc12-mobile.png |
| TC-13 | Browser compatibility | NFR-09 | Open the site in Chrome and Safari (and Safari on an iPhone if available). | Same layout and behaviour; fonts and Kazakh letters render. | ✅ | 03-tc13-safari.png |
| TC-14 | Deployed-site checks | AC-11, AC-12, NFR-08 | Open `http://eleonora-tursynkul.freedev.app`; check every language, all photos, the form and the privacy statement on the live site. | Redirects to `https://`; padlock shown; Kazakh letters correct; no missing assets; privacy statement visible. | ✅ Pass (2026-12-04, live) | 04-live-https.png |

## C. Static validation & quality 
| Check | Tool | Result | Evidence |
|---|---|---|---|
| HTML validity | validator.w3.org (upload `htdocs/index.html`) | ✅ 0 errors after fix D-09 (first run: 1 error) | 03-w3c-html-before-fix.png, 03-w3c-html.png |
| CSS validity | jigsaw.w3.org/css-validator (upload `htdocs/css/styles.css`) | ✅ 0 errors · 20 warnings (vendor prefixes, expected) | 03-w3c-css.png |
| Lighthouse (local, mobile) | Chrome DevTools | ✅ Perf 95 · A11y 100 · Best Pr. 100 · SEO 100 | 03-lighthouse-local.png |

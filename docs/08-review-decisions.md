# 08 — Code Review Decisions (T7)

## Summary
- **Accepted (3):** CR-03 (safe guard on `botcheck` lookup), CR-05 (`try/catch` around `history.replaceState`), CR-08 (verify CSP/headers and HTTPS 301 redirect on live hosting).
- **Adjusted (1):** CR-01 (accept resetting `fallback.hidden = true` on new form submit, lower severity from High to Low, reject claim that network errors are unhandled).
- **Rejected (1 primary + notes on Low items):** CR-02 (rejected: `tabindex="-1"` + off-screen `.form__hp` avoids keyboard focus traps, and Lighthouse Accessibility scored 100; CR-04, CR-06, CR-07 also kept as-is with rationale).

## Detailed Decisions

### CR-01 — Adjusted (Severity: High -> Low; partial accept)
- **Code check:** `htdocs/js/contact.js:126-130` already catches fetch/network failures and shows `contact.errorSend` + `fallback`. However, `fallback.hidden = true` is not reset at the start of the `submit` handler (`htdocs/js/contact.js:76-101`).
- **Decision:** Accept hiding `fallback` at the beginning of `submit`, downgrade severity to **Low** (minor UX polish), reject the claim that network failures are uncaught.

### CR-02 — Rejected
- **Code check:** `<input id="cf-botcheck" type="checkbox" tabindex="-1">` is inside `.form__hp` (`position: absolute; left: -10000px`, `htdocs/css/styles.css:386`) and `aria-hidden="true"` (`htdocs/index.html:334`). Mobile Lighthouse Accessibility scored **100**.
- **Decision:** Reject changing the honeypot structure; it does not trap keyboard focus and passes accessibility checks.

### CR-03 — Accepted
- **Code check:** `htdocs/js/contact.js:81` reads `form.elements.namedItem('botcheck').checked`.
- **Decision:** Accept adding a safe guard `Boolean(form.elements.namedItem('botcheck')?.checked)` and confirm HTML validity.

### CR-04 — Rejected (keep as-is)
- **Code check:** `htdocs/js/contact.js:113-114` sets `from_name: 'eleonora-tursynkul.freedev.app'` and `subject: 'New message from personal website'`.
- **Decision:** Keep intentional deployment metadata for Web3Forms delivery.

### CR-05 — Accepted
- **Code check:** `htdocs/js/i18n.js:109` calls `window.history.replaceState(...)` without `try/catch`.
- **Decision:** Accept wrapping `replaceState` in `try/catch` so sandboxed or restricted environments do not abort language switching.

### CR-06 & CR-07 — Rejected (keep as-is)
- **Code check:** Journey panels use `hidden` (`display: none !important` in `styles.css:37`) and `nav.js` updates counter and lightbox on `onLanguageChange`.
- **Decision:** Keep current implementation; no defect confirmed.

### CR-08 — Accepted (deployment verification item)
- **Code check:** `htdocs/.htaccess:28-34` defines CSP and security headers.
- **Decision:** Accept verifying header delivery and HTTPS 301 redirect on live hosting during deployment.

## Peer Test Note
- Live external peer tester was not available during this session; observations are documented from code review, automated checks (`16/16` pass), W3C/Lighthouse validation, and self-testing.

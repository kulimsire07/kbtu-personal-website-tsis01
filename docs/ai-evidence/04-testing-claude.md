# Exchange 04 — Testing
Tool: Gemini (helped run the manual tests; the test plan, automated checks and validator steps came from Claude) · Date: 2026-12-04
Stage: Testing (manual test plan TC-01..TC-13, static validators, Lighthouse, AI evidence)

## Prompt

Help complete manual testing (TC-01..TC-13) on http://localhost:8080 according to docs/06-test-plan.md, organize screenshots via `shot`, update test results in `06-test-plan.md`, and run W3C HTML/CSS validators plus Chrome DevTools Lighthouse checks.

## Response

Provided step-by-step guidance for executing test cases on http://localhost:8080, saving screenshots into `screenshots/` with `shot`, marking `✅ Pass` / `❌ Fail` in `docs/06-test-plan.md`, running Nu Html Checker, W3C CSS Validator, and Lighthouse, and recording findings without modifying application code mid-run.

## My evaluation
- Used: `docs/06-test-plan.md`, `shot` helper in `zsh`, Chrome DevTools (Network Offline, device viewport emulation including 320px/375px, Lighthouse), Nu Html Checker, and W3C CSS Validator.
- Verified: ran manual checks and static validation on `http://localhost:8080` (HTML validator: 1 error on `autocomplete` attribute for checkbox in `index.html`; CSS validator: 0 errors, 20 warnings; Lighthouse mobile local: Performance 95, Accessibility 100, Best Practices 100, SEO 100).
- Next to verify: run `node --test tests/site-checks.test.mjs` and record the exact pass/fail counts alongside the remaining manual test cases and peer review notes.
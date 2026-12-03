# Exchange 01 — Planning
Tool: Claude (claude.ai) · Model: Claude Opus 5.5 · Date: 2026-12-03
Stage: Planning (phases, requirements baseline, design, Bolt.new prompt)
Attachment sent with the prompt: Lesson_14 - Software Engineering - TSIS_01.pdf (assignment brief)

## Prompt

Act as a software engineering advisor. I am planning my individual trilingual personal portfolio website (Kazakh, Russian, English) for my KBTU Software Engineering course (TSIS #01).

My defined project context and constraints:
- Content: Education timeline (Atyrau Gymnasium -> Binom School named after Alikhan Bokeikhan in Astana -> KBTU Information Systems in Almaty), 4 completed subjects, 2 selected projects (Koktem Park Hotel and RentLook), creative hobbies (still-life drawing, horseback riding, reading Elif Shafak, poetry/songwriting), and Master's degree plans.
- Hosting: InfinityFree free subdomain over HTTPS (static files in htdocs/, no Node.js runtime, PHP mail() disabled, strict file/inode limits).
- Privacy & Security: Zero private identifiers (no phone, address, IIN, grades, passwords), no fake/cosmetic login page, static contact form via Web3Forms with offline fallback.
- Quality: Responsive desktop (1440px) and mobile (375px), WCAG 2.1 AA accessibility, UTF-8 Kazakh glyph integrity.

Before I write any code, help me structure a clean planning baseline:
1. Validate my scope and identify the top 4 technical/privacy risks with mitigations.
2. Suggest a concise set of core functional (FR) and non-functional (NFR) requirements.
3. Recommend the simplest maintainable architecture that fits InfinityFree's static limits and separates translations from HTML markup.


## Response

### 1. Scope Validation & Top 4 Risks
Your scope is well-bounded for a free static hosting environment. Explicitly excluding authentication is the right engineering decision here because all published items are public and cosmetic login screens add zero security value.

Key risks and mitigations:
1. **Disabled PHP `mail()` on InfinityFree:** Server-side mail scripts fail silently on free shared hosting.
   - *Mitigation:* Use a static HTTPS form endpoint (Web3Forms) via AJAX with client-side validation, a hidden honeypot field, and a graceful fallback displaying direct GitHub/mailto links if offline.
2. **Kazakh & Cyrillic Encoding / Font Fallback Issues:** Special Kazakh glyphs (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) can break or mismatch fonts if encoding or font subsets are misconfigured.
   - *Mitigation:* Enforce `<meta charset="UTF-8">`, dynamic `<html lang="kk|ru|en">`, and Cyrillic-extended Google Fonts (`Inter` + `Playfair Display`), then verify live rendering on the deployed subdomain.
3. **InfinityFree Hosting Limits & SSL Scope:** Free accounts enforce file/inode limits, no Node.js runtime, and wildcard SSL only on direct subdomains (excluding `www.`).
   - *Mitigation:* Keep the codebase pure static (zero `node_modules` uploaded), optimize all 4 local images under 300 KB, and enforce non-`www` HTTPS redirects via `htdocs/.htaccess`.
4. **Accidental Privacy / Third-Party Consent Leaks:** Publishing personal identifiers or photos containing unconsented bystanders violates privacy requirements.
   - *Mitigation:* Classify all personal data as Public/Private/Omitted before implementation, use only solo personal photos and original artwork, and add an automated test checking for accidental phone/secret patterns.

### 2. Recommended Requirements Baseline
- **Functional Requirements (Core):**
  - `FR-01 / FR-02`: Complete KK/RU/EN localization (`locales/kk.json`, `ru.json`, `en.json`) with a persistent language switcher preserving scroll position, `<html lang>`, `<title>`, `<meta description>`, `localStorage`, and `?lang=`.
  - `FR-03 – FR-06`: Chronological Journey/Education timeline, Completed Subjects, 2 real Projects with roles and safe links, Creative/Hobbies gallery with keyboard-accessible lightbox, and Future Plans.
  - `FR-07 / FR-08`: Validated Web3Forms contact form with `aria-live="polite"` feedback, offline fallback, and a concise trilingual Privacy Statement.
- **Non-Functional Requirements (Core):**
  - `NFR-01` Responsiveness (320px–1920px, zero horizontal scroll).
  - `NFR-02` Accessibility (WCAG 2.1 AA contrast >= 4.5:1, skip-to-content link, semantic landmarks, `alt` text, `prefers-reduced-motion`).
  - `NFR-03` Security & Privacy (HTTPS-only 301 redirect, `textContent` instead of `innerHTML` to prevent DOM XSS, `rel="noopener noreferrer"`).
  - `NFR-04` Maintainability (strict separation of markup, styles, logic, and JSON locale files; automated `node --test` checks).

### 3. Recommended Static Architecture
Adopt a **zero-build static architecture**:
- `index.html` — Semantic HTML5 single-page layout with `data-i18n` hooks.
- `css/styles.css` — Responsive editorial styling without heavy runtime frameworks.
- `js/i18n.js`, `js/nav.js`, `js/contact.js` — Modular vanilla ES6 JavaScript.
- `locales/kk.json`, `locales/ru.json`, `locales/en.json` — UTF-8 translation dictionaries kept completely separate from presentation.
- `assets/` — 4 optimized local images (`profile.jpg`, `art1.jpg`, `art2.jpg`, `horse.jpg`).
- `tests/site-checks.test.mjs` — Zero-dependency `node:test` script to verify 100% translation key parity and basic integrity before deployment.

Next step: freeze your requirements and privacy classification in `docs/`, create Mermaid/PlantUML diagrams for the component architecture and language-switching flow, and then generate your initial v1 prototype.

## My evaluation
- **Used:** Risk breakdown (InfinityFree SSL/mail limits, Kazakh UTF-8 checks), core FR/NFR structure, and the zero-build static architecture separating `locales/*.json` from HTML.
- **Changed / Expanded:** Expanded the baseline into 11 formal functional requirements, 9 non-functional requirements, 8 user stories with Given/When/Then acceptance criteria (`AC-01..AC-12`), and a 3-iteration backlog in `docs/01-requirements.md`.
- **Verified:** Confirmed InfinityFree hosting limits (disabled PHP `mail()`, non-`www` HTTPS scope) and committed T1–T3 
documentation (`docs/01-requirements.md` – `docs/04-checkpoints-log.md` and Mermaid diagrams) before generating any code.
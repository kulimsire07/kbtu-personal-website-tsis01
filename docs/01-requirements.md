# 01 — Requirements Baseline & Agile Plan
**Project:** TSIS #01 — Vibe-Coded Personal Website
**Author:** Eleonora Tursynkul · KBTU · Information Systems
**Baseline version:** 0.1 — written 2026-12-03, BEFORE any code generation

## 1. Target audience
- **A1** KBTU instructors and teaching assistants assessing TSIS #01
- **A2** Internship recruiters and mentors looking for IS / SE candidates
- **A3** Classmates and project teammates

## 2. User goals
- **G1** Understand who Eleonora is within 30 seconds (name, university, major).
- **G2** See her education path, completed subjects and two real projects with her exact role.
- **G3** Read every section in Kazakh, Russian or English.
- **G4** Contact her without seeing any private personal data.

## 3. Scope
Single-page static website (anchored sections), three languages (KK/RU/EN), contact form via Web3Forms, deployment on a free InfinityFree HTTPS subdomain, public GitHub repository.

## 4. Constraints
- **C1** Free tools only: Bolt.new free plan, InfinityFree free hosting, GitHub free. Nothing purchased.
- **C2** Static hosting: no Node.js runtime; PHP `mail()` is disabled on InfinityFree free hosting.
- **C3** Deadline 2026-12-06 23:59:59.
- **C4** Individual work; every claim must be truthful and verifiable.

## 5. Exclusions (out of scope)
- No login / authentication (no private content is published, so no access control is needed; a cosmetic login would earn no credit).
- No CMS, blog, comments, analytics, cookies or tracking.
- No student ID, date of birth, phone number, home address, IIN, grades or documents.

## 6. Risks
| ID | Risk | L | I | Mitigation |
|---|---|---|---|---|
| R-01 | AI-generated text contains fabricated claims | H | H | Review every sentence against the verified profile facts; remove anything unverifiable |
| R-02 | Kazakh / Russian translation sounds machine-made or is wrong | M | H | Manual review by the author (native speaker) + peer check |
| R-03 | InfinityFree outage or unreachable IP | M | M | Source on GitHub + local backup; record as a known limitation |
| R-04 | Contact form spam | M | L | Honeypot field + Web3Forms server-side filtering |
| R-05 | Bolt.new free tokens exhausted | M | M | One well-specified prompt; v1 exported and committed immediately |
| R-06 | Oversharing personal data | L | H | Public / private / omitted classification (doc 02) |
| R-07 | Large photos slow on mobile | M | M | Compress images, set width/height, lazy-load below the fold |

## 7. Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | Hero section shows full name, role ("Information Systems student at KBTU"), a short introduction and the portrait photo. |
| FR-02 | A language switcher ҚАЗ / РУС / ENG is always visible in the sticky navigation; the choice persists via `localStorage` and the `?lang=` URL parameter. |
| FR-03 | A chronological Journey timeline shows Atyrau (gymnasium, until 2022) → Astana (Binom School named after Alikhan Bokeikhan, 2022–2024) → Almaty (KBTU, 2024–present) → next step (Master's). |
| FR-04 | Education section states KBTU, the Information Systems major and the previous high school. |
| FR-05 | Completed subjects section lists 4 subjects, each with an accurate 1–2 sentence description. |
| FR-06 | Projects section shows 2 projects (Koktem Park Hotel; RentLook) with role, stack/methods and a safe public link where one exists. |
| FR-07 | Creative & Hobbies section shows still-life drawings, horseback riding, reading (Elif Shafak collection) and poetry/songwriting; gallery images open in an accessible lightbox. |
| FR-08 | Future Plans section describes finishing the Bachelor's degree and pursuing a Master's degree. |
| FR-09 | Contact form (name, email, message) validates input with localized messages, includes a honeypot, sends via Web3Forms (AJAX) and shows success / error / offline-fallback states. |
| FR-10 | Footer shows GitHub and LinkedIn links and a short privacy statement. |
| FR-11 | Navigation highlights the current section; a reading-progress bar shows scroll progress. |

## 8. Non-functional requirements
| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px with no horizontal scrolling. |
| NFR-02 | Accessibility | WCAG 2.1 AA: text contrast ≥ 4.5:1, full keyboard use, skip link, landmarks, one `<h1>`, alt text, visible focus, `prefers-reduced-motion` respected. |
| NFR-03 | Performance | Lighthouse (mobile) Performance ≥ 90; images lazy-loaded below the fold; no JS framework. |
| NFR-04 | Privacy | No private identifiers published; the only personal data processed is what a visitor voluntarily types into the form. |
| NFR-05 | Security | HTTPS-only (301 redirect); dynamic text written with `textContent`, never `innerHTML`; external links use `rel="noopener noreferrer"`; no secrets in the repo (the Web3Forms access key is a public client key by design). |
| NFR-06 | Maintainability | All text lives in `locales/*.json`, separate from markup; no build step; README.md + AGENTS.md; automated tests with `node --test`. |
| NFR-07 | Usability | Language can be changed in one click from any section without losing the scroll position. |
| NFR-08 | Internationalisation | UTF-8; correct `<html lang>`; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly on the deployed site. |
| NFR-09 | Compatibility | Works in the latest Chrome, Safari (macOS + iOS) and Firefox. |

## 9. User stories & acceptance criteria (Given / When / Then)
**US-01** As an instructor, I want to switch between Kazakh, Russian and English from any section, so that I can read in my preferred language.
- **AC-01** Given the page is open in English at `#projects`, When I click "ҚАЗ", Then all visible text, `<html lang>`, `<title>` and the meta description change to Kazakh, And the view stays at `#projects`.
- **AC-02** Given I selected Russian earlier, When I reload the page or open it with `?lang=ru`, Then it opens in Russian.

**US-02** As a recruiter, I want to see the education path chronologically, so that I quickly understand her background.
- **AC-03** Given the page is loaded, When I reach the Journey section, Then I see Atyrau → Astana (Binom School, 2022–2024) → KBTU Information Systems (2024–present) in this order.

**US-03** As a recruiter, I want to see real projects with her role, so that I can judge her skills.
- **AC-04** Given the Projects section, When I activate the Koktem Park Hotel link, Then the GitHub repository opens in a new tab with `rel="noopener noreferrer"`.

**US-04** As a visitor, I want to view her artwork in a larger size, so that I can appreciate the details.
- **AC-05** Given the Creative section, When I click or press Enter on an artwork, Then a lightbox opens with focus inside it; When I press Escape, Then it closes and focus returns to the image.

**US-05** As a visitor, I want to send her a message without seeing her private contacts.
- **AC-06** Given an empty field or an invalid email, When I submit, Then a localized error is announced in an `aria-live` region and nothing is sent.
- **AC-07** Given valid input, When I submit, Then the message is posted to Web3Forms and a localized success message appears; Given the network fails, Then a localized error with fallback links (LinkedIn / GitHub) appears.

**US-06** As a keyboard or screen-reader user, I want to navigate without a mouse.
- **AC-08** Given the page is loaded, When I press Tab once, Then a "Skip to content" link appears and moves focus to `<main>`.
- **AC-09** Given any content image, Then it has meaningful alt text in the current language.

**US-07** As a mobile visitor, I want a readable layout on my phone.
- **AC-10** Given a 375 px wide viewport, Then there is no horizontal scrolling, the navigation collapses into a menu button and tap targets are ≥ 44 px.

**US-08** As any visitor, I want a secure and transparent site.
- **AC-11** Given I open the `http://` URL, Then I am redirected (301) to `https://`.
- **AC-12** Given the footer, Then a privacy statement explains what the form collects and where it is sent.

## 10. Prioritized product backlog
| PBI | Item | Priority | Iteration | Traces to |
|---|---|---|---|---|
| PBI-01 | Requirements, privacy review, design & UML | Must | 1 | T1–T3 |
| PBI-02 | Bolt.new v1 prototype from the baseline prompt | Must | 1 | FR-01…FR-10 |
| PBI-03 | Semantic single-page structure + content | Must | 1 | FR-01, FR-03…FR-08 |
| PBI-04 | i18n engine + KK/RU/EN dictionaries | Must | 1 | FR-02, NFR-07, NFR-08 |
| PBI-05 | Responsive editorial styling | Must | 1 | NFR-01, NFR-02 |
| PBI-06 | Contact form (Web3Forms) + validation + fallback | Must | 2 | FR-09, NFR-05 |
| PBI-07 | Accessibility pass (skip link, focus, alt, contrast) | Must | 2 | NFR-02 |
| PBI-08 | Automated tests + manual peer test | Must | 2 | T6 |
| PBI-09 | Agentic code review + fixes | Must | 2 | T7 |
| PBI-10 | Deploy to InfinityFree HTTPS + `.htaccess` | Must | 3 | FR-10, NFR-05, AC-11 |
| PBI-11 | Lightbox, progress bar, scroll reveal | Should | 2 | FR-07, FR-11 |
| PBI-12 | Release tag v1.0.0 + report + demo | Must | 3 | T8 |

## 11. Iterations
- **Iteration 1 — Prototype (Dec 3–4):** PBI-01…PBI-05. Goal: a working trilingual local version.
- **Iteration 2 — Quality (Dec 4–5):** PBI-06…PBI-09, PBI-11. Goal: tested, reviewed, accessible.
- **Iteration 3 — Launch (Dec 5–6):** PBI-10, PBI-12. Goal: public HTTPS release and evidence.
Changes after each teacher checkpoint are recorded in `docs/04-checkpoints-log.md`.

## 12. Change log (requirements evolution)
| Version | Date | Change | Reason |
|---|---|---|---|
| 0.1 | 2026-12-03 | Baseline (FR-01…FR-11, NFR-01…NFR-09, US-01…US-08, AC-01…AC-12) | Written before code generation |
| 0.2 | 2026-12-04 | **FR-12 added:** Achievements & milestones section (IELTS; admission with a grant to the Architecture programme at CEU Cardenal Herrera University, Spain; Binom School graduation; project roles). | Required content "achievements" was missing; facts collected from the author after Iteration 1 review |
| 0.2 | 2026-12-04 | **FR-03 changed:** the Journey timeline becomes an interactive stepper (ARIA tabs). **US-09 / AC-13 added.** | Bolt v1 produced a static list (defect D-03) |
| 0.2 | 2026-12-04 | **NFR-04 clarified:** photo metadata (EXIF / GPS location) is removed before publishing. | Privacy review of the real photo files |

**US-09** As a visitor, I want to explore my journey stage by stage, so that the story is easy to follow.
- **AC-13** Given the Journey section, When I click a stage or press → / ← / Home / End on a focused stage, Then that stage becomes selected (`aria-selected="true"`), only its panel is shown, the progress line and the "Stage n of 4" counter update, And on a 375 px screen the stepper is shown vertically.

**v0.4 (2026-12-5) — iteration 2 "Scrapbook Collage" (v2.0):** after teacher/TA feedback that the site must follow one consistent theme, the same repository was evolved (not restarted) with new requirements:
- **NFR-10 Visual consistency:** one original visual theme on every section, without third-party characters or artwork (a film theme, Inside Out, was rejected as Disney/Pixar IP).
- **FR-13 Work experience:** photographer's assistant at Vypusk.kz (March–June 2026); model for nora.sttore with photos and short videos (store permission obtained), videos pausable (WCAG 2.2.2).
- **FR-14 Skills & certifications:** tools and methods; Cisco Networking Academy certificates and module achievements as text with dates (no logos).
- **FR-15 Personal collage:** bookshelf where each book opens like a real cover to show the author and a note («Ұшқан ұя» by Bauyrzhan Momyshuly, Elif Shafak, Kazakh authors), playlist as records sliding out of their sleeves and spinning, linking to Spotify (no audio hosted), drawings, riding and Binom School photos, stickers cut from own photos.

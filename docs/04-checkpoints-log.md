# 04 — Supervision Checkpoints Log

**Honesty note:** no separate teacher/TA sign-off sessions were recorded during this project. Each checkpoint below was therefore performed as a documented **self-checkpoint** against the assignment criteria; the artifacts are in the repository for teacher review at the defense. Any teacher feedback received at the defense will be added here.

| Checkpoint | Artifacts | Date | Teacher / TA feedback | Self-review finding | What changed afterwards | Evidence (commit / file) |
|---|---|---|---|---|---|---|
| #01 Requirements approval | docs/01-requirements.md, docs/02-content-privacy.md | 2026-12-03 | Not recorded | Required content "achievements" had no FR; photo metadata not covered by privacy rules | Requirements v0.2: FR-12 Achievements, NFR-04 clarified (EXIF/GPS removed) | docs/01-requirements.md §12 |
| #02 Design approval | docs/03-design.md, docs/diagrams/*.mmd | 2026-12-03 | Not recorded | Bolt v1 Journey was a static list, which did not match the interactive-timeline goal | FR-03 changed to an ARIA-tabs stepper; US-09 / AC-13 added | docs/05-defects-log.md D-03 |
| #03 Prototype review | prototype/bolt-v1, local site, risks R-01…R-07 | 2026-12-04 | Not recorded | v1 defects: lightbox overlay (D-01), CSS reset typo (D-02), fabricated claim (D-04), untranslated labels (D-05) | Production refactor (Phase 2): all four fixed; risk R-01 confirmed and mitigated | docs/05-defects-log.md D-01…D-06 |
| #04 Quality review | tests (16 automated, TC-01…TC-14), W3C, Lighthouse, peer test, agentic review | 2026-12-04 | Not recorded | W3C errors D-07…D-09; review findings CR-01…CR-08; peer feedback PT-01 | Markup fixes; CR-01 (adjusted), CR-03, CR-05 accepted; CR-02 rejected with evidence; PT-01 micro-interactions | docs/06-test-plan.md, docs/08-review-decisions.md |
| #05 Launch review | live HTTPS site, v1.0.0, report, demo | 2026-12-04/05 | Not recorded | FTPS rejected large text files (D-10); live performance limited by host anti-bot redirects | Plain-FTP upload + password rotation; CSP tightened; limitation documented | docs/05-defects-log.md D-10, docs/06-test-plan.md |

**Update 2026-12-5 — Checkpoint #02 (Design) feedback received:** the teacher/TA said the website must follow one consistent theme. Change: requirements v0.4 (NFR-10, FR-13…FR-15), design decisions DD-06/DD-07, iteration 2 "Scrapbook Collage" released as v2.0.0. A film theme was considered and rejected for copyright reasons.

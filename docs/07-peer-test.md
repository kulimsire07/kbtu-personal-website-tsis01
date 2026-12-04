# 07 — Manual User Testing with Another Person (T6)

- **Tester:** a friend (first name withheld) · not involved in the project
- **Device / format:** the tester's own smartphone, live site https://eleonora-tursynkul.freedev.app
- **Date:** [2026-12-04 or 2026-12-05 — correct if needed]
- **Method:** the tester explored the live site on their own; observations were summarised by the author right after the session (per-task timings were not recorded).

## Observations
| Area | Result | Observation |
|---|---|---|
| First impression / clarity | ✅ | The site felt "cohesive, clear and honest for a student project". |
| Navigation between sections | ✅ | Moved between sections without help. |
| Language switching ҚАЗ / РУС / ENG | ✅ | Switching worked; Kazakh letters displayed correctly. |
| Lightbox (artwork) | ✅ | Opened and closed without problems. |
| Contact options | ✅ | Found the form, LinkedIn and GitHub. Initially described it as contacting "by email"; the site has no public e-mail, so the form was perceived as e-mail contact (acceptable, no change needed). |
| Visual feel | ⚠️ | Asked for the site to be "a bit more beautiful and dynamic" → PT-01. |
| Blocking problems | None | No task blocked the tester. |

## Defects and corrections from this session
| ID | Feedback | Severity | Correction | Commit |
|---|---|---|---|---|
| PT-01 | "more beautiful and dynamic" | Low (UX) | Hero entrance animation, ink-sweep on the name, staggered card reveals, zoom hint on gallery; disabled under reduced motion | 0360111 |

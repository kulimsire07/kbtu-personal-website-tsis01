# 02 — Content Inventory, Privacy & Ethics Review

## 1. Content inventory (all items exist in KK / RU / EN)
| Item | KK | RU | EN | Source | Owner | Licence / permission |
|---|---|---|---|---|---|---|
| Name, intro, journey, education, subjects, projects, plans | ✓ | ✓ | ✓ | Written by the author; AI-assisted drafting, manually reviewed | Eleonora Tursynkul | Own work |
| Navigation labels, buttons, form validation messages, page metadata | ✓ | ✓ | ✓ | `locales/*.json` | Eleonora Tursynkul | Own work |
| `assets/profile.jpg` — graduation portrait | alt ✓ | alt ✓ | alt ✓ | Personal photo | Eleonora (subject); photographer: a classmate (consent given for portfolio publication) | Only the author appears; publication approved by the author |
| `assets/art1.jpg` — pencil still life (jar, apples, spoon) | alt ✓ | alt ✓ | alt ✓ | Original artwork | Eleonora Tursynkul | Own work |
| `assets/art2.jpg` — watercolour still-life studies | alt ✓ | alt ✓ | alt ✓ | Original artwork | Eleonora Tursynkul | Own work |
| `assets/horse.jpg` — horseback riding | alt ✓ | alt ✓ | alt ✓ | Personal photo | Eleonora (subject) | No third parties visible |
| Fonts: Playfair Display, Inter | — | — | — | Google Fonts | Their authors | SIL Open Font License 1.1 |
| Icons | — | — | — | Inline SVG drawn for this project / Unicode | Eleonora Tursynkul | Own work |
| Koktem Park Hotel repository link | ✓ | ✓ | ✓ | github.com/A1uaa/Hotel-Booking-System | Team project | Public repository |

## 2. Personal data classification
| Detail | Class | Reason |
|---|---|---|
| Full name | Public | Needed for a professional identity |
| University, major, year of entry | Public | Required content |
| Previous schools and cities (city level only) | Public | Required content; no addresses |
| Completed subjects | Public | Required content; **no grades** |
| Project roles | Public | Evidence of skills |
| Hobbies (drawing, riding, reading, writing) | Public | Required content |
| GitHub, LinkedIn | Public | Professional contact channels |
| Student ID | **Omitted** | Private identifier (only in the submission report) |
| Date of birth / zodiac sign | **Omitted** | Not needed; reduces identity-theft risk |
| Phone, home address, IIN, grades, documents | **Omitted** | Prohibited by the brief |
| Personal email | **Private** | Not shown; messages arrive through the form |
| Hosting / GitHub / email passwords | **Private** | Never stored in repo or report |
| Photos of other people | **Omitted** | No third parties appear in any published photo |

## 3. Privacy & ethical risk assessment
- **Oversharing:** the classification above is applied before publishing; the contact form replaces a visible email or phone number.
- **Copyright:** only own photos and artwork, OFL fonts and own SVG icons; all reuse is listed in `THIRD_PARTY_LICENSES.md`.
- **False claims:** AI output is checked line by line against verified facts; no invented awards, metrics or job titles. The RentLook project is described honestly as a concept and audit, not a launched product.
- **Bias in generated text:** AI text tends toward inflated, generic wording ("passionate", "expert"); it is replaced with specific, modest statements, and the translations are checked for gender-neutral and culturally appropriate wording.
- **Account security:** GitHub and InfinityFree use strong unique passwords and 2FA where available; no credentials are committed; the Web3Forms key only allows sending a message to the owner's inbox.

## 4. Contact method
Web3Forms contact form (name, email, message) plus LinkedIn and GitHub links. The visitor's data goes only to Web3Forms for delivery to the owner's inbox; nothing is stored on the website.

## 5. Update v0.2 (2026-12-04)
- Portrait `profile.jpg` was taken by a classmate, who agreed to its publication in this portfolio.
- All photos were re-encoded before publishing, which removed EXIF metadata (camera data and GPS location). Originals are kept offline, outside the repository.
- Achievements published: IELTS passed (no score shown), admission with a grant to the Architecture programme at CEU Cardenal Herrera University (Spain). Both are public; no documents or certificates are published.

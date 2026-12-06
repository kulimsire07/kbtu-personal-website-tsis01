// tools/build-submission.mjs — builds the TSIS #01 submission package
// Usage (from the repository root):  node tools/build-submission.mjs
// Answers come from environment variables set by the wrapper command:
//   STUDENT_ID, TRANSLATION (y/n), HEADERS (y/n/u), PEER_DATE, OUT_DIR
// The student ID is injected only into the private output files, never into the repository.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
import { homedir } from 'node:os';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.OUT_DIR || join(homedir(), 'Desktop', 'TSIS01_Submission');
mkdirSync(OUT, { recursive: true });
const git = (cmd) => { try { return execSync(`git ${cmd}`, { cwd: REPO }).toString().trim(); } catch { return 'n/a'; } };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const FINAL = git('rev-parse HEAD');
const FINAL_SHORT = git('rev-parse --short HEAD');
const FINAL_DATE = git('log -1 --format=%cd --date=format:%Y-%m-%d\\ %H:%M');
const TAG = git('describe --tags --abbrev=0');
const RELEASE = git(`rev-list -n 1 --abbrev-commit ${TAG}`);
const COUNT = git('rev-list --count HEAD');
const BUILD_DATE = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
const KEY_COUNT = Object.keys(JSON.parse(readFileSync(join(REPO, 'htdocs/locales/en.json'), 'utf8'))).length;
const htdocsChangedAfterTag = git(`diff --name-only ${TAG} HEAD -- htdocs`);

const ID = process.env.STUDENT_ID || '[student ID]';
const TRANSLATION = (process.env.TRANSLATION || 'y').toLowerCase().startsWith('y')
  ? 'I read every Kazakh and Russian string myself on the local and the live site and corrected wording where needed; automatic translation was used only as a first draft.'
  : 'Translations were drafted with AI assistance and checked against the English source; a full line-by-line native review is listed as the next improvement.';
const H = (process.env.HEADERS || 'u').toLowerCase();
const HEADERS_RESULT = H.startsWith('y')
  ? 'On the live site the response headers of the HTML document include <code>content-security-policy</code>, <code>x-content-type-options</code> and <code>x-frame-options</code> (Fig. 04-live-headers).'
  : H.startsWith('n')
    ? 'On the live site these headers were <b>not</b> present in the HTML response: the free host does not pass <code>mod_headers</code> directives through its front proxy. This is recorded as a hosting limitation; XSS protection still relies on <code>textContent</code>, the attribute allow-list and safe links.'
    : 'Delivery of these headers on the live host could not be confirmed from outside because the host answers command-line clients with its anti-bot page; recorded as a hosting limitation.';
const PEER_DATE = process.env.PEER_DATE || '2026-12-04';
const THEME_DATE = process.env.THEME_DATE || '2026-12-05';

// ---------- AI exchanges (record required by the brief) ----------
const EX = [
  { id: '01', stage: 'Planning', tool: 'Claude (claude.ai) · Claude Opus 5.5', date: '2026-12-03',
    prompt: 'Full project brief with real profile data, constraints and a 6-phase plan request; assignment PDF attached.',
    used: '6-phase plan; requirements, privacy and design documents; Mermaid UML; Bolt.new prompt.',
    problems: 'A shell block broke because of nested triple backticks inside a heredoc.',
    changes: 'Block regenerated with indented Markdown; prompt sent to Bolt unchanged.',
    verify: 'Diagrams rendered in mermaid.live; git log shows docs committed before code.' },
  { id: '02', stage: 'Implementation (first version)', tool: 'Bolt.new (free plan)', date: '2026-12-03/04',
    prompt: 'Structured prompt with FR/NFR/AC IDs, hard constraints, verified content, design system and an output contract.',
    used: 'First usable static site, archived unchanged in prototype/bolt-v1/.',
    problems: 'D-01 lightbox overlay, D-02 reset typo, D-03 static journey, D-04 fabricated claim, D-05 untranslated labels.',
    changes: 'All five fixed in the production refactor.',
    verify: 'Manual line-by-line inspection, browser preview, fact check against the profile.' },
  { id: '03', stage: 'Refactoring (production code)', tool: 'Claude (claude.ai) · Claude Opus 5.5', date: '2026-12-04',
    prompt: 'v1 defects, real achievements, photo owner and contact decisions; request for production code.',
    used: 'index.html, styles.css, i18n.js, nav.js, contact.js, KK/RU/EN dictionaries, .htaccess, README, AGENTS.md, licences.',
    problems: '2 px overflow at 320 px (D-06) found by an automated browser check; content later curated by the author.',
    changes: 'Author content review (e.g. removing the poetry card), photo orientation check.',
    verify: 'Headless-browser checks of language switching, stepper, lightbox and form; local preview in three languages.' },
  { id: '04', stage: 'Testing', tool: 'Claude (claude.ai) · Claude Opus 5.5 (plan, checks) + Gemini (help running the manual tests)', date: '2026-12-04',
    prompt: 'Request for automated checks, a manual test plan, validator steps, peer-test protocol and review preparation.',
    used: '16 automated checks, TC-01…TC-14 plan, peer-test protocol, review bundle and prompt.',
    problems: 'W3C error D-09 not covered by the tests; Node 22 needed an explicit test-file path.',
    changes: 'D-07/D-08/D-09 fixed; test command updated.',
    verify: 'node --test 16/16; W3C HTML 0 errors; CSS 0 errors; Lighthouse local 95/100/100/100.' },
  { id: '05', stage: 'Review (read-only agentic code review)', tool: 'Gemini', date: '2026-12-04',
    prompt: 'Read-only review against requirements, security, accessibility and maintainability with review-bundle.txt attached.',
    used: 'CR-03, CR-05, CR-08 accepted; CR-01 corrected.',
    problems: 'CR-01 overstated (network errors already caught); CR-02 contradicted by evidence.',
    changes: 'See report §8.3 and docs/08-review-decisions.md.',
    verify: 'Each finding checked in the code with grep; Lighthouse 100; axe-core aria-hidden-focus rule.' },
  { id: '06', stage: 'Debugging (deployment, FTP 451)', tool: 'Claude (claude.ai) · Claude Opus 5.5', date: '2026-12-04/05',
    prompt: 'Terminal log of FTP uploads failing with "451", then the output of a diagnostic script.',
    used: 'Binary-search upload script, plain-FTP workaround, password-rotation advice.',
    problems: 'First hypothesis (inline data: URIs trigger a filter) was disproved by the data.',
    changes: 'D-10 resolved; CSP img-src tightened; FTP password changed.',
    verify: 'Uploads succeeded; every live asset returned 200.' },
  { id: '08', stage: 'Refactoring (visual theme after teacher feedback)', tool: 'Claude (claude.ai) · Claude Opus 5.5', date: '2026-12-05',
    prompt: 'Teacher feedback: the site needs one theme; request to redo it in an animated-film style (Inside Out).',
    used: 'Original "Scrapbook Collage" (v2.0): new structure (about, skills & certifications, experience, bookshelf, playlist), stickers, phone-frame videos, media-prep script.',
    problems: 'The requested film theme would use Disney/Pixar IP (copyright, T2); a tilted-card style conflicted with the reveal transform; after the update the browser showed the old design from cache (D-11); placeholder book texts, heading font and sticker positions (D-12); FTP 553 on four files (D-13).',
    changes: 'Film theme rejected with reason; same repository evolved to v2.0 instead of restarting; optional media handled gracefully; versioned CSS/JS URLs and revalidating headers; Lora headings; drawn book covers; broken remote files deleted and re-uploaded.',
    verify: 'Server log (D-11), remote FTP listing (D-13); node --test 16/16; W3C HTML 0 errors / 0 warnings, CSS 0 errors; Lighthouse local 92/100/100/100; desktop/mobile screenshots; live re-deployment; tag v2.0.0.' },
  { id: '09', stage: 'Debugging (deployment v2.0, FTP 553)', tool: 'Claude (claude.ai) · Claude Opus 5.5', date: '2026-12-05',
    prompt: 'Upload log with FTP 553 on four files; paced retry output; remote directory listing.',
    used: 'Remote listing as diagnostic, DELE of broken files, paced re-upload, password rotation.',
    problems: 'First hypothesis (temporary refusal, too many requests) was disproved by the retry.',
    changes: 'Broken remote copies (permissions ----------, 0 B) deleted and re-uploaded (D-13).',
    verify: 'Remote listing after the fix: -rw-r--r-- and full sizes; live site shows all assets.' },
  { id: '07', stage: 'Supplementary: applying review fixes', tool: 'Gemini', date: '2026-12-04',
    prompt: 'Apply accepted/corrected review fixes and record decisions (summary; original chat not preserved verbatim).',
    used: 'Three code edits (CR-01, CR-03, CR-05) and docs/08-review-decisions.md.',
    problems: 'Replacements could silently fail on non-matching text.',
    changes: 'Each edit verified with grep.',
    verify: 'grep output; node --test 16/16.' },
];
const aiTable = () => `<table><tr><th>#</th><th>Stage</th><th>Tool / model · date</th><th>Prompt summary</th><th>Output used</th><th>Problems found</th><th>Changes made</th><th>Verification</th></tr>${
  EX.map(e => `<tr><td>${e.id}</td><td>${e.stage}</td><td>${e.tool}<br><span class="small">${e.date}</span></td><td>${e.prompt}</td><td>${e.used}</td><td>${e.problems}</td><td>${e.changes}</td><td>${e.verify}</td></tr>`).join('')}</table>`;

// ---------- 01_Report ----------
const shotsDir = join(REPO, 'screenshots');
const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter(f => /\.(png|jpe?g)$/i.test(f)).sort() : [];
const missing = [];
let report = readFileSync(join(REPO, 'report/01_Report.template.html'), 'utf8');
report = report.replace(/\{\{FIG:([^|}]+)\|([^}]+)\}\}/g, (m, file, cap) => {
  if (existsSync(join(shotsDir, file))) return `<figure><img src="screenshots/${file}" alt="${esc(cap)}"><figcaption>${cap}</figcaption></figure>`;
  missing.push(file); return '';
});
const REFLECTION = [
  "My first prompt to Bolt.new was long and specific: it listed requirement IDs, hard constraints and all of my real content. I expected that this would be enough to get a nearly finished website. It was not. The first version looked convincing, but when I inspected it line by line I found five problems. A dark lightbox overlay covered the whole page because a CSS display rule overrode the hidden attribute. The CSS reset contained a typo. The journey was a static list. Two labels were left in English on the Russian page. Most importantly, the AI had invented a sentence about my school years in Atyrau that I never wrote. This changed how I worked: from that moment I treated every generated line as a draft that must be proven, not as a result.",
  "Between the first prompt and the launch, the website changed in structure more than in appearance. All text moved into three JSON dictionaries with identical keys, so a missing translation now fails an automated test instead of silently reaching visitors. The journey became a keyboard-accessible stepper. Achievements were added after I noticed that the brief required them and my baseline did not, so the requirements themselves evolved to version 0.2. Feedback from a friend who tested the live site on a phone led to small, accessible animations. Finally, my teacher pointed out that the site needed one consistent theme. My first idea was the cartoon Inside Out, but its characters and visual style belong to Pixar, which would break my own copyright rules, so I chose a theme from my own life: the whole website became my personal scrapbook: polaroids, paper notes, stickers cut from my own photos, my books, my playlist and my work experience.",
  "I verified the work in layers. Sixteen automated checks cover translations, accessibility markup, safe links, privacy and two units of JavaScript logic. Fourteen manual test cases covered navigation, languages, forms, error handling, layouts and browsers. The W3C validator found an error that my tests missed, which showed me that one kind of check is never enough. An independent agent reviewed the code; I accepted three suggestions, corrected one that was partly wrong and rejected one with evidence from Lighthouse and the axe-core rule.",
  "Deployment taught me the most about engineering. Two files were rejected by the FTP server with error 451. My first hypothesis, that inline data URIs triggered a security filter, was wrong. Instead of guessing further, I wrote a binary-search upload script and found that one extra blank line made the upload fail, so the cause was file size over FTPS, not content. Using plain FTP solved it, and I changed my password afterwards because the credentials had travelled unencrypted.",
  "Some limitations remain. The free host adds an anti-bot redirect, so live Lighthouse performance is 72 to 88 instead of 95 locally, and the 301 redirect cannot be observed from outside. The contact form depends on a third-party service, and no teacher checkpoint sessions were recorded, so I documented self-checkpoints honestly.",
  "My next improvement would be to move the same static files to a host without the anti-bot layer and add continuous integration that runs the tests and the HTML validator on every commit. The main lesson is that AI made me faster, but only requirements, tests and evidence made the result trustworthy."
];
const words = REFLECTION.join(' ').split(/\s+/).filter(Boolean).length;
const values = {
  REPO_URL: pathToFileURL(REPO + '/').href, STUDENT_ID: esc(ID), FINAL_COMMIT: `${FINAL} (${FINAL_DATE})`,
  RELEASE_COMMIT: RELEASE, RELEASE_TAG: TAG, THEME_DATE: esc(THEME_DATE), COMMIT_COUNT: COUNT, BUILD_DATE, KEY_COUNT, TRANSLATION_REVIEW: TRANSLATION,
  HEADERS_RESULT, PEER_DATE: esc(PEER_DATE), AI_TABLE: aiTable(), REFLECTION_WORDS: words,
  REFLECTION: REFLECTION.map(p => `<p>${esc(p)}</p>`).join('\n'),
  GALLERY: shots.map(f => `<figure><img src="screenshots/${f}" alt="${f}"><figcaption>${f}</figcaption></figure>`).join('\n'),
};
report = report.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in values ? values[k] : m));
writeFileSync(join(OUT, '01_Report.html'), report);

// ---------- 03_AI_Evidence ----------
const evDir = join(REPO, 'docs/ai-evidence');
const evFiles = readdirSync(evDir).filter(f => f.endsWith('.md')).sort();
const unfinished = evFiles.filter(f => /PASTE_[A-Z0-9_]+_HERE|<WRITE HERE>/.test(readFileSync(join(evDir, f), 'utf8')));
const sections = EX.map(e => {
  const files = evFiles.filter(f => f.startsWith(e.id + '-'));
  const body = files.map(f => `<h3>${esc(f)}</h3><pre class="wrap">${esc(readFileSync(join(evDir, f), 'utf8'))}</pre>`).join('')
    || '<p class="warn">No file found for this exchange.</p>';
  return `<section class="ex"><h2>Exchange ${e.id} — ${e.stage}</h2>
<table><tr><td>Tool / model</td><td>${e.tool}</td></tr><tr><td>Date</td><td>${e.date}</td></tr><tr><td>Prompt summary</td><td>${e.prompt}</td></tr><tr><td>Output used</td><td>${e.used}</td></tr><tr><td>Problems found</td><td>${e.problems}</td></tr><tr><td>Changes made</td><td>${e.changes}</td></tr><tr><td>Verification sources</td><td>${e.verify}</td></tr></table>
<p class="small">${['06','07','08'].includes(e.id) ? 'Summary, marked as such in the file (original conversation not preserved verbatim)' : 'Exact prompt and complete response (verbatim from <code>docs/ai-evidence/</code>)'}:</p>${body}</section>`;
}).join('\n');
const evidence = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>03_AI_Evidence — Tursynkul Eleonora</title>
<style>@page{size:A4;margin:15mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
body{font-family: "Times New Roman", Times, serif;font-size:10pt;line-height:1.45;color:#18181B;margin:0}
h1,h2,h3{font-family: Arial, "Helvetica Neue", sans-serif}h1{font-size:22pt;margin:0 0 4pt}h2{font-size:15pt;border-bottom:2px solid #1F3A5F;padding-bottom:3pt;margin-top:0}
h3{font-size:10pt;color:#1F3A5F;margin:10pt 0 4pt}.ex{break-before:page}table{width:100%;border-collapse:collapse;font-size:8.6pt;margin:6pt 0}
th,td{border:1px solid #E0D8CC;padding:3pt 5pt;vertical-align:top;text-align:left}th{background:#F3EEE7}td:first-child{width:22%;color:#52525B}
.wrap{white-space:pre-wrap;word-break:break-word;font-family:Menlo,Consolas,monospace;font-size:7.6pt;line-height:1.3;background:#F7F8FA;border:1px solid #D9DEE5;border-radius:5px;padding:7pt}
.small{font-size:8.5pt;color:#52525B}.warn{color:#B45309;font-weight:600}.rec td:first-child{width:auto;color:#18181B}</style></head><body>
<h1>03_AI_Evidence</h1><p>Software Engineering — TSIS #01 — Tursynkul Eleonora (${esc(ID)})<br>Vibe-coding platform: <b>Bolt.new</b> (free plan) · other tools: Claude (Claude Opus 5.5), Gemini<br>Repository: github.com/kulimsire07/kbtu-personal-website-tsis01 · final commit <code>${FINAL_SHORT}</code></p>
<h2 style="margin-top:14pt">AI-use record (overview)</h2><div class="rec">${aiTable()}</div>
<p class="small">Exchanges 01–05 and 09 (planning, implementation, refactoring, testing, review, debugging) contain the exact prompts and complete responses. Exchanges 06 (debugging) and 08 (theme redesign) were long multi-turn conversations in Russian and are given as clearly marked summaries; Exchange 07 is supplementary and also marked as a summary because the original chat was not preserved verbatim.</p>
${sections}</body></html>`;
writeFileSync(join(OUT, '03_AI_Evidence.html'), evidence);

// ---------- 04_Demo.txt ----------
const demo = `Software Engineering - TSIS #01 - Tursynkul Eleonora
Student ID: ${ID}

PUBLIC HTTPS URL
  https://eleonora-tursynkul.freedev.app
  Language links: https://eleonora-tursynkul.freedev.app/?lang=kk | ?lang=ru | ?lang=en

SOURCE (02_Source)
  Repository: https://github.com/kulimsire07/kbtu-personal-website-tsis01
  Releases: v1.0.0 (first launch, 2026-12-04); submitted release ${TAG} (commit ${RELEASE})
  Final commit identifier: ${FINAL} (${FINAL_DATE})
  Launch date: 2026-12-04

VIBE-CODING PLATFORM
  Bolt.new (free plan, no subscription purchased). First output: prototype/bolt-v1/

TEST CREDENTIALS
  None. The website has no login (no private content is published).

HOW TO CHECK QUICKLY
  1. Open the URL; switch ҚАЗ / РУС / ENG in the sticky header (scroll position is kept).
  2. Journey: click a stage or use the arrow keys. Gallery: click a drawing, press Escape.
     Bookshelf: click a book to open it. Playlist: hover or tap a record. Videos: pause button.
  3. Contact: submit the empty form to see localized validation.
  4. Repository: node --test tests/site-checks.test.mjs  ->  16/16 pass.

KNOWN LIMITATIONS
  - Free host anti-bot check: the first visit may show a short browser check and sets a
    technical cookie; it also lowers live Lighthouse performance (72-88 live vs 95 local)
    and hides the server's 301 redirect from command-line tools.
  - FTPS uploads of text files > ~14 KB are rejected by the host (error 451); large files
    were uploaded over plain FTP and the FTP password was changed afterwards.
  - "www." is not supported on InfinityFree free subdomains; use the URL above.
  - The contact form depends on the third-party Web3Forms service; if it is unavailable,
    visitors are shown LinkedIn and GitHub links instead.
  - The free server can be slow at peak times.
`;
writeFileSync(join(OUT, '04_Demo.txt'), demo);

// ---------- summary ----------
console.log(`\n📦 Output folder: ${OUT}`);
console.log(`   final commit ${FINAL_SHORT} · release ${TAG} = ${RELEASE} · ${COUNT} commits · reflection ${words} words`);
console.log(`   screenshots in appendix: ${shots.length}`);
if (missing.length) console.log(`⚠️  Figures skipped (file not in screenshots/): ${missing.join(', ')}`);
if (unfinished.length) console.log(`⚠️  AI evidence files still containing placeholders: ${unfinished.join(', ')}`);
if (htdocsChangedAfterTag && htdocsChangedAfterTag !== 'n/a') console.log(`ℹ️  Website files changed after ${TAG}:\n${htdocsChangedAfterTag}`);

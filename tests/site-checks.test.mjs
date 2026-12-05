// tests/site-checks.test.mjs — automated checks for TSIS #01
// Run: node --test tests/site-checks.test.mjs      (Node.js 18+, no dependencies)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'htdocs');
const read = (p) => readFileSync(join(SITE, p), 'utf8');
const html = read('index.html');
const LANGS = ['kk', 'ru', 'en'];
const locales = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read(`locales/${l}.json`))]));

// All i18n keys referenced from the markup
const htmlKeys = new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
  m[1].split(';').forEach((pair) => htmlKeys.add(pair.split(':')[1].trim()));
}
// Keys used only from JavaScript
const jsKeys = new Set();
for (const file of readdirSync(join(SITE, 'js'))) {
  for (const m of read(`js/${file}`).matchAll(/['"`]((?:contact|journey)\.[\w.]+)['"`]/g)) jsKeys.add(m[1]);
}

test('AT-01 · locales: all three dictionaries have identical key sets (NFR-06, T5)', () => {
  const reference = Object.keys(locales.en).sort();
  for (const lang of ['kk', 'ru']) assert.deepEqual(Object.keys(locales[lang]).sort(), reference, `${lang}.json keys differ from en.json`);
});

test('AT-02 · locales: every key used in HTML and JS exists and is non-empty in every language (AC-01)', () => {
  for (const lang of LANGS) {
    for (const key of [...htmlKeys, ...jsKeys]) {
      assert.ok(typeof locales[lang][key] === 'string' && locales[lang][key].trim() !== '', `${lang}: missing or empty "${key}"`);
    }
  }
});

test('AT-03 · translations: KK and RU are really translated (no English copies of long strings)', () => {
  for (const lang of ['kk', 'ru']) {
    const copies = Object.keys(locales.en).filter((k) => locales.en[k].length > 25 && locales[lang][k] === locales.en[k]);
    assert.deepEqual(copies, [], `${lang}: untranslated strings ${copies.join(', ')}`);
  }
});

test('AT-04 · Kazakh-specific letters are present in kk.json (NFR-08)', () => {
  const text = Object.values(locales.kk).join(' ');
  for (const ch of ['ә', 'ғ', 'қ', 'ң', 'ө', 'ұ', 'ү', 'і']) assert.ok(text.includes(ch), `letter ${ch} not found`);
});

test('AT-05 · document basics: UTF-8, lang, viewport, title, description, exactly one h1 (NFR-08, NFR-02)', () => {
  assert.match(html, /<meta charset="utf-8">/i);
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<title data-i18n="meta.title">/);
  assert.match(html, /<meta name="description" data-i18n-attr="content:meta.description"/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
});

test('AT-06 · accessibility: skip link targets <main id="main"> and landmarks exist (AC-08)', () => {
  assert.match(html, /<a class="skip-link" href="#main"/);
  assert.match(html, /<main id="main"/);
  for (const tag of ['<header', '<nav', '<footer']) assert.ok(html.includes(tag), `${tag} missing`);
});

test('AT-07 · accessibility: every <img> has alt, width and height; content images have localized alt; decorative stickers are hidden (AC-09)', () => {
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  assert.ok(imgs.length >= 4);
  for (const img of imgs) {
    assert.match(img, /\salt="/, `no alt: ${img}`);
    if (img.includes('lightbox__img')) continue;
    assert.match(img, /\swidth="\d+"/, `no width: ${img}`);
    assert.match(img, /\sheight="\d+"/, `no height: ${img}`);
    if (/class="sticker/.test(img)) {
      assert.match(img, /alt=""/, `decorative sticker must have empty alt: ${img}`);
      assert.match(img, /aria-hidden="true"/, `decorative sticker must be aria-hidden: ${img}`);
    } else {
      assert.match(img, /data-i18n-attr="alt:/, `alt not localized: ${img}`);
    }
  }
});

test('AT-08 · accessibility: every form field has a <label for> (NFR-02)', () => {
  for (const id of ['cf-name', 'cf-email', 'cf-message']) assert.match(html, new RegExp(`<label for="${id}"`));
});

test('AT-09 · links: in-page navigation anchors point to existing ids', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target), `#${target} has no target`);
});

test('AT-10 · links: every required local file referenced by HTML exists (optional media may be absent)', () => {
  const tags = [...html.matchAll(/<(?:img|source|video|link|script|a)\b[^>]*>/g)].map((m) => m[0]);
  const missingOptional = [];
  for (const tag of tags) {
    for (const [, attr, ref] of tag.matchAll(/\s(src|href|poster)="(?!https?:|#|data:|mailto:)([^"]+)"/g)) {
      if (existsSync(join(SITE, ref.split("?")[0]))) continue;
      if (/\sdata-optional/.test(tag)) { missingOptional.push(ref); continue; }
      assert.fail(`missing file: ${ref} (${attr})`);
    }
  }
  for (const photo of ['profile', 'art1', 'art2', 'horse']) assert.ok(existsSync(join(SITE, `assets/${photo}.jpg`)), `${photo}.jpg missing`);
  if (missingOptional.length) console.log(`   (optional media not uploaded yet: ${missingOptional.join(', ')})`);
});

test('AT-11 · security: external links open safely with rel="noopener noreferrer" (NFR-05, AC-04)', () => {
  const external = [...html.matchAll(/<a\b[^>]*href="https?:[^"]*"[^>]*>/g)].map((m) => m[0]);
  assert.ok(external.length > 0);
  for (const a of external) {
    assert.match(a, /target="_blank"/, a);
    assert.match(a, /rel="noopener noreferrer"/, a);
  }
});

test('AT-12 · security: no innerHTML, outerHTML, document.write, eval or inline handlers (NFR-05)', () => {
  for (const file of readdirSync(join(SITE, 'js'))) {
    const code = read(`js/${file}`);
    assert.doesNotMatch(code, /\.innerHTML|\.outerHTML|document\.write|\beval\(|new Function\(/, file);
  }
  assert.doesNotMatch(html, /\son(click|load|error|submit)=/i, 'inline event handler found');
});

test('AT-13 · privacy: no student ID, phone number, IIN or e-mail address is published (NFR-04)', () => {
  const published = [html, ...LANGS.map((l) => read(`locales/${l}.json`))].join('\n');
  assert.doesNotMatch(published, /25B032139/i, 'student ID found');
  assert.doesNotMatch(published, /\+?7[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/, 'phone number found');
  assert.doesNotMatch(published, /\b\d{12}\b/, '12-digit IIN-like number found');
  assert.doesNotMatch(published.replace(/name@example\.com/g, ''), /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, 'e-mail address found');
});

test('AT-14 · deployment: .htaccess forces HTTPS (301) and sends a Content-Security-Policy (AC-11)', () => {
  const htaccess = read('.htaccess');
  assert.match(htaccess, /RewriteCond %\{HTTPS\} off/);
  assert.match(htaccess, /R=301/);
  assert.match(htaccess, /Content-Security-Policy/);
  assert.match(htaccess, /X-Content-Type-Options "nosniff"/);
});

test('AT-15 · unit: language resolution order ?lang → storage → browser → en (FR-02, AC-02)', async () => {
  const { resolveLang, normalizeLang, format } = await import('../htdocs/js/i18n.js');
  assert.equal(resolveLang({ query: 'kk', stored: 'ru', browser: ['en-US'] }), 'kk');
  assert.equal(resolveLang({ query: null, stored: 'ru', browser: ['kk-KZ'] }), 'ru');
  assert.equal(resolveLang({ browser: ['ru-RU', 'en'] }), 'ru');
  assert.equal(resolveLang({ query: 'de', browser: ['fr-FR'] }), 'en');
  assert.equal(normalizeLang('<script>'), null);
  assert.equal(format('Stage {n} of {total}', { n: 2, total: 4 }), 'Stage 2 of 4');
});

test('AT-16 · unit: contact form validation (FR-09, AC-06)', async () => {
  const { validate } = await import('../htdocs/js/contact.js');
  assert.deepEqual(validate({ name: '', email: 'wrong', message: 'short' }), {
    name: 'contact.err.name', email: 'contact.err.email', message: 'contact.err.message',
  });
  assert.deepEqual(validate({ name: 'Aliya', email: 'aliya@example.com', message: 'Hello, I liked your projects!' }), {});
  assert.equal(validate({ name: 'Aliya', email: 'a@b', message: 'Hello, I liked your projects!' }).email, 'contact.err.email');
  assert.equal(validate({ name: 'Aliya', email: 'a@b.kz', message: 'x'.repeat(2001) }).message, 'contact.err.message');
});

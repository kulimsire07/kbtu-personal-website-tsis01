/**
 * i18n.js — language engine (FR-02, NFR-07, NFR-08)
 * Resolution order: ?lang= → localStorage "lang" → browser language (kk/ru) → en.
 * Security: translations are written with textContent and an attribute allow-list, never parsed as HTML.
 */
export const SUPPORTED = ['kk', 'ru', 'en'];
export const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'lang';
/** Only these attributes may be translated (prevents setting href, src or on* handlers). */
export const ALLOWED_ATTRS = ['alt', 'aria-label', 'placeholder', 'content', 'title'];

const cache = new Map();
const listeners = new Set();
let current = DEFAULT_LANG;
let dict = {};
let requestId = 0;

/** "ru-RU" → "ru"; unsupported → null */
export function normalizeLang(code) {
  if (!code) return null;
  const short = String(code).trim().toLowerCase().slice(0, 2);
  return SUPPORTED.includes(short) ? short : null;
}

export function resolveLang({ query = null, stored = null, browser = [] } = {}) {
  return normalizeLang(query)
    || normalizeLang(stored)
    || browser.map(normalizeLang).find(Boolean)
    || DEFAULT_LANG;
}

/** format("Stage {n} of {total}", {n: 1, total: 4}) → "Stage 1 of 4" */
export function format(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

export function t(key, vars) {
  const value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  return vars ? format(value, vars) : value;
}

export function getLanguage() { return current; }

export function onLanguageChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function readStored() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}
function writeStored(lang) {
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* private mode: ignore */ }
}

async function loadDictionary(lang) {
  if (cache.has(lang)) return cache.get(lang);
  const response = await fetch(`locales/${lang}.json`, { headers: { Accept: 'application/json' }, cache: 'no-cache' });
  if (!response.ok) throw new Error(`Cannot load locales/${lang}.json (HTTP ${response.status})`);
  const data = await response.json();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`Invalid dictionary: ${lang}`);
  cache.set(lang, data);
  return data;
}

export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (typeof value === 'string') el.textContent = value;
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((part) => part && part.trim());
      if (!attr || !key || !ALLOWED_ATTRS.includes(attr)) return;
      const value = dict[key];
      if (typeof value === 'string') el.setAttribute(attr, value);
    });
  });
}

function updateSwitcher() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === current));
  });
}

export async function setLanguage(lang, { persist = true, updateUrl = true } = {}) {
  const code = normalizeLang(lang) || DEFAULT_LANG;
  const id = ++requestId;
  let data;
  try {
    data = await loadDictionary(code);
  } catch (error) {
    // Graceful failure: keep the current (or inline English) text visible.
    console.warn('[i18n]', error.message);
    return current;
  }
  if (id !== requestId) return current; // a newer click won the race

  dict = data;
  current = code;
  document.documentElement.lang = code;
  applyTranslations();
  updateSwitcher();
  if (persist) writeStored(code);
  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', code);
    try { window.history.replaceState(window.history.state, '', url); } catch { /* restricted origin */ }
  }
  listeners.forEach((fn) => fn(code));
  return code;
}

function init() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  const params = new URLSearchParams(window.location.search);
  const query = params.get('lang');
  const lang = resolveLang({
    query,
    stored: readStored(),
    browser: navigator.languages || [navigator.language],
  });
  return setLanguage(lang, { persist: Boolean(normalizeLang(query)), updateUrl: Boolean(query) });
}

/** Resolves when the first dictionary has been applied (or failed gracefully). */
export const ready = typeof document !== 'undefined' ? init() : Promise.resolve(DEFAULT_LANG);

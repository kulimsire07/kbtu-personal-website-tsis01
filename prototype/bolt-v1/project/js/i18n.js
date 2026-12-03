const LOCALES = { kk: "./locales/kk.json", ru: "./locales/ru.json", en: "./locales/en.json" };
const STORAGE_KEY = "lang";

let current = "en";
let dict = {};

function resolveInitialLang() {
  const params = new URLSearchParams(location.search);
  const fromUrl = params.get("lang");
  if (fromUrl && fromUrl in LOCALES) return fromUrl;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored in LOCALES) return stored;
  } catch (_) { /* storage may be blocked */ }
  const navLang = (navigator.language || "").toLowerCase();
  if (navLang.startsWith("kk")) return "kk";
  if (navLang.startsWith("ru")) return "ru";
  return "en";
}

function get(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function getDeep(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function applyDict() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = get(dict, el.dataset.i18n);
    if (typeof value === "string") el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const attr = el.dataset.i18nAttr;
    const value = get(dict, el.dataset.i18nValue);
    if (typeof value === "string" && attr) el.setAttribute(attr, value);
  });
  document.querySelectorAll("[data-i18n-attr-alt]").forEach((el) => {
    const value = get(dict, el.dataset.i18nAttrAlt);
    if (typeof value === "string") el.setAttribute("alt", value);
  });
  document.querySelectorAll("[data-i18n-attr-placeholder]").forEach((el) => {
    const value = get(dict, el.dataset.i18nAttrPlaceholder);
    if (typeof value === "string") el.setAttribute("placeholder", value);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const value = get(dict, el.dataset.i18nAriaLabel);
    if (typeof value === "string") el.setAttribute("aria-label", value);
  });
}

function updateLangButtons() {
  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    const active = btn.dataset.lang === current;
    btn.setAttribute("aria-pressed", String(active));
  });
}

function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set("lang", current);
  history.replaceState(history.state, "", url);
}

export async function initI18n() {
  current = resolveInitialLang();
  await setLang(current);
}

export async function setLang(lang) {
  if (!(lang in LOCALES)) return;
  let data = null;
  try {
    const res = await fetch(LOCALES[lang]);
    if (!res.ok) throw new Error(String(res.status));
    data = await res.json();
  } catch (err) {
    console.error("i18n: failed to load locale", lang, err);
    if (lang !== "en") await setLang("en");
    return;
  }
  dict = data;
  current = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignore */ }
  document.documentElement.lang = lang;
  document.title = dict.meta?.title ?? document.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && dict.meta?.description) desc.setAttribute("content", dict.meta.description);
  applyDict();
  updateLangButtons();
  updateUrl();
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function getLang() {
  return current;
}

export function t(path) {
  const value = getDeep(dict, path);
  return typeof value === "string" ? value : path;
}

function wireButtons() {
  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
}

wireButtons();
initI18n();

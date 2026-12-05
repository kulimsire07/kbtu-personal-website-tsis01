/**
 * nav.js — navigation & micro-interactions
 * Mobile menu, active-section highlight, reading progress, scroll reveal,
 * interactive Journey stepper (FR-03), accessible lightbox (FR-07, AC-05),
 * phone-frame videos with a pause control (FR-13, WCAG 2.2.2) and graceful
 * handling of optional media that is not uploaded (stickers, videos),
 * and books that open like a real cover (FR-15).
 */
import { t, onLanguageChange } from './i18n.js?v=2.0.1';

const root = document.documentElement;
root.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mobile menu ---------- */
function initMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1080px)').addEventListener('change', () => setOpen(false));
}

/* ---------- Header shadow + reading progress ---------- */
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  const bar = document.querySelector('.progress__bar');
  let ticking = false;
  const update = () => {
    const max = root.scrollHeight - root.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.transform = `scaleX(${ratio})`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- Active section in navigation ---------- */
function initActiveLink() {
  const links = [...document.querySelectorAll('.nav__menu a[href^="#"]')];
  if (!('IntersectionObserver' in window) || !links.length) return;
  const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.removeAttribute('aria-current'));
      const active = byId.get(entry.target.id);
      if (active) active.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((link, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

/* ---------- Scroll reveal (respects prefers-reduced-motion) ---------- */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => observer.observe(el));
}

/* ---------- Journey stepper (ARIA tabs pattern) ---------- */
function initJourney() {
  const journey = document.querySelector('[data-journey]');
  if (!journey) return;
  const tabs = [...journey.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  const prev = journey.querySelector('[data-journey-prev]');
  const next = journey.querySelector('[data-journey-next]');
  const counter = journey.querySelector('[data-journey-counter]');
  const controls = journey.querySelector('.journey__controls');
  let index = 0;

  const renderCounter = () => {
    if (counter) counter.textContent = t('journey.counter', { n: index + 1, total: tabs.length });
  };

  const select = (newIndex, { focus = false } = {}) => {
    index = Math.max(0, Math.min(tabs.length - 1, newIndex));
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('is-done', i < index);
      panels[i].hidden = !selected;
    });
    journey.style.setProperty('--journey-progress', String(index / (tabs.length - 1)));
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === tabs.length - 1;
    renderCounter();
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
  journey.querySelector('[role="tablist"]').addEventListener('keydown', (event) => {
    const keys = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowDown: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowUp: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      select(keys[event.key], { focus: true });
    }
  });
  prev?.addEventListener('click', () => select(index - 1));
  next?.addEventListener('click', () => select(index + 1));

  // Touch / pen swipe on the panel area
  const area = journey.querySelector('.journey__panels');
  let startX = null;
  area.addEventListener('pointerdown', (event) => { startX = event.clientX; });
  area.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const dx = event.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) select(index + (dx < 0 ? 1 : -1));
  });

  if (controls) controls.hidden = false;
  select(0);
  onLanguageChange(renderCounter);
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const img = box.querySelector('.lightbox__img');
  const caption = box.querySelector('.lightbox__caption');
  const closeBtn = box.querySelector('.lightbox__close');
  const background = [document.querySelector('.site-header'), document.getElementById('main'), document.querySelector('.site-footer')];
  let lastTrigger = null;

  const open = (trigger) => {
    const source = trigger.querySelector('img');
    if (!source) return;
    lastTrigger = trigger;
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    caption.textContent = trigger.closest('figure')?.querySelector('figcaption')?.textContent || '';
    box.hidden = false;
    root.classList.add('no-scroll');
    background.forEach((el) => { if (el) el.inert = true; });
    closeBtn.focus();
  };

  const close = () => {
    if (box.hidden) return;
    box.hidden = true;
    root.classList.remove('no-scroll');
    background.forEach((el) => { if (el) el.inert = false; });
    lastTrigger?.focus();
  };

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => open(trigger));
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', (event) => {
    if (event.target === box || event.target.classList.contains('lightbox__stage')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (box.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    if (event.key === 'Tab') { event.preventDefault(); closeBtn.focus(); } // focus trap: one control
  });
  // Keep the open image's caption in the current language
  onLanguageChange(() => {
    if (!box.hidden && lastTrigger) {
      img.alt = lastTrigger.querySelector('img')?.alt || '';
      caption.textContent = lastTrigger.closest('figure')?.querySelector('figcaption')?.textContent || '';
    }
  });
}

/* ---------- Optional media: hide gracefully if a file is missing ---------- */
function initMediaFallback() {
  const hide = (el) => {
    const box = el.matches('.book__portrait, .sticker, .book__cover img') ? el : (el.closest('[data-video]') || el.closest('figure') || el);
    box.hidden = true;
  };
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) hide(img);
    img.addEventListener('error', () => hide(img), { once: true });
  });
  document.querySelectorAll('video source').forEach((source) => {
    source.addEventListener('error', () => hide(source.parentElement), { once: true });
  });
}

/* ---------- Phone-frame videos: play when visible, always pausable ---------- */
function initVideos() {
  const frames = [...document.querySelectorAll('[data-video]')];
  if (!frames.length) return;
  const sync = (frame) => {
    const video = frame.querySelector('video');
    const btn = frame.querySelector('.phone__btn');
    const playing = !video.paused;
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', t(playing ? 'video.pause' : 'video.play'));
    btn.firstElementChild.textContent = playing ? '❚❚' : '▶';
    frame.classList.toggle('is-playing', playing);
  };
  frames.forEach((frame) => {
    const video = frame.querySelector('video');
    const btn = frame.querySelector('.phone__btn');
    frame.dataset.userPaused = 'false';
    btn.addEventListener('click', () => {
      if (video.paused) { frame.dataset.userPaused = 'false'; video.play().catch(() => {}); }
      else { frame.dataset.userPaused = 'true'; video.pause(); }
    });
    video.addEventListener('play', () => sync(frame));
    video.addEventListener('pause', () => sync(frame));
    sync(frame);
  });
  onLanguageChange(() => frames.forEach(sync));
  if (reduceMotion || !('IntersectionObserver' in window)) return; // no autoplay under reduced motion
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target.querySelector('video');
      if (entry.isIntersecting && entry.target.dataset.userPaused !== 'true') video.play().catch(() => {});
      else if (!entry.isIntersecting) video.pause();
    });
  }, { threshold: 0.5 });
  frames.forEach((frame) => observer.observe(frame));
}

/* ---------- Bookshelf: a book opens like a real cover (FR-15) ---------- */
function initBooks() {
  const covers = [...document.querySelectorAll('.book__cover')];
  const label = (btn) => btn.setAttribute('aria-label', t(btn.getAttribute('aria-expanded') === 'true' ? 'books.close' : 'books.open'));
  covers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.closest('.book').classList.toggle('is-open', open);
      label(btn);
    });
  });
  onLanguageChange(() => covers.forEach(label));
}

initMenu();
initScrollEffects();
initActiveLink();
initReveal();
initJourney();
initLightbox();
initMediaFallback();
initVideos();
initBooks();

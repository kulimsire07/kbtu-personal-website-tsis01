const header = document.querySelector(".site-header");
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");
const fill = document.getElementById("progress-fill");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  links.classList.toggle("open", !open);
});

links.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("open");
  }
});

const navAnchors = Array.from(links.querySelectorAll('a[href^="#"]'));
const sections = navAnchors
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function setActiveLink() {
  const fromTop = window.scrollY + 120;
  let currentId = null;
  for (const section of sections) {
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      currentId = section.id;
    }
  }
  navAnchors.forEach((a) => {
    const active = a.getAttribute("href") === "#" + currentId;
    a.classList.toggle("active", active);
  });
}

function updateProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  fill.style.width = (ratio * 100).toFixed(2) + "%";
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateProgress();
    setActiveLink();
    ticking = false;
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const observer = "IntersectionObserver" in window
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    )
  : null;

document.querySelectorAll(".reveal").forEach((el) => {
  if (reduced.matches || !observer) {
    el.classList.add("is-visible");
  } else {
    observer.observe(el);
  }
});

/* Lightbox */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
let lastTrigger = null;

function t(path) {
  return document.querySelector(`[data-i18n="${path}"]`)?.textContent || path;
}

function openLightbox(item) {
  lastTrigger = item;
  const img = item.querySelector("img");
  lightboxImg.src = item.dataset.full;
  lightboxImg.alt = img ? img.alt : "";
  const capKey = item.dataset.captionKey;
  lightboxCaption.textContent = capKey ? t(capKey) : "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
  if (lastTrigger) lastTrigger.focus();
  lastTrigger = null;
}

document.querySelectorAll(".gallery__item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

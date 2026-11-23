/* ==========================================================================
   portfolio - main.js
   --------------------------------------------------------------------------
   Small interactions, no framework. The page is static HTML; this file only
   adds motion and behaviour on top:

   1. Theme toggle (light default, persisted in localStorage).
   2. Terminal typing loop in the hero (static lines in the HTML are the
      fallback when JS or motion is unavailable).
   3. GSAP reveals: fade + rise, once, no pinning anywhere.
   4. Scroll progress bar and nav active state.
   5. Magnetic pull on buttons (desktop pointer only).

   If the CDN fails, the page still works: content is visible by default and
   only hidden once JS has confirmed it can animate it.
   ========================================================================== */

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof window.gsap !== "undefined";
const hasST = hasGSAP && typeof window.ScrollTrigger !== "undefined";

/* ==========================================================================
   1. Footer year
   ========================================================================== */
function initYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ==========================================================================
   2. Theme toggle
   ========================================================================== */
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
  });
}

/* ==========================================================================
   3. Terminal typing loop
   ========================================================================== */
const TERM_LINES = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "zaky, ai-native builder" },
  { kind: "cmd", text: "ls ~/projects" },
  { kind: "out", text: "minigame  caturwangsa-app  bomscraper  koperasi-mbg  design-md-studio  holo-komponen" },
];

const TYPE_MS = 50;      // per character while typing a command
const PAUSE_MS = 1600;   // pause between lines
const RESTART_MS = 2600; // pause before the loop restarts

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function initTerminal() {
  // Reduced motion: leave the static lines from the HTML untouched.
  if (prefersReduced) return;
  const body = document.getElementById("terminal-body");
  if (!body) return;

  const caret = document.createElement("span");
  caret.className = "term-caret";
  caret.setAttribute("aria-hidden", "true");

  // Keep looping until the page goes away. Each pass re-types the lines.
  for (;;) {
    body.innerHTML = "";

    for (const line of TERM_LINES) {
      const p = document.createElement("p");
      p.className = line.kind === "out" ? "term-line term-out" : "term-line";
      body.appendChild(p);

      if (line.kind === "cmd") {
        const prompt = document.createElement("span");
        prompt.className = "term-prompt";
        prompt.textContent = "$";
        p.appendChild(prompt);
        const text = document.createElement("span");
        p.appendChild(text);
        p.appendChild(caret);
        for (const ch of line.text) {
          text.textContent += ch;
          await sleep(TYPE_MS);
        }
        caret.remove();
      } else {
        p.textContent = line.text;
      }
      await sleep(PAUSE_MS);
    }

    // Resting caret on a fresh empty line, then restart the loop.
    const rest = document.createElement("p");
    rest.className = "term-line";
    const prompt = document.createElement("span");
    prompt.className = "term-prompt";
    prompt.textContent = "$";
    rest.appendChild(prompt);
    rest.appendChild(caret);
    body.appendChild(rest);
    await sleep(RESTART_MS);
  }
}

/* ==========================================================================
   4. GSAP wiring - hero entrance and scroll reveals
   ========================================================================== */
function initGSAP() {
  if (!hasST || prefersReduced) {
    // No GSAP or user prefers reduced motion: reveal everything, no animation.
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.style.opacity = "1";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance: staggered fade + rise, 0.7s, 90ms stagger.
  gsap.fromTo(
    ".hero [data-reveal]",
    { opacity: 0, y: 22 },
    { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.09, overwrite: "auto" }
  );

  // Everything else: fade + rise when it enters the viewport, once.
  document.querySelectorAll("main [data-reveal]:not(.hero [data-reveal])").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
  });

  ScrollTrigger.refresh();
}

/* ==========================================================================
   5. Scroll progress bar + nav active state
   ========================================================================== */
function initScroll() {
  const bar = document.getElementById("progress-bar");
  let ticking = false;

  function updateBar() {
    ticking = false;
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.width = (p * 100).toFixed(2) + "%";
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateBar);
    }
  }, { passive: true });
  updateBar();

  // Nav underline follows the section in the middle of the viewport.
  const links = document.querySelectorAll(".nav a[data-nav]");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const byId = {};
  links.forEach((a) => { byId[a.getAttribute("data-nav")] = a; });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove("active"));
      const link = byId[entry.target.id];
      if (link) link.classList.add("active");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  ["work", "about", "contact"].forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

/* ==========================================================================
   6. Magnetic buttons (desktop pointer only, max 4px)
   ========================================================================== */
function initMagnetic() {
  if (prefersReduced) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      btn.style.transform = `translate(${(dx * 4).toFixed(1)}px, ${(dy * 4).toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   7. Boot
   ========================================================================== */
function boot() {
  document.documentElement.classList.add("js");
  initYear();
  initTheme();
  initTerminal();
  initGSAP();
  initScroll();
  initMagnetic();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

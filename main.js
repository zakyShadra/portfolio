/* ==========================================================================
   portfolio - main.js
   --------------------------------------------------------------------------
   Small interactions, no framework. The page is static HTML; this file only
   adds motion and behaviour on top:

   1. Theme toggle (light default, persisted in localStorage).
   2. Terminal typing loop in the hero: 6 real scenes in shuffled order,
      with scrollback (lines accumulate, oldest trimmed past 10 lines,
      "$ clear" wipes at the end of each cycle). Static lines in the
      HTML are the fallback when JS or motion is unavailable.
   3. GSAP reveals: fade + rise, once, no pinning anywhere.
   4. Scroll progress bar and nav active state.
   5. Magnetic pull on buttons (desktop pointer only).

   If the CDN fails, the page still works: content is visible by default and
   only hidden once JS has confirmed it can animate it.
   ========================================================================== */

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasST = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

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
   3. Terminal typing loop: 6 real scenes, shuffled each cycle
   ========================================================================== */
const TERM_SCENES = [
  [
    { kind: "cmd", text: "whoami" },
    { kind: "out", text: "zaky, software engineer" },
  ],
  [
    { kind: "cmd", text: "ls ~/projects" },
    { kind: "out", text: "minigame  sabun-palem-app  clipforge  bomscraper  koperasi-mbg  agent-employee  design-md-studio  holo-komponen" },
  ],
  [
    { kind: "cmd", text: "cat ~/stack.txt" },
    { kind: "out", text: "vue · typescript · python · dart" },
    { kind: "out", text: "cloudflare · flutter · vercel" },
  ],
  [
    { kind: "cmd", text: "ls ~/games" },
    { kind: "out", text: "jigsaw  chess  naval  katak-penyihir" },
  ],
  [
    { kind: "cmd", text: "cat ~/now.txt" },
    { kind: "out", text: "IT intern @ PT Catur Wangsa Indah" },
    { kind: "out", text: "staff use my stock + attendance app daily" },
    { kind: "out", text: "also shipping clipforge, a video clipper" },
  ],
  [
    { kind: "cmd", text: "cat ~/motto.txt" },
    { kind: "out", text: "build real things, ship them, keep them useful" },
  ],
];

const PAUSE_MS = 1600; // pause between lines
const REST_MS = 2600;  // pause on the resting prompt between scenes
const CLEAR_MS = 600;  // pause after "clear" before the screen wipes
const MAX_LINES = 10;  // scrollback cap; oldest lines scroll off the top

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Fisher-Yates shuffle of a pool of scene indices. The first scene of a
// new cycle never repeats the last scene of the previous one.
function shuffledOrder(pool, last) {
  const order = [...pool];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (last >= 0 && order[0] === last && order.length > 1) {
    const k = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[k]] = [order[k], order[0]];
  }
  return order;
}

async function initTerminal() {
  // Reduced motion: leave the static lines from the HTML untouched.
  if (prefersReduced) return;
  const body = document.getElementById("terminal-body");
  if (!body) return;

  const caret = document.createElement("span");
  caret.className = "term-caret";
  caret.setAttribute("aria-hidden", "true");

  // The resting prompt line the next command types into, if one exists.
  let rest = null;

  // Humanized typing: a random 30-70ms per character, never a fixed beat.
  async function typeText(el, text) {
    for (const ch of text) {
      el.textContent += ch;
      await sleep(30 + Math.random() * 40);
    }
  }

  // Keep at most MAX_LINES lines; oldest scroll off the top, like a real
  // terminal buffer. The caret always lives on the last line, so trimming
  // the top never touches it.
  function trim() {
    while (body.children.length > MAX_LINES) body.removeChild(body.firstChild);
  }

  // An empty prompt line with the caret, appended to the scrollback.
  function promptLine() {
    const p = document.createElement("p");
    p.className = "term-line";
    const prompt = document.createElement("span");
    prompt.className = "term-prompt";
    prompt.textContent = "$";
    p.appendChild(prompt);
    const text = document.createElement("span");
    p.appendChild(text);
    p.appendChild(caret);
    body.appendChild(p);
    trim();
    return { p, text };
  }

  async function playScene(scene) {
    for (const line of scene) {
      if (line.kind === "cmd") {
        // Type into the resting prompt if there is one, else a fresh line.
        const target = rest || promptLine();
        rest = null;
        await typeText(target.text, line.text);
        caret.remove();
      } else {
        const p = document.createElement("p");
        p.className = "term-line term-out";
        p.textContent = line.text;
        body.appendChild(p);
        trim();
      }
      await sleep(PAUSE_MS);
    }
  }

  // The static HTML already shows scenes 0 and 1 (whoami, ls ~/projects)
  // as history, so the first cycle plays only the other four scenes.
  const ALL = TERM_SCENES.map((_, i) => i);
  const FIRST_CYCLE = [2, 3, 4, 5];
  let lastScene = 1;
  let firstCycle = true;

  for (;;) {
    const pool = firstCycle ? FIRST_CYCLE : ALL;
    for (const idx of shuffledOrder(pool, lastScene)) {
      await playScene(TERM_SCENES[idx]);
      lastScene = idx;

      // Rest on an empty prompt; the next scene's command types into it.
      rest = promptLine();
      await sleep(REST_MS);
    }

    // End of cycle: type "clear" into the resting prompt, then wipe.
    await typeText(rest.text, "clear");
    caret.remove();
    rest = null;
    await sleep(CLEAR_MS);
    body.innerHTML = "";
    firstCycle = false;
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

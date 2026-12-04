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
   7. Project detail popup: a card grows into a detail view
   ========================================================================== */
const PROJECT_DETAILS = {
  minigame: {
    title: "miniGame",
    desc: "miniGame is a small playground on the web where friends can play together without installing anything. It started as a jigsaw game I made to play with my girlfriend and grew into four games that share the same rooms. You make a room, send the code to your friends, and everyone plays in the same place at the same time.",
    features: [
      "Make a room and invite friends with a short code",
      "Four games in one place: jigsaw, chess, a sea battle game, and a frog game",
      "Chess comes with a strong engine when you want to practice alone",
      "Runs in the browser on phones and laptops",
    ],
    tech: "Vue 3, TypeScript, Cloudflare",
    period: "October to November 2026, and still growing",
    links: [
      { label: "Live demo", href: "https://minigames-bxb.pages.dev/" },
      { label: "GitHub", href: "https://github.com/zakyShadra/miniGame-dev" },
    ],
  },
  caturwangsa: {
    title: "Caturwangsa App",
    desc: "This is the app the staff of PT Catur Wangsa Indah use at work. The company makes Sabun Palem soap and runs a small shop, and before this app the stock and the attendance were written down by hand. I built it during my IT internship, and the staff have used it every day since it went live in November 2026.",
    features: [
      "Staff clock in with GPS and a selfie, and a supervisor approves it",
      "Every stock movement is recorded with a photo",
      "A shared stock count every Friday",
      "Sales pages for the shop with cash and QRIS totals",
      "A report for the boss at the end of each day",
    ],
    tech: "React, TypeScript, Cloudflare",
    period: "November 2026, in daily use since",
    links: [{ label: "Live app", href: "https://sabunpalem71.ices.my.id/" }],
  },
  clipforge: {
    title: "ClipForge",
    desc: "ClipForge turns a long video into short clips that are ready to post. You drop in a video from a stream or a podcast, and it finds the moments worth keeping, writes the subtitles, and frames everything for a phone screen. It is a real product that anyone can open and try.",
    features: [
      "Finds the good moments in a long video",
      "Writes subtitles on its own",
      "Frames every clip for TikTok, Shorts, and Reels",
      "Lets you add music and simple sound effects",
      "Simple credits, one clip costs one credit",
    ],
    tech: "TypeScript, Cloudflare, ffmpeg",
    period: "Late November to December 2026",
    links: [{ label: "Live app", href: "https://clipforge-2yi.pages.dev/" }],
  },
  bomscraper: {
    title: "BoMScraper",
    desc: "BoMScraper is a Telegram bot I built for a client who works with Nokia network equipment. Her team used to spend hours reading long Excel files full of part numbers and quantities. Now she sends the file to the bot in Telegram and gets a clean file back, checked and tidy.",
    features: [
      "Send an Excel file in Telegram and get the cleaned file back",
      "Reads every part number and quantity in the file",
      "Adds new rows at the bottom for parts it has never seen",
      "Asks for a tap of confirmation before it finishes",
    ],
    tech: "Telegram Bot API, Google Apps Script, Cloudflare",
    period: "October 2026",
    links: [],
  },
  koperasi: {
    title: "KoperasiMBG",
    desc: "Koperasi MBG is a shop and stock app for a real cooperative near my campus. Members open the public catalog, pick what they need, and place an order. The staff sign in to manage products, stock, and orders, and the manager gets clear reports with revenue charts.",
    features: [
      "A public catalog where members can order",
      "A staff area behind a login, with six kinds of accounts",
      "A stock count every week",
      "Purchase requests that a manager approves first",
      "Reports with revenue charts for the manager",
    ],
    tech: "React, TypeScript, Cloudflare",
    period: "November 2026",
    links: [
      { label: "Live app", href: "https://koperasimbg.ices.my.id/" },
      { label: "GitHub", href: "https://github.com/zakyShadra/KoperasiMBG" },
    ],
  },
  agentemployee: {
    title: "agentEmployee",
    desc: "agentEmployee is my own crew of Telegram bots, working under the name iceCompany. Each bot has one job. One watches my bank emails and writes down every expense, one helps with code, one makes pictures and videos, and one keeps the group on track. They even have a small 3D office page where you can watch them at their desks. There is no website to open for this one, the bots live in Telegram and that is where you talk to them.",
    features: [
      "The expense bot logs every transaction from my bank emails on its own",
      "A recap is sent whenever money comes in or goes out",
      "Help with code, pictures, and videos inside one group chat",
      "A live 3D office that shows what each bot is doing",
    ],
    tech: "Telegram Bot API, Cloudflare, Gmail API",
    period: "October 2026, and still growing",
    links: [],
  },
  design: {
    title: "design-md-studio",
    desc: "design-md-studio is a small tool I made for myself and ended up using on every project. You pick a few colors and answer a few style questions, and it writes a complete design guide for your project, with colors, fonts, shapes, and materials that fit together. This portfolio was styled with a guide from it.",
    features: [
      "Pick colors and get a complete design guide",
      "97 design references built in",
      "Font pairings that already work well together",
      "Shape and material presets for a consistent look",
      "Works right inside VS Code",
    ],
    tech: "TypeScript, VS Code API",
    period: "October to November 2026",
    links: [],
  },
  holo: {
    title: "Holo Komponen",
    desc: "Holo Komponen is a workbench that puts electronics parts in the air in front of you, a bit like the holograms in the Iron Man films. A webcam watches your hand, and the parts follow your fingertip so you can turn them around and wire them together. The photo is me at my desk finishing a small rover build with it.",
    features: [
      "Ten parts in 3D, from an ESP32 to a servo and a wheel",
      "Parts follow your hand through the webcam",
      "Wire parts together into a circuit that lights up",
      "Small guided builds, like the rover in the photo",
    ],
    tech: "Python, MediaPipe, OpenCV",
    period: "October 2026",
    links: [],
  },
};

function initModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  const panel = modal.querySelector(".modal-panel");
  const img = document.getElementById("modal-img");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const feats = document.getElementById("modal-features");
  const tech = document.getElementById("modal-tech");
  const period = document.getElementById("modal-period");
  const linksBox = document.getElementById("modal-links");
  const closeBtn = modal.querySelector(".modal-close");
  const viewer = document.getElementById("modal-viewer");
  let lastFocus = null;
  let closing = false;

  /* Photo zoom and pan, small screens only. The photo opens fitting the
     popup width. Double tap zooms to 1.8x, then dragging moves the photo
     inside its frame, clamped so it never leaves an empty edge. */
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragId = null;
  let dragStartX = 0;
  let dragStartY = 0;

  function applyPhotoTransform() {
    img.style.transform =
      scale > 1 ? `translate(${tx}px, ${ty}px) scale(${scale})` : "";
    viewer.classList.toggle("zoomed", scale > 1);
  }
  function clampPan() {
    const r = viewer.getBoundingClientRect();
    const mx = ((scale - 1) * r.width) / 2;
    const my = ((scale - 1) * r.height) / 2;
    tx = Math.max(-mx, Math.min(mx, tx));
    ty = Math.max(-my, Math.min(my, ty));
  }
  function resetPhoto() {
    scale = 1;
    tx = 0;
    ty = 0;
    dragId = null;
    applyPhotoTransform();
  }
  viewer.addEventListener("dblclick", () => {
    if (!window.matchMedia("(max-width: 700px)").matches) return;
    if (scale > 1) {
      resetPhoto();
    } else {
      scale = 1.8;
      tx = 0;
      ty = 0;
      applyPhotoTransform();
    }
  });
  viewer.addEventListener("pointerdown", (e) => {
    if (scale <= 1) return;
    dragId = e.pointerId;
    dragStartX = e.clientX - tx;
    dragStartY = e.clientY - ty;
    viewer.setPointerCapture(e.pointerId);
  });
  viewer.addEventListener("pointermove", (e) => {
    if (dragId !== e.pointerId) return;
    tx = e.clientX - dragStartX;
    ty = e.clientY - dragStartY;
    clampPan();
    applyPhotoTransform();
  });
  ["pointerup", "pointercancel"].forEach((ev) =>
    viewer.addEventListener(ev, () => {
      dragId = null;
    })
  );

  function fill(slug, card) {
    const d = PROJECT_DETAILS[slug];
    if (!d) return false;
    const cardImg = card ? card.querySelector(".card-figure img") : null;
    img.src = cardImg ? cardImg.getAttribute("src") : "";
    img.alt = cardImg ? cardImg.getAttribute("alt") : "";
    title.textContent = d.title;
    desc.textContent = d.desc;
    feats.innerHTML = "";
    d.features.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      feats.appendChild(li);
    });
    tech.textContent = d.tech;
    period.textContent = d.period;
    linksBox.innerHTML = "";
    d.links.forEach((l) => {
      const a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = l.label;
      linksBox.appendChild(a);
    });
    return true;
  }

  function flyIn(cardImg) {
    if (!cardImg || prefersReduced) return;
    const from = cardImg.getBoundingClientRect();
    const to = img.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const clone = cardImg.cloneNode();
    clone.className = "flip-clone";
    clone.style.left = from.left + "px";
    clone.style.top = from.top + "px";
    clone.style.width = from.width + "px";
    clone.style.height = from.height + "px";
    document.body.appendChild(clone);
    const dx = to.left - from.left;
    const dy = to.top - from.top;
    const sx = to.width / from.width;
    const sy = to.height / from.height;
    clone.style.transformOrigin = "top left";
    const anim = clone.animate(
      [{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }],
      { duration: 330, easing: "cubic-bezier(0.22, 0.68, 0.32, 1)" }
    );
    panel.style.opacity = "0";
    anim.onfinish = () => {
      clone.remove();
      panel.style.opacity = "";
    };
  }

  function open(slug, card, animate = true) {
    if (!card) card = document.querySelector(`[data-project="${slug}"]`);
    if (!fill(slug, card)) return;
    resetPhoto();
    lastFocus = document.activeElement;
    closing = false;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    panel.scrollTop = 0;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        const cardImg = card ? card.querySelector(".card-figure img") : null;
        if (animate) flyIn(cardImg);
        closeBtn.focus({ preventScroll: true });
      });
    });
    try {
      history.replaceState(null, "", "#p-" + slug);
    } catch (e) {}
  }

  function close() {
    if (modal.hidden || closing) return;
    closing = true;
    modal.classList.remove("is-open");
    modal.classList.add("is-closing");
    document.body.classList.remove("modal-open");
    setTimeout(
      () => {
        modal.hidden = true;
        modal.classList.remove("is-closing");
        closing = false;
        if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      },
      prefersReduced ? 20 : 300
    );
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {}
  }

  document.querySelectorAll("[data-project]").forEach((card) => {
    const slug = card.getAttribute("data-project");
    card.querySelectorAll("[data-open-detail]").forEach((btn) => {
      btn.addEventListener("click", () => open(slug, card));
    });
    const fig = card.querySelector(".card-figure");
    const ttl = card.querySelector(".card-title");
    [fig, ttl].forEach((el) => {
      if (el) el.addEventListener("click", () => open(slug, card));
    });
  });
  modal.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", close);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  const m = location.hash.match(/^#p-([a-z]+)$/);
  if (m && PROJECT_DETAILS[m[1]]) {
    open(m[1], null, false);
  }
}

/* ==========================================================================
   8. Boot
   ========================================================================== */
function boot() {
  document.documentElement.classList.add("js");
  initYear();
  initTheme();
  initTerminal();
  initGSAP();
  initScroll();
  initMagnetic();
  initModal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

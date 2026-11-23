---
version: alpha
name: "portfolio-ices-revamp"
description: "Total revamp of portfolio.ices.my.id: professional developer portfolio, fun but restrained, visibly a programmer's site. Ocean Teal dark-first (Zaky's own brand palette, same as clipR), Instrument Serif display + Archivo body + JetBrains Mono code accents. Work as a real grid with proof (live links, repo links, real screenshots), not a hidden horizontal scroll. Motion: smooth GSAP reveals, hover physics, a terminal typing line in the hero."
sources:
  colors: "palette-ocean-teal"
  shape: "Soft preset (studio)"
  layout: "linear.app (hairlines, generous rhythm) + raycast (dev-tool chrome)"
  type: "pairing #1 Instrument Serif + Archivo + JetBrains Mono"
  behavior: "Smooth (studio)"

colors:
  primary: "#2E6F73"
  on-primary: "#EADCC8"
  primary-hover: "#3A8589"
  primary-pressed: "#265E61"
  accent: "#C6601F"
  on-accent: "#FFFFFF"
  accent-hover: "#D9732F"
  ink: "#EADCC8"
  body: "#C9BFA9"
  ink-muted: "#9DB8B4"
  ink-subtle: "#7FB3B8"
  canvas: "#0A0F14"
  surface-1: "#0F3D3E"
  surface-2: "#123F40"
  surface-3: "#16484A"
  hairline: "#1E4A4C"
  hairline-soft: "#16383A"
  hairline-strong: "#2E6F73"
  focus-ring: "#C6601F"
  dot-grid: "#1B3A3C"
  semantic-success: "#59D499"
  light-canvas: "#EADCC8"
  light-surface-1: "#F2E8D5"
  light-surface-2: "#E4D5B8"
  light-ink: "#0A0F14"
  light-body: "#33413F"
  light-hairline: "#C9B894"

typography:
  display:
    fontFamily: Instrument Serif
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.01em
  h1:
    fontFamily: Instrument Serif
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.01em
  h2:
    fontFamily: Instrument Serif
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  h3:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  body:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-strong:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: 0
  small:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  kicker:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.18em
  mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  tag:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em

rounded:
  sm: 8px
  md: 12px
  lg: 16px
  pill: 999px

spacing:
  s4: 4px
  s8: 8px
  s12: 12px
  s16: 16px
  s24: 24px
  s32: 32px
  s48: 48px
  s64: 64px
  s96: 96px

layout:
  container: 1200px
  section-rhythm-desktop: 96px
  section-rhythm-mobile: 64px
  work-grid-desktop: 2 columns, 24px gap
  work-grid-mobile: 1 column, 20px gap
  featured-card: first card spans full width, image 16:9 large
  nav: sticky top, solid canvas with hairline bottom, blur only as enhancement

surface:
  material: Normal
  card-fill: surface-1
  card-border: 1px hairline
  card-shadow-rest: none
  card-shadow-hover: 0 12px 32px rgba(0,0,0,0.35)
  background-pattern: dot grid, 24px, dot-grid color at 55% opacity, fades out below the hero
  grain: none
  button-primary: solid primary, on-primary text, pill radius
  button-accent: solid accent, used at most once per screen (the one CTA)
  button-secondary: transparent, 1px hairline-strong border, ink text, pill radius

behavior:
  character: Smooth
  hero-entrance: staggered fade + rise (kicker, title lines, lead, terminal line, CTAs), 0.7s, power3.out, 90ms stagger
  scroll-reveal: fade + rise 20px, IntersectionObserver or GSAP ScrollTrigger, once
  card-hover: translateY -4px, image scale 1.03 (inside overflow hidden), border to hairline-strong, shadow on, 0.35s ease-out
  button-hover: primary brightens to primary-hover; magnetic pull on desktop pointer only, max 4px
  terminal-typing: types 3 short lines in a loop in the hero ($ whoami, $ ls projects, $ git push), JetBrains Mono, caret blink, pauses 1.6s between lines, stops entirely under prefers-reduced-motion (shows the final static lines instead)
  scroll-progress: 2px accent bar at the very top
  nav-active: mono underline slides to the active section
  theme-toggle: dark default, light is the pale-sand variant of the same tokens, crossfade 0.25s, persisted in localStorage
  reduced-motion: all motion off, everything visible by default

scroll-effects:
  engine: GSAP 3.12.5 + ScrollTrigger (CDN, already in the repo)
  reveals: fade + rise, once, no pinning anywhere
  note: no pinned sections in this revamp. The old pinned globe stage and pinned horizontal work row are removed on purpose, the work must be visible without a scroll marathon.

images:
  rule: real screenshots only, never AI-redrawn, never placeholders
  work-ratio: 16:9, 1400x788 target
  format: WebP preferred, PNG accepted for terminal screenshots
  loading: lazy except the featured card image
  alt: required, describes what the screenshot shows
  object-fit: cover with a safe crop (no cut-off mid-word text as the focal point); if a screenshot has dense text, crop to its most legible region

content-blueprint:
  hero:
    eyebrow: "Software Engineer, Bandung Barat, Indonesia"
    title: "Zaky Shadra Ibnu Hibban"
    lead: "AI-native builder. I ship real products with AI agents under strict review: multiplayer games, internal tools people use every day, and automation that saves hours of manual work."
    terminal-lines:
      - "$ whoami"
      - "zaky, ai-native builder"
      - "$ ls ~/projects"
      - "minigame  caturwangsa-app  bomscraper  koperasi-mbg  design-md-studio  holo-komponen"
    ctas:
      - "See the work (accent)"
      - "Get in touch (secondary)"
    status: "Open to work"
  work:
    heading: "Selected work"
    note: "Six real projects. Every card has a real screenshot, a 2-3 line description, an honest outcome line, stack tags, and links (Live and/or GitHub). Projects without a public link say so plainly in the outcome line instead of faking a link."
    projects:
      - title: "miniGame"
        featured: true
        tagline: "Multiplayer mini-game platform, live on Cloudflare. Four games, real-time rooms, real players."
        outcome: "Jigsaw, chess with full Stockfish 19, 3D naval battles, and a frog game. Built to play with real people, not a demo."
        stack: ["Vue 3", "TypeScript", "Cloudflare Workers", "Durable Objects"]
        live: "https://minigames-bxb.pages.dev/"
        repo: "https://github.com/zakyShadra/miniGame"
      - title: "Caturwangsa App"
        tagline: "Stock and attendance for PT Catur Wangsa Indah (Sabun Palem). Built solo during my IT internship."
        outcome: "Used daily by staff: GPS attendance with selfie approval, barcode stock scans, daily reports. 24 products, 3 warehouses."
        stack: ["React", "TypeScript", "Cloudflare Workers", "D1", "Google Sheets"]
        live: "https://caturwangsa.ices.my.id/"
        repo: null
      - title: "BoMScraper"
        tagline: "Telegram bot that turns Nokia BoM Excel files into clean, structured data."
        outcome: "Built for a real client in October 2026. Every quantity-bearing APN scraped accurately, no manual copy-paste."
        stack: ["Cloudflare Workers", "Google Apps Script", "Telegram Bot API"]
        live: null
        repo: null
      - title: "KoperasiMBG"
        tagline: "Inventory and stock system for a campus cooperative, rebuilt in pure Laravel."
        outcome: "Built for a real cooperative with a real requirements doc: 6 roles, weekly stock opname, purchase requests with approval flow."
        stack: ["Laravel", "Blade", "PHP"]
        live: null
        repo: "https://github.com/zakyShadra/KoperasiMBG"
      - title: "design-md-studio"
        tagline: "A VS Code extension that turns color picks and presets into a DESIGN.md design system."
        outcome: "97 bundled references, font pairings, shape and material presets. This portfolio's own tokens were generated with it."
        stack: ["TypeScript", "VS Code API"]
        live: null
        repo: null
      - title: "Holo Komponen"
        tagline: "Iron Man-style hologram workbench: procedural 3D electronics components you rotate with your index finger."
        outcome: "10 components (ESP32, breadboard, Arduino, LED, resistor, capacitor, 18650, servo, wheel, electric current) tracked from the webcam and rendered live."
        stack: ["Python", "MediaPipe", "OpenCV"]
        live: null
        repo: null
  about:
    heading: "About"
    text: "19-year-old Informatics student at Politeknik Negeri Bandung. I don't hand-write most of my code: I architect, plan, and review AI output, and ship it. Local-first when it matters, cloud when it serves real users. Currently IT intern at PT Catur Wangsa Indah."
    facts:
      - "Based in: Bandung Barat, Indonesia"
      - "Timezone: WIB (UTC+7)"
      - "Focus: AI agents, automation, web apps"
  stack:
    heading: "Stack"
    groups:
      - "Languages: TypeScript, JavaScript, Python, Dart"
      - "Web: Vue, React, Tailwind"
      - "Mobile: Flutter (Dart)"
      - "Backend: serverless-first, Cloudflare Workers + D1, R2 for files, FCM for Android push"
      - "Infra: Cloudflare Workers, Pages, D1, Vercel"
      - "AI: local LLMs (Ollama), agent orchestration, Whisper"
  contact:
    heading: "Contact"
    mail: "zakyshadra@gmail.com"
    links: ["GitHub https://github.com/zakyShadra", "Email mailto:zakyshadra@gmail.com"]

decisions:
  - "Ocean Teal is Zaky's own brand palette (clipR logo), listed by the studio as fitting portfolio sites. Dark-first reads as a programmer's site; the single burnt-orange accent is the fun, used sparingly."
  - "Instrument Serif is the clipR logo typeface, so the portfolio and his brand share one voice. JetBrains Mono is the programmer signal for labels, tags, and the terminal line."
  - "The 3D globe and pinned scroll stage are removed. The 4K textures are heavy, the pinning hid the work behind a scroll marathon, and a planet is not what proves programming skill. Motion now comes from GSAP reveals, hover physics, and the terminal typing line."
  - "The horizontal work row is replaced by a grid. Recruiters and clients scan grids; nobody enjoys scrubbing a pinned row to find a link."
  - "BoMScraper, design-md-studio, and Holo Komponen have no public link. Their cards carry no fake link; the outcome line states the real user or the real artifact instead."
  - "Caturwangsa App repo is private (company system). The card links only the live app, which is login-gated, plus real screenshots."
  - "Location corrected everywhere: Bandung Barat, Indonesia, never Jakarta."
  - "No em dash anywhere in the site copy. Use commas, periods, or hyphens."

do-not:
  - "Do not use em dashes in any site copy, code comment, or commit message."
  - "Do not invent metrics, users, or testimonials. Every number on the page must be true and checkable."
  - "Do not use AI-generated or placeholder images. Screenshots must be real captures of the real projects."
  - "Do not add a link a project does not have."
  - "Do not use purple gradients, glassmorphism panels, or generic AI-slop decoration."

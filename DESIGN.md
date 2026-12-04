---
version: alpha
name: "portfolio-ices-revamp"
description: "Total revamp of portfolio.ices.my.id: professional developer portfolio, fun but restrained, visibly a programmer's site. Mocha Earth light-first (Zaky picked it 2026-11-24 after rejecting the Ocean Teal dark + orange as AI-looking): warm paper editorial, coffee ink, one brown accent. Fraunces display + DM Sans body + Space Mono code accents (studio pairing #2; Zaky rejected Instrument Serif + Archivo + JetBrains Mono as AI-looking and a bad match for the warm theme). Work as a real grid with proof (live links, repo links, real screenshots), not a hidden horizontal scroll. Motion: smooth GSAP reveals, hover physics, and a live typing terminal in plain black in the hero. No dot grid, no AI-slop decoration (antislop-ui)."
sources:
  colors: "palette-mocha-earth"
  shape: "Soft preset (studio)"
  layout: "linear.app (hairlines, generous rhythm) + raycast (dev-tool chrome)"
  type: "pairing #2 Fraunces + DM Sans + Space Mono"
  behavior: "Smooth (studio)"

colors:
  primary: "#6B4A2E"
  on-primary: "#F2EAD9"
  primary-hover: "#7D5A38"
  primary-pressed: "#5A3D24"
  accent: "#6B4A2E"
  on-accent: "#F2EAD9"
  ink: "#1A120E"
  body: "#4A3F33"
  ink-muted: "#7A6A56"
  ink-subtle: "#A88462"
  canvas: "#F2EAD9"
  surface-1: "#FFFDF8"
  surface-2: "#EFE5D0"
  surface-3: "#E7DCC4"
  hairline: "#DDD2BE"
  hairline-soft: "#E8DFCC"
  hairline-strong: "#C9B894"
  focus-ring: "#6B4A2E"
  status-dot: "#3E5A3F"
  semantic-success: "#3E5A3F"
  dark-canvas: "#1A120E"
  dark-surface-1: "#3A2418"
  dark-surface-2: "#2A1A10"
  dark-ink: "#D5C4AE"
  dark-body: "#B8A88F"
  dark-muted: "#A88462"
  dark-hairline: "#4A3423"
  dark-primary: "#A88462"
  dark-on-primary: "#1A120E"

typography:
  display:
    fontFamily: Fraunces
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.01em
  h1:
    fontFamily: Fraunces
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.01em
  h2:
    fontFamily: Fraunces
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.01em
  h3:
    fontFamily: Fraunces
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  body:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-strong:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: 0
  small:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  kicker:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.02em
  mono:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  tag:
    fontFamily: DM Sans
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.06em

rounded:
  sm: 8px
  btn: 10px
  md: 12px
  lg: 16px
  tag: 6px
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
  work-grid-tablet: 2 columns down to 640px, featured card body stacks below 900px
  work-grid-mobile: 1 column, 20px gap
  featured-card: first card spans full width, image 16:9 large
  nav: sticky top, solid canvas with hairline bottom, blur only as enhancement
  section-variation: sections do not share one template. Work is a left-aligned grid. About is two columns (text left, facts right). Stack is a two-column definition list, not cards. Contact is one line plus a large email link.

surface:
  material: Normal
  card-fill: surface-1
  card-border: 1px hairline
  card-shadow-rest: none
  card-shadow-hover: 0 12px 32px rgba(26,18,14,0.12)
  background-pattern: none. Flat canvas, no dot grid, no grid lines, no texture.
  grain: none
  button-primary: solid primary, on-primary text, 10px radius
  button-secondary: transparent, 1px hairline-strong border, ink text, 10px radius
  tag: surface-2 fill, 6px radius, hairline border
  card-radius: 12px, featured card 16px
  pill: only the theme toggle uses the pill radius

behavior:
  character: Smooth
  hero-entrance: staggered fade + rise (kicker, title lines, lead, currently line, CTAs in the left column; terminal in the right column), 0.7s, power3.out, 90ms stagger
  scroll-reveal: fade + rise 20px, IntersectionObserver or GSAP ScrollTrigger, once
  card-hover: translateY -4px, image scale 1.03 (inside overflow hidden), border to hairline-strong, shadow on, 0.35s ease-out
  button-hover: primary brightens to primary-hover; magnetic pull on desktop pointer only, max 4px
  terminal-typing: plain black window, rotates through 6 real scenes in shuffled order each cycle, never the same scene twice in a row, humanized typing at random 30-70ms per character, Space Mono, caret blink, pauses 1.6s between lines. Scrollback: lines accumulate across scenes, oldest trimmed past 10 lines; typed "$ clear" wipes at the end of each cycle. The static HTML seeds the first two scenes (whoami, ls ~/projects) as history, so the window is never empty on load. Stops entirely under prefers-reduced-motion (shows the static whoami + ls lines instead)
  scroll-progress: 2px primary bar at the very top
  nav-active: mono underline slides to the active section
  theme-toggle: LIGHT default (warm paper), dark is the coffee variant of the same tokens, crossfade 0.25s, persisted in localStorage
  status-dot: the "Open to work" dot marks a real state, so it stays, but with no glow and no pulse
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
    layout: "desktop: two columns, text left (eyebrow, name, lead, currently line, CTAs) and terminal right, vertically centered; mobile stacks, terminal after the CTAs"
    eyebrow: "Software engineer, Bandung Barat, Indonesia"
    title: "Zaky Shadra Ibnu Hibban"
    lead: "I build web apps and handy tools that real people use every day, from a stock and attendance app for a soap company to games you can play with friends right in the browser."
    terminal-scenes:
      - "whoami / zaky, software engineer"
      - "ls ~/projects / minigame  sabun-palem-app  clipforge  bomscraper  koperasi-mbg  agent-employee  design-md-studio  holo-komponen"
      - "cat ~/stack.txt / vue, typescript, python, dart / cloudflare, flutter, vercel"
      - "ls ~/games / jigsaw  chess  naval  katak-penyihir"
      - "cat ~/now.txt / IT intern @ PT Catur Wangsa Indah / staff use my stock + attendance app daily / also shipping clipforge, a video clipper"
      - "cat ~/motto.txt / build real things, ship them, keep them useful"
    terminal-rotation: shuffled order each cycle, never the same scene twice in a row, scrollback up to 10 lines, typed "$ clear" wipes at the end of each cycle
    currently: "Currently: IT intern at PT Catur Wangsa Indah (Sabun Palem)."
    ctas:
      - "See the work (primary)"
      - "Get in touch (secondary)"
    status: "Open to work"
  work:
    heading: "Selected work"
    note: "Eight real projects. Every card has a real screenshot, a 2-3 line description, an honest outcome line, stack tags, and links (Live and/or GitHub). Projects without a public link say so plainly in the outcome line instead of faking a link. Outcome lines are plain paragraphs, no decorative left stripe. Links are plain text links, no arrows."
    projects:
      - title: "miniGame"
        featured: true
        tagline: "Multiplayer mini-game platform, live on Cloudflare. Four games, real-time rooms, real players."
        outcome: "Jigsaw, chess with full Stockfish 19, 3D naval battles, and a frog game, all in live multiplayer rooms."
        stack: ["Vue 3", "TypeScript", "Cloudflare Workers", "Durable Objects"]
        live: "https://minigames-bxb.pages.dev/"
        repo: "https://github.com/zakyShadra/miniGame-dev"
      - title: "Caturwangsa App"
        tagline: "Stock and attendance web app for PT Catur Wangsa Indah (Sabun Palem). Built solo during my IT internship, live since November 2026."
        outcome: "Used by staff every day: GPS attendance with selfie approval, stock in and out with photo proof, weekly opname, and daily reports for the boss."
        stack: ["React", "TypeScript", "Cloudflare Workers", "D1"]
        live: "https://sabunpalem71.ices.my.id/"
        repo: null
      - title: "ClipForge"
        tagline: "AI video clipper that turns long videos into vertical clips, built to be run by an AI agent through MCP, not just clicked by hand."
        outcome: "Live product: browser and cloud cutting modes, Whisper transcripts, smart reframe to 9:16, per-clip credits, and a live view of every step the AI takes."
        stack: ["TypeScript", "Cloudflare Workers", "D1", "R2", "ffmpeg", "MCP"]
        live: "https://clipforge-2yi.pages.dev/"
        repo: null
      - title: "BoMScraper"
        tagline: "Telegram bot that turns Nokia BoM Excel files into clean, structured data."
        outcome: "Built for a real client in October 2026. Every quantity-bearing APN scraped accurately."
        stack: ["Cloudflare Workers", "Google Apps Script", "Telegram Bot API"]
        live: null
        repo: null
      - title: "KoperasiMBG"
        tagline: "Storefront and stock system for a real cooperative: public catalog and ordering for members, a staff area behind login."
        outcome: "Live web app built from a real requirements doc: 16 products, 6 roles, weekly stock opname, and purchase requests with an approval flow."
        stack: ["React", "TypeScript", "Cloudflare Workers", "D1"]
        live: "https://koperasimbg.ices.my.id/"
        repo: "https://github.com/zakyShadra/KoperasiMBG"
      - title: "agentEmployee"
        tagline: "My Telegram bot crew on Cloudflare, under my own label iceCompany: specialist bots for expenses, coding, media, and data work, with a live 3D office."
        outcome: "The working core is the expense tracker: it reads myBCA email notifications and logs transactions automatically. Free chat routes to Workers AI with a Colab GPU fallback. Still in active development."
        stack: ["Cloudflare Workers", "Workers AI", "Telegram Bot API", "Gmail API"]
        live: null
        repo: null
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
    text: "I am a 19 year old student of D3 Informatics Engineering at Politeknik Negeri Bandung, now in my third semester. I build software and release it for real people to use. At the moment I am an IT intern at PT Catur Wangsa Indah, the Sabun Palem soap company, where the staff use my stock and attendance app every day."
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
      - "Backend: Cloudflare Workers, with data kept close to the people using it"
      - "Hosting: Cloudflare Pages and Vercel"
      - "Smart tools: Chatbots that answer and help, speech turned into text, image and video makers"
  contact:
    heading: "Contact"
    mail: "zakyshadra@gmail.com"
    links: ["GitHub https://github.com/zakyShadra", "LinkedIn https://www.linkedin.com/in/zakyshadra", "WhatsApp https://wa.me/6285659336849", "Email mailto:zakyshadra@gmail.com"]

decisions:
  - "Popup photo fix and link corrections, 2026-12-05 on Zaky's report from his phone: the popup photo had been rendering 788px tall because the height attribute on the img acted as a fixed height, so it looked zoomed and cropped. The rule now sets height auto with the aspect ratio, and the photo fits the popup width. On small screens a double tap zooms the photo to 1.8x and dragging pans it inside its frame, clamped at the edges. agentEmployee lost all of its outbound links (card and popup): its product is Telegram bots with no web demo, and the Worker page it pointed to is only an OAuth branding landing, so its text now says plainly that the bots live in Telegram. The miniGame repo link was corrected to miniGame-dev, the old one was an empty repo."
  - "Project detail popup, added 2026-12-04 on Zaky's request: every card opens a detail view that feels like the card grows. The card photo flies to the top of the panel while the panel rises and settles, all in about 320ms with the site easing. The popup holds the big photo, a full plain description, the main features, what it was built with, when it was built, and buttons to the live site where one exists. It closes with the close button, a click on the dark area, or Escape, and it respects prefers-reduced-motion. A #p-name link opens a project detail directly."
  - "Copy and font rules, set by Zaky 2026-12-04: write about him in plain flowing sentences, hardly any hyphens or dashes, and no heavy system talk. Say what was built, who it is for, and what came of it. Position him as a developer who builds and releases real products. Never mention AI help or how the code gets written. Fonts stay friendly and easy to read: Space Mono now lives only inside the terminal window, every label and tag uses DM Sans."
  - "Mocha Earth light-first, picked by Zaky 2026-11-24 after he rejected the Ocean Teal dark + burnt-orange build as AI-looking. Warm paper editorial: cream canvas, coffee ink, one brown accent. The dark variant is the same palette's coffee ramp. No second accent color anywhere."
  - "Fraunces + DM Sans + Space Mono (studio pairing #2) replaced Instrument Serif + Archivo + JetBrains Mono on Zaky's call 2026-11-24: the old trio read as the AI portfolio formula and felt cold against the warm paper theme. Fraunces is a soft serif with real character, DM Sans stays quiet, Space Mono replaces the AI-default JetBrains Mono. Instrument Serif now lives only in the clipR logo, not on this page."
  - "The terminal is back at Zaky's explicit request: he likes the live typing, only the teal color was wrong. It is plain black with light text now, default terminal colors, muted gray dots, no colorful chrome. It stays because he asked for it, not because a template has one."
  - "Two-column hero (Zaky picked option A 2026-11-24, over big type and over a portrait): the single left column left the right side empty, so the terminal moved right on desktop. Scrollback fills the window with real history instead of a fixed-height black void."
  - "The terminal rotates through 6 real scenes in shuffled order (Zaky, 2026-11-24): the same two lines on loop read as a screensaver, the rotation reads as a working terminal. Typing is humanized at random 30-70ms per character."
  - "Every tap target is at least 44px: nav links, brand, theme toggle, card links, and contact links all carry padding that reaches the touch minimum, with underlines repositioned to sit just under the text (antislop-layoutmobile). The visual size of the links does not change."
  - "The work grid keeps 2 columns on tablets and collapses only below 640px, where cards stop fitting (antislop-layoutmobile: the middle band is a real state, not a stretched phone stack)."
  - "The dot-grid background is removed (antislop-ui: texture without intent). Flat canvas. The kicker is sentence case with normal tracking, not wide-tracked caps."
  - "Radii are deliberate, not uniform: buttons 10px, cards 12px (featured 16px), tags 6px, pill only for the theme toggle."
  - "Outcome lines lose the decorative left stripe (antislop-ui: a stripe must carry information or go). Links lose the arrows (an arrow on every link points nowhere). The Open to work dot stays because it marks a real state, with no glow and no pulse."
  - "Sections vary in composition: work is a grid, about is two columns, stack is a definition list, contact is one line plus a large email link. No section repeats the centered-title-plus-cards template."
  - "The 3D globe and pinned scroll stage are removed. The 4K textures are heavy, the pinning hid the work behind a scroll marathon, and a planet is not what proves programming skill. Motion now comes from GSAP reveals and hover physics."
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
  - "Do not add a dot grid or grid background, wide-tracked uppercase kickers, pill buttons, decorative left stripes, or arrows on every link (antislop-ui)."
  - "Do not recolor the terminal: it stays plain black with light text, the default terminal look Zaky asked for."

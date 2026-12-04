# portfolio

Single-page portfolio for Zaky Shadra Ibnu Hibban: eight real projects with
real screenshots, live links, and repo links where a public link exists.

## Run

```bash
python3 serve.py          # serves on :8000 and opens a browser
```

Or any static server:

```bash
python3 -m http.server 8000
```

There is **no build step**. Open `index.html` through a server (not `file://`,
because ES modules need a real origin).

## Design

Mocha Earth tokens, defined in `DESIGN.md` (generated with design-md-studio):
light-first warm paper editorial, coffee ink, one brown accent, with a dark
coffee variant on toggle. Fraunces display, DM Sans body and labels, Space Mono only
inside the terminal. Motion is restrained on purpose: GSAP fade-and-rise reveals, card
hover lift, a typing terminal in the hero, and a scroll progress bar. No
pinned sections, no 3D globe: the work is a grid, visible without a scroll
marathon.

## Files

```
index.html      structure + content (cards are static HTML, not JS-injected)
styles.css      Mocha Earth tokens, layout, responsive
main.js         theme toggle, terminal typing loop, GSAP reveals, nav state
DESIGN.md       the design system this page was built from
assets/img/     eight real project screenshots (1400x788, WebP)
serve.py        local dev server
```

## Notes

- Fonts: Fraunces (display), DM Sans (body, labels, tags), Space Mono (terminal only). Loaded from Google Fonts.
- Two themes (light default, dark coffee variant) with a toggle; the choice
  persists in localStorage.
- `prefers-reduced-motion` is respected: the terminal shows its static lines,
  reveals are skipped, everything is visible by default.
- If the GSAP CDN is unavailable, the page still renders: content is only
  hidden once JS confirms it can animate it.
- Project images are real captures of the real projects. No AI-generated or
  placeholder images, no invented metrics, no link a project does not have.

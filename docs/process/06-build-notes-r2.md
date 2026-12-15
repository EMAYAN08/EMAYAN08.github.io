# Round 2 — Developer

- Hero rebuilt: single-line name ≥ 900px, 7/5 split with lede + buttons and a ruled status table (Now / Based with a live `America/Halifax` clock / Stack / Shipping).
- Stats now carry resume numbers: 2+ yrs, −50% onboarding, −70% release effort, 3 certs. Alternating grey cells.
- Stack ticker band (40 s loop, `aria-hidden`, static + wrapped under reduced motion).
- Mobile menu: full-screen inverted overlay, `aria-expanded`/`aria-controls`, focus to first link, Esc closes and returns focus, body scroll locked while open.
- Scroll-spy via IntersectionObserver → `aria-current` + inverted nav item.
- Section numbers are solid ink blocks.
- Projects on a 12-col grid (6/6, 4/4/4, 6/6); hover lifts the card into a bigger shadow.
- Heatmap: columns = weeks, `aspect-ratio:1` cells fill the box at any width; legend added; dark-mode ramp inverted.
- Fixes for Tester r1: uppercase DOCTYPE, redundant roles removed, brand link uses sr-only text instead of a mismatched aria-label, theme button shows "Invert", nav/inline links padded to ≥ 44px tall.

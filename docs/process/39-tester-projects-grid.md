# 39 — Tester (round v3)

- **html-validate:** all 13 pages clean.
- **linkinator (recursive):** 65 links, all 200.
- **test2:** 4 views; 0 errors, 0 axe violations, 0 small targets, no overflow.
- **Responsive audit** (24 sizes × light/dark) on the home page, TechVisor and Trivia Titans: 0 overflow, 0 errors, 0 axe violations, 0 small targets.
- **Pager:**
  - keyboard Enter and Space work, focus stays on the control, and aria-current and the live status update
  - page sizes: 3 per page at 320–600px, 6 per page at 768–2560px
  - resizing keeps your place
  - without JS, all 11 cards show
- **Project pages** (11 × desktop light and mobile dark): no axe violations, no overflow, images load, and the diagram box scrolls on mobile.
- **Lighthouse (local, gzip):** 100 for the home page and TechVisor/ClusterScan on desktop and mobile. Lighthouse against the live site runs after deploy.
- **Bug found and fixed:** a stray `}` left after removing the deck CSS broke the ≤640px rules (hero overflow at 320px).

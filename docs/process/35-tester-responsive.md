# 35 — Tester (round v2r)

- `resp-audit.mjs` covered 24 viewport sizes × light/dark = 48 views:
  - 0 document overflow, 0 off-screen elements
  - 0 console errors
  - 0 axe violations (WCAG 2.2 AA tags)
  - 0 tap targets under 24px
- Drawer check (320×568, 568×320, 844×390, 768×1024): the last item is reachable, and it scrolls when it is taller than the viewport.
- `test2.mjs` (4 views + theme, drawer and reduced motion): all clean.
- html-validate and linkinator: clean.
- Lighthouse, mobile and desktop: 100 / 100 / 100 / 100.

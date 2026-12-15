# 31 — Tester (round v2c)

- Playwright with axe, in desktop and mobile, light and dark: 0 console errors, 0 failed requests, 0 axe violations, 0 small targets, 0 horizontal overflow. The theme, drawer and reduced-motion checks pass.
- html-validate: clean. linkinator: clean.
- Lighthouse, mobile and desktop: 100 / 100 / 100 / 100.
- Cert links: there are 3. Each has target=_blank, rel="noopener noreferrer" and an accessible name of the form "Verify … (opens in new tab)". The hit area is 204×181 on desktop (≥24px). All 3 badges load at a natural width of 144.
- Skill glyphs show computed brand colours, e.g. kubernetes rgb(50,108,229) and azure rgb(0,120,212).

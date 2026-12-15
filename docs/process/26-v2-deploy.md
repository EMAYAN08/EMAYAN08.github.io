# v2 deploy + live verification

- Commit 1dcb10c pushed to main; Pages build succeeded at 12:07 PM AST, Dec 15 2026.
- Live: `/` 200 (v2 markup served), `/assets/img/avatar.jpg` 200 (og:image now resolves), fonts 200, custom 404 works.
- Project sites unaffected: `/techwiser/` 200, `/workout-tracker/` 200.
- Full Playwright + axe suite rerun on the live URL: 0 console errors, 0 failed requests, 0 axe violations, 0 small targets in desktop/mobile × light/dark; theme, drawer and expand-all pass.
- linkinator on live: 25/25 links 200 (LinkedIn skipped; it answers bots with 999).

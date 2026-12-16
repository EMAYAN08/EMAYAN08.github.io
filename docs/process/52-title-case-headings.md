# 52. Title-case section headings

Request: "For section headings, like education, experience, make them in title case! Now it's all lowercase, fix it!"

## Changes
- Home page (`index.html`): 01 — About, 02 — Experience, 03 — Projects, 04 — Education, 05 — Certifications, 06 — Skills, 07 — GitHub. Numbering and em dash kept.
- Project pages (all 11, via `scripts/build-projects.mjs`): Architecture, Overview, Stack, Links.
- 404 page: no section headings (only the "404" title and "This page doesn't exist."), so nothing changed.
- No CSS rule applies `text-transform: lowercase`. The headings have `text-transform: none`.
- Left as they are: the small control labels EXPAND ALL, ALL REPOS and @emayan08 (uppercase by CSS), and the previous/next labels on project pages.

## Checks
html-validate passes. Axe is clean and there is no overflow at 390 and 1440 in light and dark on the home page and project pages. The rendered heading text was checked with Playwright at both widths.

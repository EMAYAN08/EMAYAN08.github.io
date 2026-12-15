# 38 — Developer

- **Single source of truth:** `scripts/projects.mjs` holds the facts, taken from each repo's README, code and config. `node scripts/build-projects.mjs` writes the cards into `index.html` (between the markers) and writes `projects/<slug>/index.html`.
- **Grid:** 1 column below 626px and 2 columns above. JS shows 3 cards per page on 1 column and 6 on 2 columns. Pagination has prev/next and numbered buttons with `aria-current="page"` and `aria-disabled`, plus a live "Showing x–y of n" status. Focus stays on the control that was used. `?p=N` and sessionStorage restore the page. Without JS, all 11 cards show.
- **Cards:** the title link is stretched over the whole card, with a focus outline on the card.
- **Repo diagrams** (7) are converted to WebP at 1000w and 2000w, shown on a white plate that is slightly dimmed in dark mode. A "View the original" link goes to the file in the repo.
- **Drawn diagrams** (TechVisor, TrackHit, FinTrack, MyCampus) are inline SVG themed through CSS variables, with title and desc for accessibility.
- **Mobile:** each diagram sits in a focusable box that scrolls sideways at 45rem, with a swipe hint.
- **CSS:** project-page styles are split into `assets/project.css` to keep render-blocking CSS on the home page small.
- **Performance:** the column count comes from `matchMedia` rather than `getComputedStyle`. This avoids a forced layout, which had pushed TBT to 90 ms.

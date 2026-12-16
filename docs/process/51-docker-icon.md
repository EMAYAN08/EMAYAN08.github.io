# 51. Docker icon fix

Request: "Fix docker icon".

## What was wrong
The Docker chip (home Skills, ClusterScan and TechVisor pages) used the Simple Icons `docker` glyph as a CSS mask, tinted #6172FF. That glyph is Docker's newer abstract logo mark (the "Docker logo 2026" symbol on Wikimedia Commons), not the whale, and the indigo colour is not Docker blue. The mask itself was not clipped and the slug was correct; the mark was simply not the blue whale.

## Fix
- `assets/img/skills/docker.svg`: the whale from Wikimedia Commons "Docker Logo.svg" (fill #1d63ed), keeping only the whale path and cropping the viewBox to its bounding box (0 0 672.5 530.79). No other changes to the artwork.
- Shown as `<img class="si si--img si--docker">`, 0.875rem tall and 1.125rem wide (its aspect ratio), vertically centred, with the same 7px gap to the label as the other chips. The blue reads clearly on dark backgrounds, so no dark variant is needed.
- `scripts/build-projects.mjs` emits the image for the `docker` stack key.

## Other chips
All 48 distinct chips on the home page and project pages were checked at 390 and 1440 in light and dark.
- **GitHub Pages** (TrackHit page): the Simple Icons mark is a "GitHub Pages" wordmark, which shrinks to a dash at 14px. Replaced with the GitHub octocat (Simple Icons `github`, CC0), black #181717 in light mode and white in dark mode.
- **MySQL**: a wordmark too, but still readable as "MySQL" at chip size. Left unchanged.
- The other icons render correctly. Room, Retrofit, AsyncStorage and WidgetKit keep the neutral glyph because they have no official logo.

## Checks
html-validate passes. Axe is clean and there is no overflow at 390 and 1440 in light and dark on the home page, ClusterScan, TechVisor and TrackHit. Linkinator: 80/80 return 200.

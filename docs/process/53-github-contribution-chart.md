# 53. GitHub-style contribution chart

Request: "Instead of a heatmap for github contributions, can you make it look like an actual github contribution chart?"

## What changed
The dot heatmap in 07 — GitHub is replaced by a chart styled after GitHub's profile contribution graph:
- 53 weeks of columns, Sunday to Saturday rows, 10px rounded squares (2px radius) with a 3px gap on phones. On screens 641px and wider the content column is 650px, so the cells are 9px with a 2px gap and the whole year fits.
- Month labels on top, Mon/Wed/Fri labels on the left.
- GitHub's green scale. Light: #ebedf0, #9be9a8, #40c463, #30a14e, #216e39. Dark: #161b22, #0e4429, #006d32, #26a641, #39d353. Levels come from GitHub's own `contributionLevel` (quartiles).
- Header "N contributions in the last year", footer with "Learn how we count contributions" and the Less/More legend, and a thin rounded border around the graph.
- Tooltip on hover or keyboard focus, worded like GitHub's ("22 contributions on December 15th."). Each cell is focusable (roving tabindex), and the arrow keys, Home and End move between days.
- Phones (640px and below): the grid scrolls sideways inside the box. `direction: rtl` on the scroll box makes it start at the right end, so the latest weeks show by default, with or without JS. The weekday labels stay pinned on the left.

## Data and rendering
`scripts/build-contrib.mjs` reads the calendar from the GitHub GraphQL API through `gh` and writes `assets/contrib.json` plus the chart markup in `index.html` (between the contrib markers). The chart is static HTML, so it shows without JS. `--offline` rebuilds the HTML from the saved JSON.

## Checks
html-validate passes. Axe is clean and there is no overflow at 390 and 1440 in light and dark.

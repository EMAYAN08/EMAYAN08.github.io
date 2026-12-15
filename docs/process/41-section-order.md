# 41 — Section order

At the owner's request, the home page now runs: 01 about, 02 experience, 03 projects, 04 education, 05 certifications, 06 skills, 07 github.

- The section blocks were swapped in `index.html` and the labels renumbered.
- The sidebar nav was reordered. The mobile drawer is the same element, so it changed too.
- Project pages were rebuilt, since their sidebar is copied from `index.html`.
- Scroll-spy, back links (`#projects`) and tests key on section ids, not order, so they needed no changes. The site has no keyboard shortcuts.
- **Quick checks:**
  - html-validate: 13 pages clean.
  - test2: desktop and mobile, light and dark. 0 errors, 0 axe violations, 0 small targets, no overflow. The drawer works.
  - linkinator: 65 links, all 200.

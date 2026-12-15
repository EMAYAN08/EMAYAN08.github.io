# Round 1 — Developer

Implemented the Planner's spec as plain static files:

- `index.html`: one page, landmarks, skip link, sticky nav, hero + stats strip, sections 01–07, inverted footer.
- `assets/style.css`: tokens (ink/paper/greys), Archivo variable at 75% width for display, JetBrains Mono for labels, 3px rules, 6px hard shadows, buttons that "press" into their shadow. Dark mode = full inversion via `[data-theme="dark"]`.
- `assets/main.js` (1.6 KB): theme toggle persisted to localStorage (applied pre-paint in `<head>` to avoid a flash), heatmap rendered from `assets/contrib.json`.
- `scripts/build-contrib.mjs`: pulls the contribution calendar with `gh api graphql`.
- Fonts self-hosted (Archivo 90 KB, JetBrains Mono 31 KB). No third-party requests at runtime.
- `404.html` in the same style.

Content: 7 projects, 3 roles, 2 degrees, 3 certs with verify links, 8 skill groups. No phone, email, GPA, salary or age.

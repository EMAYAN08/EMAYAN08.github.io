# Skill logos — Developer

Request: official logos on each skill tag.

- Source: Simple Icons v16.41.0 (npm `simple-icons`), CC0. 23 original SVGs copied unmodified into `assets/icons/`; drawn as CSS masks on a 14px `<span>` (`mask: url(icons/<slug>.svg)`, `background: currentColor`). A first version used an SVG `<use>` sprite; Lighthouse mobile dropped to 98–99 (style/layout long task 112 → 160 ms), so it was replaced by masks plus `content-visibility: auto` on the off-screen chip list.
- Mapping: OpenShift → redhatopenshift, Argo CD → argo, GitLab CI → gitlab, Java → openjdk, Bash → gnubash, React Native → react, Node.js → nodedotjs.
- **No Simple Icons logo** (removed at the owners' request): AWS, Azure, DynamoDB → neutral 2×2 dot glyph (own work, echoes the halftone motif), same 14px slot so every tag aligns.
- Style: 14px, grey (`--soft`), 7px gap before the label. On hover the logo eases to its brand colour; brands too dark for the dark theme (Kubernetes, Terraform, Python, MySQL) go to the foreground colour instead, and black-only marks (Helm, OpenJDK) stay grey.
- A11y: every icon `aria-hidden="true" focusable="false"`; labels unchanged.
- Credits: `assets/icons/CREDITS.md`, README "Credits", and an HTML comment above the footer.

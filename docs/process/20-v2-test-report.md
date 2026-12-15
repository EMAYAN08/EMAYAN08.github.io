# v2 Round 1 — Tester

Screenshots: `/workspace/portfolio-shots/v2r1/`. Same harness as v1, rewritten for v2 (scrolls the page first so reveal-on-scroll content is visible in full-page shots).

| Check | Result |
|---|---|
| Console errors / failed requests (4 views) | 0 / 0 |
| Fonts loaded | Geist, Geist Mono, Geist Pixel ✅ |
| Horizontal overflow | none |
| Reveal: elements left hidden after scroll | 0 ✅ |
| Theme: click dark → persists across reload, aria-checked; ArrowLeft → light | ✅ |
| Expand all → both experience rows open | ✅ |
| Drawer: open, focus moves in, Esc closes + focus back, link closes and scrolls | ✅ |
| Reduced motion | smooth scroll off, sections fully visible ✅ |
| Lighthouse mobile / desktop | Perf 100 · **A11y 96** · BP 100 · SEO 100 (both) |

## Failures
1. **axe color-contrast (serious, 17 nodes, light mode)**: section titles, project-row tags and dates use #a3a3a3 on white = 2.5:1. Needs ≥ 4.5:1. Dark mode passes.
2. **html-validate (6)**: `role="radio"` buttons → use native radio inputs; three inline styles in 404.html.
3. **Small targets**: logo link 15px tall; education program links 18px tall.
4. og:image (`assets/img/avatar.jpg`) 404 on the live domain: expected until deploy.
5. Mobile drawer slides under the sticky bar, so its own logo is hidden behind the bar.

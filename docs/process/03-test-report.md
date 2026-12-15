# Round 1 — Tester

Served with `python3 -m http.server`, driven by Playwright (Chrome 157) at 1440×900 and 390×844 (DPR 2), light and dark. Tools: axe-core (WCAG 2.1 AA + best practice), html-validate, linkinator, Lighthouse 12 (mobile + desktop).
Screenshots: `/workspace/portfolio-shots/r1/`.

| Check | Result |
|---|---|
| Console errors / failed requests | 0 / 0 (all 4 views) |
| Horizontal overflow (page) | none (scrollWidth = viewport) |
| axe violations | 0 |
| Keyboard: first Tab | lands on "Skip to content" ✅ |
| Heatmap | 367 cells rendered ✅ |
| Lighthouse mobile | Perf 100 · A11y 100 · BP 100 · SEO 100 |
| Lighthouse desktop | Perf 100 · A11y 100 · BP 100 · SEO 100 |

## Failures to fix
1. **html-validate (4 errors)**: lowercase doctype (index + 404); redundant `role="banner"` on header and `role="contentinfo"` on footer.
2. **Lighthouse `label-content-name-mismatch`**: brand link's aria-label "Emayan Vadivel, back to top" doesn't contain its visible text "EV_".
3. **Touch targets < 24px tall**: the six nav links, "@EMAYAN08 ↗" and "Back to top ↑".
4. **Mobile navigation missing**: nav links are `display:none` under 640px and nothing replaces them. Functional failure, not just cosmetic.
5. Linkinator: `https://emayan08.github.io/` (og:url) 404 — expected before first deploy; recheck after deploy.
6. Heatmap overflows inside its own scroll box on mobile (acceptable, but must be clearly scrollable or fit).

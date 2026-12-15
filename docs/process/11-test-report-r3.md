# Round 3 — Tester

Screenshots: `/workspace/portfolio-shots/r3/` (incl. `mobile-menu-open.png`).

| Check | Result |
|---|---|
| Console errors / failed requests | 0 / 0 |
| html-validate | 0 |
| axe, 4 views | 0 |
| Touch targets < 24px | 0 |
| Name fit (right edge / container) | 360: .98 · 390: .98 · 768: .98 · 1024: .988 · 1440: .988 ✅ |
| Menu: open → aria-expanded, overlay, focus on "About" | ✅ |
| Menu: Esc → closed, focus back on Menu button | ✅ |
| Menu: link click closes + scrolls to Skills | ✅ |
| Menu: scroll-spy after jump to Skills | ❌ reported "Certs" |
| Lighthouse mobile / desktop | 99*/100/100/100 · 100/100/100/100 (*max-potential-fid noise) |

## Failures
1. **Scroll-spy after a long jump.** Investigated with a step-through script: every section highlights correctly once the smooth scroll ends (About→Skills all correct, section top lands at 72px). The failure was the test reading the state 900 ms into a ~8,000px smooth scroll. Fix the test to wait for scroll to settle; no site bug.

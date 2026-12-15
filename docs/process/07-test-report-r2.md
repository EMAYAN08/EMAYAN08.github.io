# Round 2 — Tester

Screenshots: `/workspace/portfolio-shots/r2/`.

| Check | r1 | r2 |
|---|---|---|
| Console errors / failed requests | 0 / 0 | 0 / 0 |
| html-validate | 4 errors | **0** ✅ |
| axe (WCAG 2.1 AA + BP), 4 views | 0 | 0 |
| Touch targets < 24px | 8 | **0** ✅ |
| Lighthouse `label-content-name-mismatch` | fail | **pass** ✅ |
| Mobile navigation | missing | Menu button present ✅ (interaction not yet automated) |
| Page horizontal overflow | none | none (ticker overflow is clipped inside its band by design) |
| Lighthouse mobile / desktop | 100/100/100/100 | 100/100/100/100 |
| Reduced motion | scroll-behavior auto ✅ | ✅, ticker static |

## Open items
1. Mobile menu open/close/Esc/focus-return is not covered by an automated test yet — add it.
2. og:url 404 still expected until first deploy.

No failures.

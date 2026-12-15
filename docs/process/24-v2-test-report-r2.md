# v2 Round 2 — Tester

Screenshots: `/workspace/portfolio-shots/v2r2/`, final in `/workspace/portfolio-shots/v2/`.

| Check | r1 | r2 |
|---|---|---|
| axe (WCAG 2.1 AA + BP), 4 views | 17 contrast nodes (light) | **0** ✅ |
| html-validate | 6 errors | **0** ✅ |
| Small targets | 3 | **0** ✅ |
| Console errors / failed requests | 0 / 0 | 0 / 0 |
| Theme radios: click, persist, arrow keys | ✅ | ✅ |
| Drawer: focus lands on first link | ❌ (stayed on button) | ✅ "About" |
| Drawer: Esc closes, focus back | ✅ | ✅ |
| Lighthouse mobile | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** |
| Lighthouse desktop | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** |

No open failures. og:image 404 clears on deploy (rechecked live in `25-v2-deploy.md`).

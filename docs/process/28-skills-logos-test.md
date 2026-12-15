# Skill logos — Tester

| Check | Result |
|---|---|
| 26 tags, 26 icons rendered at 14×14 with a mask image (desktop/mobile × light/dark) | ✅ |
| All icons `aria-hidden="true"`; tag heights identical (alignment) | ✅ |
| Hover: Python icon → brand #3776AB (light) | ✅ |
| axe WCAG 2.1 AA + BP, 4 views | 0 violations |
| html-validate | 0 errors |
| Console errors / failed requests | 0 / 0 |
| Small targets / horizontal overflow | 0 / 0 |
| Theme switch, drawer, expand-all regressions | none |
| Lighthouse desktop | 100 / 100 / 100 / 100 |
| Lighthouse mobile, first build (SVG `<use>` sprite) | **98–99** perf: style/layout long task 112 → 160 ms ❌ |
| Lighthouse mobile, after switch to CSS masks + `content-visibility` | 100 / 100 / 100 / 100 (4/4 consecutive perf runs = 100) ✅ |

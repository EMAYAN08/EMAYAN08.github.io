# Round 4 — Tester (pre-deploy)

Screenshots: `/workspace/portfolio-shots/r4/`.

| Check | Result |
|---|---|
| Console errors / failed requests (4 views) | 0 / 0 |
| html-validate | 0 errors |
| axe WCAG 2.1 AA + best practice (4 views) | 0 violations |
| Touch targets < 24px | 0 |
| Keyboard: first Tab → skip link | ✅ |
| Name fit | .98–.988 at 360–1440 ✅ |
| Menu open / Esc / focus return / link closes | ✅ |
| Scroll-spy after jump to Skills | ✅ "Skills" (test now waits for scroll to settle) |
| Heatmap cells | 367 desktop, 185 mobile (182 days + 3 alignment pads) ✅ |
| Reduced motion | smooth scroll off, ticker static ✅ |
| Lighthouse mobile | Perf 100 · A11y 100 · BP 100 · SEO 100 |
| Lighthouse desktop | Perf 100 · A11y 100 · BP 100 · SEO 100 |
| Links | all 200 except og:url (site not deployed yet) and LinkedIn (skipped: it rejects bots with 999) |

No failures. Post-deploy check to follow in `17-deploy.md`.

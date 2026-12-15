# Deploy + live verification

- Repo: https://github.com/EMAYAN08/EMAYAN08.github.io (public), GitHub Pages from `main` / root.
- First Pages build: success at 11:34 AM AST, Dec 15 2026.
- Live checks against https://emayan08.github.io/:
  - `/` 200, title "Emayan Vadivel — Cloud & DevOps Engineer"; `/assets/contrib.json` 200; unknown path → custom 404.
  - Existing project sites still resolve: `/techwiser/` 200, `/workout-tracker/` 200.
  - Full Playwright suite rerun on the live URL: 0 console errors, 0 failed requests, 0 axe violations in all 4 views; menu + scroll-spy + name-fit pass.
  - linkinator: 21/21 links 200 (LinkedIn skipped; it answers bots with 999).

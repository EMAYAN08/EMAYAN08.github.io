# 45 — Years of experience computed, not hardcoded

- **Start date:** July 2024. It comes from the earliest cloud/DevOps role on `EmayanVadivel_Resume.pdf`, the Platform Engineer application sent on 19 Jan 2026 (Gmail): Software Engineer, Wipro – TD Bank (client), 07/2024 – 05/2025, covering AWS EKS automation, backups and Terraform.
  - The DalTRAC Cloud Engineer Co-op isn't on that resume, so it can't set the date.
- **Single source:** `data-exp-start="2024-07"` on the stat's `<dd>` in `index.html`.
- **`expSpan()` in `assets/main.js`** (between `// exp:start` and `// exp:end`) counts whole months from the 1st of the start month to today.
  - It shows `N+ yrs`, using the floor of full years, or `N mos` under a year. The title gives the exact span, e.g. "2 yrs 5 mos since Jul 2024".
- **No-JS fallback:** `scripts/build-projects.mjs` reads the same function out of `main.js` and writes the current value into the HTML at build time.
- No other hardcoded years-of-experience text was found (meta, OG tags, project pages, `projects.mjs`; the site has no JSON-LD).
- **Checks:** 15 edge-date unit cases pass (`portfolio-work/tools/exp-test.mjs`), covering month boundaries, Dec→Jan and leap day. html-validate passes, and axe and overflow are clean at 390 and 1440 in light and dark.

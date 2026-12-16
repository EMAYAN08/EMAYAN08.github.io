# 55. Keeping the contribution chart current

## 1. Scheduled snapshot refresh (GitHub Actions)
`.github/workflows/refresh-contributions.yml` runs every 6 hours (cron `23 */6 * * *`) and on `workflow_dispatch`.
It runs `node scripts/build-contrib.mjs` with `GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` (the gh CLI picks this up for the GraphQL query).
If `assets/contrib.json` or `index.html` changed, it commits them as `chore: refresh contributions [skip ci]` and pushes to main.
`permissions: contents: write, pages: write`.

Pages is deployed from the branch ("legacy" build). A push made with GITHUB_TOKEN does not start other workflows, so when the job commits, it also calls `POST /repos/{repo}/pages/builds` to start the Pages build.

`scripts/build-contrib.mjs` keeps the old `updated` date when the total and weeks are unchanged, so a new day alone doesn't cause a commit.

## 2. Live refresh in the browser (main.js)
After the `load` event, on idle (`requestIdleCallback`, or `setTimeout` 1500 ms), main.js fetches
`https://github-contributions-api.jogruber.de/v4/EMAYAN08?y=last` (CORS `*`) with a 3 s abort timeout.
If the response is valid, it rebuilds the day cells (level + aria-label), the month labels and the total in place, and sets `data-live="true"` on `#ghc`.
If the request fails, times out or returns bad data, the build-time snapshot stays.
The tooltip and keyboard handlers are now delegated from the grid, so they keep working after the cells are replaced.
The grid keeps its size, so CLS stays 0.

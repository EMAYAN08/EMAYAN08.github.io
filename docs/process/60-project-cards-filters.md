# 60. Project cards: stack icon badges, tag filters, 4 cards per page

Home page Projects section only. Project pages are unchanged.

## Stack icon badges
- The stack text on each card (`pcard__stack`) is replaced by overlapping circular badges (`.avs` / `.av`), built by `avatars()` in `scripts/build-projects.mjs` from each project's `stack` list.
- Each badge is 2rem, white in both themes, with a light grey ring and a 2px ring in the card colour so overlaps read cleanly. Logos come from the same `chipIcon()` as the project pages (official logo images in `assets/img/skills/`, Simple Icons masks in `assets/icons/`). Stack items without a logo (AsyncStorage, WidgetKit, Room, Retrofit, Maven, SonarQube) use the neutral 2x2 dot glyph.
- The icon rules that only lived in `project.css` (Expo, Express, Swift, Kotlin, Spring Boot, ...) are repeated at the end of `style.css`, because the home page does not load `project.css`.
- Up to 6 icons are shown; with more than 6, the first 5 are shown plus a `+N` badge whose tooltip lists the rest.
- Each badge has `tabindex="0"`, sr-only text with the technology name, and a CSS tooltip (`data-tip`) on hover and keyboard focus. The list has an `aria-label` "Stack: ...".
- The badges sit above the card's stretched link, so a click or tap on a badge still opens the project (handled in `main.js`).

## Filter pills
- `scripts/projects.mjs` gained a `tags` array per project and `filterTags` (id, label, order). `build-projects.mjs` writes the pills between the projects markers and fails the build on an unknown tag id.
- Pills: All 15, Cloud 10, AWS 6, Azure 3, GCP 1, CI/CD 4, DevOps 4, IaC / Terraform 4, Kubernetes 2, Mobile 4, Web 5. Only tags with at least one project are rendered.
- Tag assignment: Cloud = runs on or provisions a cloud provider; CI/CD = has a pipeline (PizzaMan CodePipeline, Static Website on Azure DevOps pipeline, Spring Boot Jenkins, HA Jenkins); DevOps = ClusterScan (Kubernetes operator), Static Website on Azure (Azure DevOps), Spring Boot Jenkins, HA Jenkins; IaC = Terraform projects; Mobile = TechVisor, TrackHit, BStore, MyCampus; Web = PAT, Trivia Titans, PizzaMan, Static Website on Azure, FinTrack.
- Pills are buttons with `aria-pressed`, single select, All by default. Filtering is client side. Choosing a filter resets to page 1. `?tag=<id>` and `?p=<n>` in the URL are honoured on load.
- Pills wrap on desktop and scroll horizontally on phones (<= 625px).
- Without JS the pills are hidden (`.filters` is `display: none` unless `html.js`) and every card is shown.

## Pagination
- 4 cards per page at every width (was 6 on wide screens, 3 on phones). Prev/next and page numbers, `aria-current="page"`, buttons 2.75rem (44px). The pager is hidden when a filter leaves one page.
- Page changes scroll back to the Projects heading only if it is above the viewport (or under the mobile top bar). Cards fade/slide in over .22s, disabled with `prefers-reduced-motion`.
- The saved page in sessionStorage is no longer restored, so the first paint always matches page 1.
- To avoid layout shift on load, `html.js .pgrid:not([data-ready]) > li:nth-child(n+5)` hides cards after the 4th until the script has rendered.

## Checks
- axe on #projects: 0 violations at 1440 and 390, light and dark, page 1, page 2 and AWS filter. The pill counts needed a fix: at 70% opacity they were 4.47:1 (light) and 4.07:1 (dark); they now use `--soft`.
- Load CLS 0. html-validate clean. No JS: 15 cards visible, pills hidden.

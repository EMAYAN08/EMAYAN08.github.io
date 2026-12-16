# 61. Email contact link

The user asked to add their Gmail address (emayanramalingam@gmail.com) to the site, which overrides the earlier no-email rule.

Where it appears, on the home page and on all 15 project pages (project pages copy the sidebar from index.html in `scripts/build-projects.mjs`, so rebuilding carries it over):
- Sidebar "Elsewhere" list: a new "Email" item after LeetCode, with a line-style envelope icon matching the other sidebar icons, linking to `mailto:`.
- Sidebar footer (`.side__mail`): the line under "For work and collaborations, reach me on" now shows the email address with the envelope icon and a `mailto:` link, instead of the LinkedIn URL. LinkedIn is still in the Elsewhere list above.
- Home hero link row: "email" added after github, linkedin and leetcode, as a `mailto:` link (no external-link arrow, since it opens the mail app).

There is no JSON-LD Person schema on the site, so none was updated. The footer has no contact links. The 404 page has no sidebar.

Checks: html-validate clean; axe 0 on home and TechVisor at 1440 and 390, light and dark; the email text fits in the sidebar; no horizontal overflow.

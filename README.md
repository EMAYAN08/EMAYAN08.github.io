# emayan08.github.io

Personal portfolio of **Emayan Vadivel**, Cloud & DevOps engineer in Halifax, Nova Scotia.
Live: https://emayan08.github.io/

Quiet, minimal, static (v2, Dec 2026). Geist / Geist Mono / Geist Pixel self-hosted (SIL OFL), halftone portrait, light/dark/system theme. No framework, no build step, no third-party requests.

```
index.html            the whole site
404.html
assets/style.css      design tokens + layout
assets/main.js        theme switch, drawer, scroll-spy, expand-all, reveal, dot heatmap
assets/img/           halftone portraits (light/dark) + avatar
assets/contrib.json   GitHub contribution calendar (regenerate below)
assets/fonts/         Geist, Geist Mono, Geist Pixel (SIL OFL)
scripts/build-contrib.mjs
docs/process/         planner / developer / tester / critic notes, round by round
```

## Local preview
```
python3 -m http.server 8000
```

## Refresh the GitHub heatmap
```
node scripts/build-contrib.mjs   # needs an authenticated gh CLI
```

## Editing content
All content is plain HTML in `index.html`, one `<section>` per area (About, Projects, Experience, Education, Certifications, Skills).

## Credits
Skill logos: [Simple Icons](https://simpleicons.org) (CC0 1.0), self-hosted in `assets/icons/`. Brand logos are trademarks of their respective owners. See `assets/icons/CREDITS.md`.
Fonts: Geist, Geist Mono, Geist Pixel by Vercel (SIL OFL 1.1).

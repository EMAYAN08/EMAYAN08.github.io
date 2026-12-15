# emayan08.github.io

Personal portfolio of **Emayan Vadivel**, Cloud & DevOps engineer in Halifax, Nova Scotia.
Live: https://emayan08.github.io/

Monochrome, brutalist, static. No framework, no build step, no third-party requests.

```
index.html            the whole site
404.html
assets/style.css      design tokens + layout
assets/main.js        theme toggle, mobile menu, scroll-spy, Halifax clock, heatmap
assets/contrib.json   GitHub contribution calendar (regenerate below)
assets/fonts/         Archivo + JetBrains Mono (SIL OFL)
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

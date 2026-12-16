# 57. Product Availability Tracker diagram colours

Request: "fix this one as well: https://emayan08.github.io/projects/product-availability-tracker/" — make the diagram
match the coloured view in its GitHub repo, like the Static Website on Azure fix (note 56).

## Cause
Same cause as note 56. The site file `assets/img/diagrams/product-availability-tracker.svg` was byte-identical to
`architecture/Azure-Basic-Template-serverless.svg` @ 5251f6d in ProductAvailabilityTracker (sha256 c1abdbde…).
It is a draw.io export with `color-scheme: light dark` and `light-dark(A, B)`. The light-scheme values A are
mostly black/white (e.g. `light-dark(#000000,#0000FF)`, `light-dark(#FFFFFF,#CCE5FF)`); the dark-scheme values B
carry the colours: blue Azure frame, tinted Frontend/Backend/Database/Notification panels, coloured dashed arrows.
The site forces the light scheme on the `<img>`, so it showed the black-and-white version. GitHub's preview shows
the coloured version when the viewer is in dark mode.

The file has 871 `light-dark(` in total, but 825 of them are inside the root `content="..."` attribute, which is
draw.io's saved editor source and is never rendered. Only 46 are in rendered markup.

Embedded images: 25 PNG and 10 rendered SVG icons, none with light-dark or color-scheme. (One more SVG data URI
with light-dark exists only inside the unrendered `content` attribute.)

## Change
- `scripts/fix-azure-diagram.mjs` generalised to a list of diagrams: Static Website on Azure and Product
  Availability Tracker. Each is regenerated from its kept original in `assets/img/diagrams/src/` with
  `light-dark(A, B)` -> B. The leftover check now ignores the unrendered `content` attribute.
- Original kept: `assets/img/diagrams/src/product-availability-tracker.original.svg` (sha256 c1abdbde…).
- Still imported by `scripts/build-projects.mjs`. Tested: overwriting the site file with the original and rebuilding
  restores the fixed file.
- Caption: "shown as is (animated)" -> "shown with its dark-mode colours (animated)".

## Verification
- With animations frozen, the fixed SVG is pixel-identical to the original rendered in dark colour scheme
  (0 differing pixels), which matches GitHub's dark-mode preview.
- The animation still runs (two frames differ).
- html-validate passes; axe 0 violations locally and live at 1440/390, site light and dark.
- Screenshots: `/workspace/portfolio-shots/v3/pat-diagram/`.

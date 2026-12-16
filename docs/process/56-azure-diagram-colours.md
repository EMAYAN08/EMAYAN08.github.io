# 56. Static Website on Azure diagram colours

Request: the diagram on /projects/static-website-azure/ looks mostly black-and-white, while the original
`images/az-static-web-animated.svg` in EMAYAN08/Static-Web-App-Azure looks coloured on GitHub.

## What was actually going on
The site file was byte-identical to the original (sha256 fd9b7f82…). The SVG is a draw.io export that uses
`light-dark(A, B)` in 30 places, with `color-scheme: light dark` on the root. The two branches are not
"light colours" and "dark colours" in the usual sense:

| property | A (light scheme) | B (dark scheme) |
|---|---|---|
| box borders | rgb(0,0,0) black | rgb(51,153,255) blue / rgb(255,255,255) |
| flow arrows | rgb(0,0,0) black | blue rgb(51,153,255), red rgb(153,0,0), green rgb(0,153,0) |
| subscription / DevOps fills | white | pale blue rgb(216,235,255) |
| side panels | white | light grey rgb(230,230,230) |

So the **light** branch is the black-and-white one and the **dark** branch is the coloured one.
The portfolio forces the light branch (`.diagram__box--svg img { color-scheme: light }`), and a browser in light
mode would pick it anyway. GitHub's file preview follows the viewer's colour scheme: in light mode GitHub shows the
same black-and-white diagram as the site did; in dark mode GitHub shows the coloured one. The coloured GitHub view
the user described is the dark-scheme rendering. The embedded icons (Azure logo, CDN, storage, GitHub, …) are
coloured in both branches and render fine inside `<img>`.

Consequence: the requested change (replace `light-dark(A, B)` with A) would have kept the black-and-white look.
Instead each `light-dark(A, B)` was replaced with **B**, the dark-scheme value.

## Change
- `scripts/svg-light-dark.mjs`: parenthesis- and quote-aware scanner that replaces `light-dark(A, B)` with A or B
  (`--pick=light|dark`), handles nested `rgb(...)` / `var(--ge-dark-color, #121212)`, removes
  `color-scheme: …`, and would decode/fix/re-encode embedded `data:image/svg+xml` images (none of the 7 contain
  light-dark or color-scheme).
- `scripts/fix-azure-diagram.mjs`: regenerates `assets/img/diagrams/static-website-azure.svg` from
  `assets/img/diagrams/src/static-website-azure.original.svg` (the original, byte for byte) with `--pick=dark`.
  It is imported by `scripts/build-projects.mjs`, so rebuilds keep the fix.
- Result: 0 `light-dark(`, 0 `color-scheme`, XML parses, animations unchanged (dash flow still moves),
  embedded images byte-identical.
- Caption: "shown as is (animated)" became "shown with its dark-mode colours (animated)".

## Verification
- Pixel diff with animations frozen: fixed SVG = original rendered in dark colour scheme (0 differing pixels);
  the light-pick variant = original in light scheme (0 differing pixels).
- Page checked locally and live, site light and dark, 1440 and 390 wide. html-validate and axe clean.
- Screenshots: `/workspace/portfolio-shots/v3/azure-diagram/`.

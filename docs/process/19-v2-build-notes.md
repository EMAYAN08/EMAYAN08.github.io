# v2 Round 1 — Developer

Complete rewrite of `index.html`, `style.css`, `main.js`. The brutalist v1 is gone.

- **Reference**: real screenshots of bryllim.com arrived in `/workspace/portfolio-ref/` (desktop light, dark, narrow full page, project deck). Plan updated to match them: fixed 240px left sidebar, centred 650px column, pixel-font name, halftone portrait, halftone corner dot fields, numbered mono section titles with right-side links, fanned project deck, line-separated rows, soft-shadow cert cards, outlined mono chips, halftone-dot GitHub heatmap.
- **Fonts** (self-hosted, OFL): Geist (sans, body), Geist Mono (labels, nav, dates), Geist Pixel (logo, name). 69 KB total. Licence in `assets/fonts/OFL-Geist.txt`.
- **Portrait**: GitHub avatar → background removed (rembg u2net_human_seg, locally) → rendered as a dot halftone in Python, separate light (ink dots) and dark (light dots) versions, bottom fades into the page. ~4 KB each as WebP.
- **Palette**: light #fff / #0a0a0a / #fafafa / #f5f5f5 / #e9e9e9 / #525252 / #737373 / #a3a3a3; dark #0c0c0f / #f4f4f5 / #18181b / #1e1e22 / #2a2a30 / #8a8a92 / #a0a0a8.
- **Theme**: system / light / dark segmented control in the sidebar, persisted; switching uses a View Transition circular wipe from the click point (falls back to a 0.5 s colour fade).
- **Sections**: hero → affiliations row (Gov. of Nova Scotia, Wipro · TD Bank, Dalhousie) → 3 resume stats → 01 about … 07 github. Experience rows expand to show resume bullets (`<details>`, plus "expand all").
- **Projects**: fanned deck of 3 (TechVisor, TrackHit centre with an App Store badge, ClusterScan); fans out on hover; a focused card comes to the front. Under 640px the deck becomes a plain stack. Other 4 projects as rows.
- **Motion**: fade + 10px rise on scroll entry only; nothing under reduced motion.
- **Mobile**: sticky blurred top bar with a menu button; sidebar becomes a drawer.

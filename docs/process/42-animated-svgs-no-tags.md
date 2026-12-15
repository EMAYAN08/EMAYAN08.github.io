# 42 — Repo SVGs as is, cards without tags

- **Product Availability Tracker:** the page now shows the repo's `architecture/architecture.svg` byte for byte (sha256 d1cb1dfb…), self-hosted at `assets/img/diagrams/product-availability-tracker.svg`.
  - It is embedded as an `<img>`. The file is self-contained, with a CSS `@keyframes` animation, no scripts and no external resources, so the animation plays inside `<img>`.
- **Static Website on Azure:** the still WebP was replaced the same way, with the repo's `images/az-static-web-animated.svg` byte for byte (sha256 fd9b7f82…).
  - That file uses draw.io `light-dark()` colours. `color-scheme: light` on the img keeps it on its light palette in dark mode, on the neutral white backing. The SVG itself is unchanged.
- **Proof the animation runs:** two screenshots 700 ms apart differ in Chrome, in light mode, dark mode and with reduced motion: 1,626 changed pixels on PAT and 2,276 on Static Website.
- **Cards:** the tag pills are removed. Cards now show the mark, title, description, stack line and arrow, with slightly more top padding to keep the balance.
- The swipe box on mobile, the alt text and the "From the repo" caption with its link are kept.

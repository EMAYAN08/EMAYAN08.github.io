# 44 — Colour and flowing arrows on the drawn diagrams

- **Scope:** only the four diagrams drawn from code (TechVisor, TrackHit, FinTrack, MyCampus). The repo diagrams (PAT, Static Website on Azure and the WebP ones) are untouched.
- **Style, modelled on the repo's own SVGs:** each tier gets one hue (blue, green, purple), with a solid border in that hue and a pale tint of the same hue as the fill.
  - Nodes take their tier's hue automatically, based on which group contains them; a node outside every group (TechVisor's GitHub Pages) is neutral slate.
  - Text is dark slate. Tier labels use the deeper shade of the hue.
  - There is no legend, because the repo SVGs have none.
- **Arrows:** dashed (6/4) and flowing through a `stroke-dashoffset` keyframe (`dg-flow`, 0.8 s, linear, infinite). This is the same technique as draw.io's `ge-flow-animation` in the repo files.
- **Reduced motion:** `prefers-reduced-motion: reduce` stops the motion, through the site-wide rule and a diagram-specific one.
- **Dark mode:** a dark variant with lighter borders, dim tints and light text.
- The diagrams stay inline SVG, so their title and desc stay accessible. The styles therefore live in `assets/project.css`, not inside a separate file. The labels and components are unchanged.
- **Checks:** html-validate passes. axe and overflow are clean at 390 and 1440 in light and dark on all four pages. The screenshot diff shows motion, and with reduced motion there are 0 running animations. All 63 links return 200.

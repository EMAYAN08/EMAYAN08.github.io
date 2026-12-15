# Round 1 — Critic

Reviewed `r1/desktop-light-full.png`, `r1/mobile-*-fold.png` against "monochrome brutalist" and the bryllim.com structure.

Verdict: competent, clean… and that's the problem. It reads as "minimal template with thick borders", not brutalist. Too polite.

## Ranked by impact
1. **HIGH — Hero wastes half the screen.** At 1440 the name sits in the left 40% and the right is blank. Brutalism should slam the grid edge to edge. Make the name fill the full width, and put a raw information block (status / now / location / stack) in a hard-ruled grid beside or under it.
2. **HIGH — Mobile has no navigation.** Six sections and no way to jump. Add a menu (a full-screen black overlay with huge links fits the style).
3. **HIGH — Stats strip is weak.** "Public repos 26" and "App on the App Store 1" undersell. Lead with what matters for a DevOps hire: years in cloud/DevOps, certs, onboarding −50%, release effort −70%. Those numbers are on the resume — use them.
4. **HIGH — Projects grid ends with an orphan card** (PizzaMan alone in a 2-col row) and all non-featured cards look identical. Use a 12-col grid: 2 featured cards ×6, then 3×4 and 2×6, so it tiles cleanly.
5. **MED — Section headers are timid.** The "01" is a tiny label. bryllim's "01 — projects" works because the index is part of the heading. Put the number in a solid black block glued to the title.
6. **MED — GitHub heatmap is a postage stamp** in a big empty box. Scale cells to the container width.
7. **MED — DalTRAC row is empty**, looks unfinished.
8. **LOW — No sense of place in the nav** (no current-section indicator). Add scroll-spy.
9. **LOW — Needs one raw, mechanical flourish**: a ticker band of the stack under the hero (static under reduced motion).

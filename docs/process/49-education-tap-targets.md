# 49 — Education link tap targets on mobile

- **Regression:** the mobile alignment in f19b8d8 set `.xrow__r a { padding: 0 }` at ≤640px, which shrank the two Education title links to 18px tall.
- **Fix:** an invisible `::after` hit area, 2.75rem (44px) tall and centred on each link, spanning its width. The link's box and the layout are unchanged.
- Measured with `elementFromPoint` at 360 and 390 in light and dark: the tappable height is 44px for both links. The hit areas stay inside their rows and don't overlap each other.
- The Experience rows are `<summary>` elements, 72px tall on mobile, so they were never affected.
- The bounding-box check in test2 still lists the links as 18px, because it measures the element box, not pseudo-element hit areas.

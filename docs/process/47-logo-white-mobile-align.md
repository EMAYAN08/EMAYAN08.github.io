# 47 — White logo backing and mobile row alignment

- **Logo backing:** `.xrow__logo` now forces a solid `#fff` at every width and in every theme, including hover: `background-color: #fff !important`, no background image, full opacity, no filter and normal blend mode. The thin border is now always `#d4d4d4`, which reads in both themes. The old dark-mode border rule was removed.
  - Measured computed backgrounds at 360, 390, 820 and 1440 in light and dark, and on hover: all `rgb(255, 255, 255)`.
- **Mobile (≤640px):**
  - The row is now a logo column plus one text column. The title is on the first line; the organisation sits under it with the year on the right of that line.
  - Every title starts at the same x, and titles wrap with a line-height of 1.35.
  - The logo is vertically centred against the text block, in a 3rem box with 0.1875rem padding so the wordmarks read better.
  - The expanded bullet list starts at the title's x.
  - Desktop and tablet (≥641px) are unchanged.
- **Checks:** html-validate passes. axe is clean and there's no overlap or sideways overflow at 360, 390, 820 and 1440 in light and dark.

# 54. Light-mode contrast

Request: "Also in light mode, add some more contrast to the site!"

Only the light palette (`:root`) changed. The dark palette (`[data-theme="dark"]`) is untouched.

| Token | Before | After | Contrast on white, before -> after | Used for |
|---|---|---|---|---|
| `--muted` | #525252 | #3d3d3d | 7.81 -> 10.86 | body copy, card descriptions, bullets |
| `--soft` | #6b6b6b | #4a4a4a | 5.33 -> 8.86 | organisation lines, EXPAND ALL / ALL REPOS, card stack lines, labels, sidebar, captions, project links |
| `--faint` | #737373 | #525252 | 4.74 -> 7.81 | section headings, years, footer |
| `--deco` | #a3a3a3 | #6e6e6e | 2.52 -> 5.10 | small arrows (↗) |
| `--line` | #e9e9e9 | #d4d4d4 | | hairlines on cards, chips, rows, pager, dividers |
| `--s2` | #f5f5f5 | #f3f3f3 | | hover backgrounds |
| `--dot` | #d4d4d4 | #bdbdbd | | decorative dots |
| logo box border | #d4d4d4 | #bdbdbd (light only) | | `:root:not([data-theme="dark"]) .xrow__logo` |

The page and card backgrounds both stay #ffffff. Cards, chips and rows are separated by the darker hairlines and the existing card shadow.

The GitHub chart keeps GitHub's own label colour (#59636e, 6.11:1) so it still matches GitHub.

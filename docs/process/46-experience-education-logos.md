# 46 — Logos for Experience and Education

Each entry gets a fixed square logo box at the left: 3rem on desktop and tablet, 2.5rem at ≤640px. The box has a white backing, a 1px neutral border and `object-fit: contain`, so every logo reads the same in light and dark mode. The years, titles and organisations sit beside it.
- At ≤640px the box spans both text lines, and the organisation moves to column 3.
- The expanded bullet lists are indented to line up with the titles.

Logos, all self-hosted in `assets/img/logos/` and used unchanged:
- **Province of Nova Scotia** (`nova-scotia.svg`): the official site header logo, https://novascotia.ca/clf/ignition/img/nsvip-en.svg
- **Wipro** (`wipro.svg`): Wikimedia Commons, "Wipro Primary Logo Color RGB.svg"
- **DalTRAC** (`daltrac.png`, 275×88): the DalTRAC site on dal.ca
- **Dalhousie University** (`dalhousie.svg`): the dal.ca header logo, with crest and wordmark
- **Jeppiaar Engineering College** (`jeppiaar.png`, 427×120): the college site header logo

No TD logo was added, since a second logo doesn't fit neatly in the square box. No monogram fallbacks were needed.
Each `<img>` has alt text with the organisation's name, width and height, and `loading="lazy"`.

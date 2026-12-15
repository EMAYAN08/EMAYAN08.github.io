# Round 3 — Planner

| Critic r2 | Plan |
|---|---|
| 1 name width | Size from the container: desktop `(100vw − 2·pad) / k` where k = measured width/font-size ratio of "EMAYAN VADIVEL" in Archivo 72%; mobile uses the ratio of "VADIVEL". Cap at the 1280px container. Tester to assert the name's right edge is within 2% of the container edge at 1440, 1024 and 390. |
| 2 skills | Chips .8125rem with more padding; group labels in an ink bar. |
| 3 kicker | "// portfolio · cloud, platforms & the odd iOS app". |
| 4 certs | Big code as title, hard shadow, "Verified credential" line; issuer + date in mono. |
| 5 education | Link the two programs (URLs from the resume). |
| 6 mobile header | "Invert" text visually hidden under 640px (still the accessible name, no aria-label). |
| 7 tests | Add menu test: open → overlay visible and first link focused → Esc → closed and focus back on button; link click closes and scrolls. Add name-fit assertion. |

# Round 2 — Planner

Responding to Critic r1 (items 1–9) and Tester r1 (failures 1–6).

| Item | Decision |
|---|---|
| C1 hero | Name on a single line at ≥ 900px, sized to the container (≈ 10.4vw, capped). Below it a 12-col split: lede + buttons (7 cols), a ruled "status" table (5 cols): Now / Based (live Halifax clock) / Stack / Shipping. |
| C2 + T4 mobile nav | "Menu" button under 900px opens a full-screen inverted overlay with huge links. `aria-expanded`, Esc closes, focus moves into the menu and back. |
| C3 stats | 2+ yrs cloud & DevOps · −50% onboarding · −70% release effort · 3 cloud certs. Contribution count moves to section 07. |
| C4 projects | 12-col grid. Featured span 6, then 4/4/4, then 6/6. Single column on mobile. |
| C5 headers | Number becomes a solid ink block glued to the title. |
| C6 heatmap | Columns = weeks, `1fr` cells with `aspect-ratio:1`; fills the box at every width. Legend (less → more). |
| C7 DalTRAC | One factual line. |
| C8 scroll-spy | IntersectionObserver sets `aria-current="true"` + underline bar on the active link. |
| C9 ticker | Stack ticker band between hero and About; paused/static under reduced motion; `aria-hidden` (stack is listed in Skills anyway). |
| T1 | Uppercase DOCTYPE, drop redundant roles. |
| T2 | Brand link: no aria-label, visible "EV_" + sr-only full name. Theme button shows its label text. |
| T3 | Nav links and inline links get ≥ 44px hit areas via padding. |

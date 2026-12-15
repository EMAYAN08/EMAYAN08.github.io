# v2 Round 2 — Planner

| Source | Item | Plan |
|---|---|---|
| Critic 1 | Harsh portrait | Re-render: soft alpha feather (blur 7), lower contrast (.8) + brightness 1.12, tone curve v^1.3 (light) / v^1.35 (dark), render dots at 4× and downsample so dot sizes vary smoothly (the old 1× render posterised into 3 tones). |
| Critic 2 + Tester 1 | Contrast | Text greys only from #525252 / #6b6b6b / #737373 (≥ 4.5:1). #a3a3a3 kept as `--deco` for arrows and dots only. Hierarchy kept by size and weight. |
| Tester 2 | html-validate | Theme switch becomes a `<fieldset>` of native radio inputs (arrow keys for free); 404 styles moved to CSS. |
| Tester 3 | Targets | Logo and program links get vertical padding (≥ 24px). |
| Critic 3 + Tester 5 | Drawer | Drawer starts below the 56px bar; drawer logo hidden on mobile; focus goes to the first section link. |
| Critic 4 | Affiliation wrap | "Nova Scotia Gov." label. |
| Critic 5 | Mobile hero | Portrait centred at 240px. |
| Critic 6 | Deck depth | Side cards on a #fafafa surface; turn white on hover or focus. (Dimming the text instead failed contrast, so it was reverted.) |

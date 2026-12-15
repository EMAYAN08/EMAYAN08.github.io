# v2 Round 1 — Planner

## Brief change
Owner feedback: "I don't like the style… should be similar to bryllim.com, subtle and elite." The brutalist v1 is dropped completely: no slab name, thick rules, hard shadows, ticker or loud stats.

## Reference
bryllim.com: calm, compact single column; small profile header (avatar, name, verified badge, location, role line, pill links); numbered sections ("01 — …"); terse experience list; stack chips; certification cards with Verify; GitHub contributions; quiet footer. Reference screenshots were requested into `/workspace/portfolio-ref/`; the design is tuned against them when present.

## IA (same content, new order — profile first, proof second)
| # | Section | Notes |
|---|---|---|
| — | Profile header | Self-hosted GitHub avatar 96px, name + verified badge, Halifax pin, role line, pill links (GitHub, LinkedIn, LeetCode), theme toggle |
| — | Intro | 2 short sentences + small inline facts (2+ yrs · 3 certs · contributions) in muted text, not big stats |
| 01 | About | 2–3 short paragraphs |
| 02 | Projects | Bento grid of bordered cards, 2 columns, featured TechVisor / TrackHit |
| 03 | Experience | Timeline rows: year · role · org, bullets collapsed under each |
| 04 | Education | Two compact rows |
| 05 | Certifications | 3 small cards with Verify ↗ |
| 06 | Skills | Grouped chips |
| 07 | GitHub | Subtle heatmap in soft greys |
| — | Footer | One muted line |

## Design system
- Container 720px (mobile padding 20px). Body 15px/1.6 Inter (self-hosted variable). Headings 14–16px semibold; name 24px/600.
- Palette light: bg #fff, text #0a0a0a, muted #6b7280, subtle #9ca3af, border #e5e7eb, surface #fafafa. Dark: bg #0a0a0a, text #ededed, muted #a1a1aa, border #27272a, surface #111.
- 1px borders, radius 12px cards / 999px pills, no shadows (hover: border darkens, bg shifts to surface).
- Motion: 150ms colour transitions only; nothing moves. Reduced motion = no transitions.

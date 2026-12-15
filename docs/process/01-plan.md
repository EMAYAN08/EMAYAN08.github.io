# Round 1 — Planner

## Inputs
- GitHub profile EMAYAN08 (bio, profile README, 26 public repos, contribution calendar).
- Resume: `EmayanVadivel_Resume.pdf` (Platform Engineer application, Jan 2026) found in the owner's Gmail. Used for Experience, Education, Certifications, Skills. Retail-tailored resumes were found too and deliberately **not** used.
- Style reference: bryllim.com (read as text; the live page sits behind a browser check, so no screenshots). Observed structure: compact intro with name + one-liner + link row, a stats strip, numbered sections ("01 — blog", "02 — projects" …), a terse experience list (year · role · org), a stack row of chips, certification cards with a "Verify" link, a GitHub contributions block and a copy-email affordance.

## Goal
A one-page portfolio for a Cloud & DevOps engineer that reads in 30 seconds and survives a deep scroll. Monochrome + brutalist: raw grid, 3px rules, hard offset shadows, huge condensed type, monospace labels.

## Information architecture (single page, anchor nav)
| # | Section | Content source |
|---|---|---|
| 00 | Hero | Name, role line, location (Halifax, NS), link row (GitHub / LinkedIn / LeetCode), stats strip |
| 01 | About | GitHub bio + resume summary rewritten in first person |
| 02 | Projects | 7 repos: TechVisor, TrackHit, ClusterScan Operator, Product Availability Tracker, Azure 3-Tier (Terraform), Trivia Titans, PizzaMan |
| 03 | Experience | Gov. of Nova Scotia, Wipro (TD Bank client), DalTRAC co-op |
| 04 | Education | Dalhousie MACS, Jeppiaar BE CSE |
| 05 | Certifications | AWS SAA, AZ-104, AZ-900 with verify links |
| 06 | Skills | Grouped chips |
| 07 | GitHub | Contribution heatmap (monochrome), built from the GraphQL calendar at build time |
| — | Contact / footer | Links, back-to-top |

Excluded on purpose: phone, salary, age, banking, GPA (two resumes disagree), retail jobs.

## Design system
- **Colour**: #000, #fff, greys #111 / #555 / #8a8a8a / #d9d9d9 / #f2f2f2. Dark/inverted mode swaps ink and paper.
- **Type**: Archivo variable (width 62–125, weight 100–900) for display; JetBrains Mono for labels, meta, code. Self-hosted woff2, `font-display: swap`.
- **Scale** (fluid clamp): display 3.5→11rem, h2 2.25→5rem, h3 1.25→1.75rem, body 1.0625rem, mono label .8125rem uppercase +.08em tracking.
- **Grid**: max 1280px, 12 columns, 0 gap — cells are separated by 3px black rules (`border` collapse via negative margins).
- **Components**: `.btn` (border 3px, hard shadow 6px 6px 0, press = translate + shadow 0), `.card` (project), `.tag` (mono chip), `.sec-head` (index number + title + rule), `.row` (experience timeline row), heatmap.
- **Motion**: hover shifts only; no motion at all under `prefers-reduced-motion`.
- **A11y**: skip link, landmark roles, visible 3px focus outline offset, contrast ≥ 7:1 for body text.

## Hand-off to Developer
Static HTML/CSS/JS, no framework. `scripts/build-contrib.mjs` regenerates `assets/contrib.json` with gh. Deploy via GitHub Pages from `main`.

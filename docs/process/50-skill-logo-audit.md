# 50. Skill logo audit

Follow-up to the AWS/Azure logo change: "Check other logos as well and do the same!"

## Audit
Every chip on the home Skills section and on the 11 project pages was checked, plus the other logos and icons on the site.

- **DynamoDB**: four-dot placeholder (`si--none si--dynamodb`) on the home page, BStore, PizzaMan and Trivia Titans. Replaced with the official AWS DynamoDB service icon from devicon.
- **Azure Cosmos DB, Entra ID, Azure DevOps, Google Maps, OpenAI**: neutral four-dot glyph (`si--plain`). Replaced with official logos.
- **Room, Retrofit, AsyncStorage, WidgetKit**: no official brand logo exists, so they keep the neutral glyph.
- **AWS and Azure**: checked. They show the current official marks (light and dark variants for AWS).
- **The 39 Simple Icons icons**: byte-identical to the latest release (simple-icons 16.41.0), so they are current. They render in brand colour in both themes.
- **Experience and Education logos, certification badges**: official and correct, unchanged.
- **Project card monograms (TV, TH, ...)**: the site's own design, not third-party logos.
- **Sidebar, affiliation and theme icons**: the site's own line icons, unchanged.

## Sources (all self-hosted in `assets/img/skills/`, see `assets/icons/CREDITS.md`)
| Logo | Source |
|---|---|
| DynamoDB | devicon `icons/dynamodb/dynamodb-original.svg` (MIT) |
| Cosmos DB | Microsoft Azure Public Service Icons V24, `10121-icon-service-Azure-Cosmos-DB.svg` |
| Azure DevOps | Microsoft Azure Public Service Icons V24, `10261-icon-service-Azure-DevOps.svg` |
| Entra ID | Wikimedia Commons, "Microsoft Entra ID color icon.svg" |
| Google Maps | Wikimedia Commons, "Google Maps icon (2020).svg" |
| OpenAI | Wikimedia Commons, "OpenAI logo 2025 (symbol).svg" (the black symbol; inverted to white in dark mode) |

## Implementation
- Home page: DynamoDB chip is now `<img class="si si--img si--dynamodb">`.
- `scripts/build-projects.mjs`: the chip generator now emits image logos for aws, az, dynamodb, cosmosdb, entra, azuredevops, googlemaps and openai, with `../../` paths on project pages. `scripts/projects.mjs` maps the five stack entries to those keys.
- CSS: same 0.875rem height as the other icons. Google Maps pin is narrower (0.625rem wide). `[data-theme="dark"] .si--openai { filter: invert(1); }`.

## Checks
html-validate passes. Axe is clean with no overflow at 390 and 1440 in light and dark on the home page and the project pages. Linkinator: 77/77 return 200. All chip images load.

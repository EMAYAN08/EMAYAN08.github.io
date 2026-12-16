# 48 — Official AWS and Azure logos in Skills

- **Before:** AWS and Azure used the neutral 2×2 dot placeholder (`.si--none`), because Simple Icons doesn't ship those brands.
- **AWS:** the official "aws" wordmark with the orange smile, from Wikimedia Commons "Amazon Web Services Logo.svg" (Apache-2.0), saved as `assets/img/skills/aws.svg`.
  - Its letters are dark navy (#252F3E), so dark mode swaps in the all-orange version of the same logo from devicon (`amazonwebservices-plain`, MIT), saved as `assets/img/skills/aws-orange.svg`.
  - Both are in the HTML and toggled with `[data-theme="dark"]`, so the site's theme switch works (a `<picture>` with media queries wouldn't follow it).
- **Azure:** the official gradient "A" from Wikimedia Commons "Microsoft Azure.svg" (public domain), saved as `assets/img/skills/azure.svg`. It reads well in both themes.
- **Sizing:** images at the same 0.875rem height as the other icons; AWS is 1.3125rem wide to keep its aspect ratio. The chip hover behaviour is unchanged.
- **Alt text:** `alt=""`, because the visible chip text already names the skill, like the `aria-hidden` icons on the other chips.
- DynamoDB still uses the dot placeholder; it wasn't part of this request.

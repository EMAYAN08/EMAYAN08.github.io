# 58. Diagram lightbox on project pages

Request: on all project pages, clicking/tapping a diagram opens it in a floating fullscreen lightbox with a blurred,
dimmed backdrop.

## Implementation
- `assets/main.js`: builds one `<dialog class="lb">` on demand and opens it with `showModal()` (native focus trap).
  The diagram (`<svg class="dg">` inline, or `<img>` for WebP/SVG files) is cloned into the dialog, so CSS animations
  keep playing. Inline SVG ids get a `-lb` suffix and references (`aria-labelledby`, `url(#...)`) are rewritten, so no
  duplicate ids. `<img>` clones use `sizes="100vw"` to pick the large srcset candidate.
- Opens on click/tap, Enter (keydown) or Space (keyup, like a button). Space opens on keyup so the keyup cannot land on
  the close button and immediately close the dialog again.
- Closes with the close button, Esc (dialog `cancel`) or a click on the backdrop (dialog or stage outside the frame).
  Focus returns to the diagram box. `html.lb-open` locks body scroll.
- Open/close: 200 ms opacity fade on the dialog and `::backdrop`; disabled with `prefers-reduced-motion`.
  Bug fixed during testing: the close routine left its `transitionend` listener attached when the 200 ms fallback timer
  won, and that stale listener treated the next open fade as the end of a close and shut the dialog again about 250 ms
  after reopening. The listener is now removed when closing finishes and only reacts to the dialog's own opacity transition.
- The contribution chart block used `return` when `#ghc-grid` is missing, which exits the shared IIFE; on project pages
  that stopped everything after it. The chart block is now wrapped in `if (document.getElementById('ghc-grid'))`.
- `assets/project.css`: `cursor: zoom-in` on the diagram, a "Click to expand" / "Tap to expand" hint (JS only) under the
  swipe hint, blurred backdrop (`backdrop-filter: blur(14px)`, light or dark dim), round close button, monochrome styling
  in both themes. Desktop scales the diagram to fit with padding (inline SVGs scale up). On screens up to 760 px the
  diagram is shown 60rem wide in a scrollable stage (`touch-action: pan-x pan-y pinch-zoom`) so it stays readable and can
  be panned; browser pinch-zoom still works.

## Checks
- Enter, Space, click/tap open; Esc, backdrop and close button close; focus returns to the diagram; no duplicate ids;
  animation frames differ inside the lightbox (inline SVG and animated SVG images).
- axe 0 on home and all 11 project pages at 1440 and 390, closed and with the lightbox open. html-validate clean.
- Screenshots: `/workspace/portfolio-shots/v3/lightbox/`.

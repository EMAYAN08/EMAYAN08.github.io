// Post-processing for the repo draw.io diagrams that use CSS light-dark(A, B).
// In these files the light-scheme value A is mostly black/white and the dark-scheme value B holds the colours
// (blue borders, coloured arrows, tinted fills) that GitHub shows when the viewer is in dark mode.
// For each diagram, the original is kept byte for byte in assets/img/diagrams/src/, and the site file is regenerated
// with every rendered light-dark(A, B) replaced by B and "color-scheme: light dark" removed, so the <img> shows the
// coloured version in every browser colour scheme and both site themes. Animations and embedded images are kept.
// Called by scripts/build-projects.mjs, so re-copying an original never undoes the fix.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { processSvg } from './svg-light-dark.mjs';

const diagrams = [
  // Static-Web-App-Azure images/az-static-web-animated.svg
  // Static Website on Azure now uses a redesigned diagram (assets/img/diagrams/static-website-azure.svg,
  // committed directly), so it is no longer regenerated from src/static-website-azure.original.svg.
  // Product Availability Tracker now uses a redesigned diagram (assets/img/diagrams/product-availability-tracker.svg,
  // committed directly), so it is no longer regenerated from src/product-availability-tracker.original.svg.
];

// draw.io stores its editor source in a content="..." attribute on the root <svg>; that is not rendered,
// so light-dark() left there does not matter. Count only what the browser draws.
function renderedLightDark(svg) {
  const m = svg.match(/<svg\b[^>]*>/);
  const body = m ? svg.replace(m[0], m[0].replace(/\scontent="[^"]*"/, '')) : svg;
  return (body.match(/light-dark\(/g) || []).length;
}

for (const d of diagrams) {
  const src = new URL('../assets/img/diagrams/src/' + d.src, import.meta.url);
  const dst = new URL('../assets/img/diagrams/' + d.dst, import.meta.url);
  if (!existsSync(src)) throw new Error('missing ' + src.pathname);
  const out = processSvg(readFileSync(src, 'utf8'), 'dark');
  if (renderedLightDark(out)) throw new Error('light-dark( still present in rendered markup of ' + d.dst);
  const prev = existsSync(dst) ? readFileSync(dst, 'utf8') : null;
  if (prev !== out) { writeFileSync(dst, out); console.log(d.dst + ' regenerated (dark-scheme colours)'); }
}

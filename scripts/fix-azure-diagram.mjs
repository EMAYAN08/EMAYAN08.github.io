// Post-processing for the Static Website on Azure diagram.
// Source of truth: assets/img/diagrams/src/static-website-azure.original.svg (the repo's images/az-static-web-animated.svg, byte for byte).
// Writes assets/img/diagrams/static-website-azure.svg with every light-dark(A, B) replaced by B (the dark-scheme value,
// which is where the coloured borders and arrows are) and "color-scheme: light dark" removed, so the <img> shows the
// coloured version in every browser colour scheme and both site themes. Animations and embedded images are kept.
// Called by scripts/build-projects.mjs, so re-copying the original never undoes the fix.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { processSvg } from './svg-light-dark.mjs';

const src = new URL('../assets/img/diagrams/src/static-website-azure.original.svg', import.meta.url);
const dst = new URL('../assets/img/diagrams/static-website-azure.svg', import.meta.url);
if (!existsSync(src)) throw new Error('missing ' + src.pathname);
const out = processSvg(readFileSync(src, 'utf8'), 'dark');
if (/light-dark\(/.test(out)) throw new Error('light-dark( still present');
const prev = existsSync(dst) ? readFileSync(dst, 'utf8') : null;
if (prev !== out) { writeFileSync(dst, out); console.log('static-website-azure.svg regenerated (dark-scheme colours)'); }

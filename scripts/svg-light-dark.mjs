// Makes a fixed-colour-scheme copy of a draw.io SVG that uses CSS light-dark().
// Usage: node scripts/svg-light-dark.mjs <in.svg> <out.svg> [--pick=light|dark]
// Replaces every light-dark(A, B) with A (--pick=light, default) or B (--pick=dark), using a
// parenthesis/quote-aware scan so nested rgb(...), var(--x, #fff) etc. are handled, and removes
// "color-scheme: light dark" from style attributes and <style> blocks. Embedded
// data:image/svg+xml images are decoded, processed the same way and re-encoded.
import { readFileSync, writeFileSync } from 'node:fs';

export function splitTop(s) {
  const parts = []; let depth = 0, q = null, cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === q && s[i - 1] !== '\\') q = null; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (c === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += c;
  }
  parts.push(cur);
  return parts;
}

// returns index of the ')' matching the '(' at open
function matchParen(s, open) {
  let depth = 0, q = null;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === q && s[i - 1] !== '\\') q = null; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === '(') depth++;
    else if (c === ')') { depth--; if (depth === 0) return i; }
  }
  throw new Error('unbalanced parentheses');
}

export function resolveLightDark(css, pick = 'light') {
  let out = '', i = 0, count = 0;
  while (i < css.length) {
    const j = css.indexOf('light-dark(', i);
    if (j < 0) { out += css.slice(i); break; }
    // must be a function token, not part of an identifier
    if (j > 0 && /[\w-]/.test(css[j - 1])) { out += css.slice(i, j + 11); i = j + 11; continue; }
    out += css.slice(i, j);
    const open = j + 'light-dark'.length;
    const close = matchParen(css, open);
    const args = splitTop(css.slice(open + 1, close));
    if (args.length !== 2) throw new Error('light-dark with ' + args.length + ' args');
    const chosen = (pick === 'dark' ? args[1] : args[0]).trim();
    out += resolveLightDark(chosen, pick); // nested light-dark inside the chosen branch
    count++;
    i = close + 1;
  }
  return out;
}

export function stripColorScheme(css) {
  return css.replace(/(^|[;\s"'])color-scheme\s*:\s*[^;}"']*;?\s*/g, '$1');
}

function processCssText(t, pick) { return stripColorScheme(resolveLightDark(t, pick)); }

export function processSvg(svg, pick = 'light') {
  // embedded SVG images
  svg = svg.replace(/(data:image\/svg\+xml)(;base64|;charset=[^,]*)?,([^"']*)/g, (m, pre, enc, data) => {
    const isB64 = enc === ';base64';
    let inner = isB64 ? Buffer.from(data, 'base64').toString('utf8') : decodeURIComponent(data);
    if (!/light-dark\(|color-scheme/.test(inner)) return m;
    inner = processSvg(inner, pick);
    return pre + (enc || '') + ',' + (isB64 ? Buffer.from(inner, 'utf8').toString('base64') : encodeURIComponent(inner).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/'));
  });
  // style attributes (double or single quoted)
  svg = svg.replace(/\sstyle\s*=\s*"([^"]*)"/g, (m, v) => ' style="' + processCssText(v, pick) + '"');
  svg = svg.replace(/\sstyle\s*=\s*'([^']*)'/g, (m, v) => " style='" + processCssText(v, pick) + "'");
  // <style> blocks
  svg = svg.replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, body, b) => a + processCssText(body, pick) + b);
  // presentation attributes can't hold light-dark in valid SVG, but handle them just in case
  svg = svg.replace(/(\s(?:fill|stroke|stop-color|color|flood-color|lighting-color)\s*=\s*")([^"]*light-dark\([^"]*)"/g, (m, a, v) => a + resolveLightDark(v, pick) + '"');
  return svg;
}

if (process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href) {
  const [inp, outp] = process.argv.slice(2).filter(a => !a.startsWith('--'));
  const pick = (process.argv.find(a => a.startsWith('--pick=')) || '--pick=light').slice(7);
  const src = readFileSync(inp, 'utf8');
  const res = processSvg(src, pick);
  writeFileSync(outp, res);
  console.log(outp, 'pick=' + pick, 'light-dark( left:', (res.match(/light-dark\(/g) || []).length, 'color-scheme left:', (res.match(/color-scheme/g) || []).length, 'bytes', Buffer.byteLength(res));
}

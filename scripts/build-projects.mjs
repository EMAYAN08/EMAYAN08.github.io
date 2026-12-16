// Builds the project cards in index.html and one page per project in projects/<slug>/.
// Usage: node scripts/build-projects.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, diagrams, filterTags } from './projects.mjs';
import './fix-azure-diagram.mjs'; // regenerate the draw.io repo diagrams with their coloured dark-scheme values

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (s) => esc(s).replace(/&lt;(\/?)code&gt;/g, '<$1code>'); // allow <code> only
const strip = (s) => String(s).replace(/<[^>]+>/g, '');
const sizes = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'diagram-sizes.json'), 'utf8'));
const ext = '<span class="ar" aria-hidden="true">↗</span>';
const newTab = (what) => '<span class="sr-only"> ' + esc(what) + ' (opens in new tab)</span>';

function chipIcon(k) {
  if (!k) return '<span class="si si--plain" aria-hidden="true"></span>';
  // official brand logos stored as images (Simple Icons does not carry AWS, Azure or DynamoDB)
  if (k === 'aws') return '<img class="si si--img si--aws si--aws-light" src="../../assets/img/skills/aws.svg" alt="" width="304" height="182" loading="lazy" decoding="async">' + '<img class="si si--img si--aws si--aws-dark" src="../../assets/img/skills/aws-orange.svg" alt="" width="128" height="128" loading="lazy" decoding="async">';
  if (k === 'az') return '<img class="si si--img si--azure" src="../../assets/img/skills/azure.svg" alt="" width="96" height="96" loading="lazy" decoding="async">';
  if (k === 'dynamodb') return '<img class="si si--img si--dynamodb" src="../../assets/img/skills/dynamodb.svg" alt="" width="128" height="128" loading="lazy" decoding="async">';
  if (k === 'cosmosdb') return '<img class="si si--img si--cosmosdb" src="../../assets/img/skills/cosmosdb.svg" alt="" width="18" height="18" loading="lazy" decoding="async">';
  if (k === 'entra') return '<img class="si si--img si--entra" src="../../assets/img/skills/entra-id.svg" alt="" width="18" height="18" loading="lazy" decoding="async">';
  if (k === 'azuredevops') return '<img class="si si--img si--azuredevops" src="../../assets/img/skills/azure-devops.svg" alt="" width="18" height="18" loading="lazy" decoding="async">';
  if (k === 'googlemaps') return '<img class="si si--img si--googlemaps" src="../../assets/img/skills/google-maps.svg" alt="" width="92" height="132" loading="lazy" decoding="async">';
  if (k === 'openai') return '<img class="si si--img si--openai" src="../../assets/img/skills/openai.svg" alt="" width="17" height="17" loading="lazy" decoding="async">';
  if (k === 'docker') return '<img class="si si--img si--docker" src="../../assets/img/skills/docker.svg" alt="" width="673" height="531" loading="lazy" decoding="async">';
  // GitHub Pages' Simple Icons mark is a wordmark that shrinks to a dash at chip size: use the GitHub octocat
  if (k === 'githubpages') return '<img class="si si--img si--gh si--gh-light" src="../../assets/img/skills/github.svg" alt="" width="24" height="24" loading="lazy" decoding="async"><img class="si si--img si--gh si--gh-dark" src="../../assets/img/skills/github-white.svg" alt="" width="24" height="24" loading="lazy" decoding="async">';
  return '<span class="si si-' + k + '" aria-hidden="true"></span>';
}

// filter pills: only tags used by at least one project; hidden without JS (every card is visible then)
function filters() {
  const used = filterTags.map(([id, label]) => [id, label, projects.filter(p => (p.tags || []).includes(id)).length]).filter(t => t[2] > 0);
  const pill = (id, label, n, on) => '<li><button type="button" class="fpill" data-filter="' + id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(label) + '<span class="fpill__n" aria-hidden="true">' + n + '</span><span class="sr-only">, ' + n + ' project' + (n === 1 ? '' : 's') + '</span></button></li>';
  return '        <div class="filters">\n          <ul class="filters__list" aria-label="Filter projects by tag">\n            ' +
    [pill('all', 'All', projects.length, true)].concat(used.map(([id, label, n]) => pill(id, label, n, false))).join('\n            ') +
    '\n          </ul>\n        </div>\n';
}

// ---------- home page cards ----------
// Stack icons as overlapping circular badges (avatar-stack style). Home page paths are relative to the site root.
function avatarIcon(k) {
  return chipIcon(k).replace(/src="\.\.\/\.\.\/assets\//g, 'src="assets/').replace(/ loading="lazy"/g, '');
}
const AV_MAX = 5;
function avatars(p) {
  const st = p.stack || [];
  const shown = st.length > AV_MAX + 1 ? st.slice(0, AV_MAX) : st;
  const rest = st.slice(shown.length);
  const items = shown.map(([name, k]) =>
    '<li class="av" tabindex="0" data-tip="' + esc(name) + '"><span class="av__in" aria-hidden="true">' + avatarIcon(k) + '</span><span class="sr-only">' + esc(name) + '</span></li>');
  if (rest.length) items.push('<li class="av av--more" tabindex="0" data-tip="' + esc(rest.map(r => r[0]).join(', ')) + '"><span class="av__in" aria-hidden="true">+' + rest.length + '</span><span class="sr-only">' + esc(rest.length + ' more: ' + rest.map(r => r[0]).join(', ')) + '</span></li>');
  return '<ul class="avs" aria-label="Stack: ' + esc(st.map(r => r[0]).join(', ')) + '">' + items.join('') + '</ul>';
}
function card(p) {
  const tags = (p.tags || []).join(' ');
  return '          <li class="pcard" data-tags="' + esc(tags) + '">\n' +
    '            <div class="pcard__id"><span class="pcard__mark" aria-hidden="true">' + esc(p.mark) + '</span><h3 class="pcard__name"><a class="pcard__link" href="projects/' + p.slug + '/">' + esc(p.name) + '</a></h3></div>\n' +
    '            <p class="pcard__desc">' + esc(p.card) + '</p>\n' +
    '            <div class="pcard__foot">' + avatars(p) + '<span class="pcard__go" aria-hidden="true">→</span></div>\n' +
    '          </li>';
}
const indexPath = path.join(root, 'index.html');
let index = fs.readFileSync(indexPath, 'utf8');
const start = '<!-- projects:start -->', end = '<!-- projects:end -->';
if (!index.includes(start)) throw new Error('missing projects markers in index.html');
const grid = start + '\n' + filters() + '        <ul class="pgrid" id="pgrid" aria-label="Projects">\n' + projects.map(card).join('\n') + '\n        </ul>\n        ' + end;
// unknown tag ids are a build error, so a typo cannot silently drop a project from a filter
for (const p of projects) for (const t of p.tags || []) if (!filterTags.some(([id]) => id === t)) throw new Error(p.slug + ': unknown tag ' + t);
index = index.replace(new RegExp(start + '[\\s\\S]*?' + end), grid);
// no-JS fallback for the years-of-experience stat, using the same expSpan() as assets/main.js
{
  const mainJs = fs.readFileSync(path.join(root, 'assets', 'main.js'), 'utf8');
  const fnSrc = mainJs.slice(mainJs.indexOf('// exp:start'), mainJs.indexOf('// exp:end'));
  const expSpan = new Function(fnSrc + '; return expSpan;')();
  index = index.replace(/(<dd data-exp-start="(\d{4}-\d{2})"[^>]*>)[^<]*(<\/dd>)/g, (_, open, ym, close) => open + expSpan(ym, new Date()).text + close);
}
fs.writeFileSync(indexPath, index);

// ---------- shared shell for project pages ----------
const shellStart = index.indexOf('<header class="bar">');
const shellEnd = index.indexOf('</aside>') + '</aside>'.length;
let chrome = index.slice(shellStart, shellEnd)
  .replace(/href="#top"/g, 'href="../../"')
  .replace(/href="#([a-z-]+)"/g, 'href="../../#$1"')
  .replace('href="../../#projects"', 'href="../../#projects" aria-current="page"');
const foot = index.slice(index.indexOf('<footer class="foot">'), index.indexOf('</footer>') + 9);

// ---------- SVG diagrams ----------
function svgDiagram(id, labelId) {
  const d = diagrams[id];
  const o = [];
  o.push('<svg class="dg" viewBox="0 0 ' + d.w + ' ' + d.h + '" width="' + d.w + '" height="' + d.h + '" role="img" aria-labelledby="' + labelId + '-t ' + labelId + '-d">');
  o.push('<title id="' + labelId + '-t">' + esc(d.title) + '</title><desc id="' + labelId + '-d">' + esc(d.desc) + '</desc>');
  o.push('<defs><marker id="' + labelId + '-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 9 5 0 9z" class="dg-ah"/></marker></defs>');
  // each tier gets its own hue: solid hue border, pale tint fill (see .dg-h* in project.css)
  d.groups.forEach(([x, y, w, h, l], gi) => {
    o.push('<rect class="dg-g dg-h' + gi + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>');
    o.push('<text class="dg-gl dg-h' + gi + '" x="' + (x + 14) + '" y="' + (y - 10) + '">' + esc(l) + '</text>');
  });
  const hueOf = (x, y, w, h) => { const gi = d.groups.findIndex(([gx, gy, gw, gh]) => x >= gx && y >= gy && x + w <= gx + gw && y + h <= gy + gh); return gi < 0 ? 'x' : String(gi); };
  for (const e of d.edges) {
    o.push('<polyline class="dg-e" points="' + e.p.map((q) => q.join(',')).join(' ') + '" marker-end="url(#' + labelId + '-ar)"/>');
  }
  for (const e of d.edges) if (e.l) {
    const w = e.l.length * 6.4 + 10;
    o.push('<rect class="dg-lb" x="' + (e.lx - w / 2) + '" y="' + (e.ly - 9) + '" width="' + w + '" height="14" rx="3"/><text class="dg-el" x="' + e.lx + '" y="' + (e.ly + 2) + '" text-anchor="middle">' + esc(e.l) + '</text>');
  }
  for (const [nid, x, y, w, h, t, subs, external] of d.nodes) {
    o.push('<g class="dg-n dg-h' + hueOf(x, y, w, h) + (external ? ' dg-n--x' : '') + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>');
    const lines = 1 + subs.length, top = y + h / 2 - ((lines - 1) * 15) / 2;
    o.push('<text class="dg-t" x="' + (x + 14) + '" y="' + (top + 4) + '">' + esc(t) + '</text>');
    subs.forEach((s, i) => o.push('<text class="dg-s" x="' + (x + 14) + '" y="' + (top + 4 + 16 * (i + 1)) + '">' + esc(s) + '</text>'));
    o.push('</g>');
  }
  o.push('</svg>');
  return o.join('');
}

// ---------- project page ----------
function linkHtml([kind, href], p) {
  if (kind === 'store') return '<a class="store" href="' + href + '" target="_blank" rel="noopener"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M11.2 8.5c0-1.6 1.3-2.3 1.3-2.4-.7-1-1.8-1.2-2.2-1.2-.9-.1-1.8.6-2.3.6s-1.2-.5-2-.5C4.9 5 3.9 5.6 3.4 6.6c-1.1 1.9-.3 4.6.8 6.1.5.7 1.1 1.6 1.9 1.5.8 0 1-.5 2-.5s1.2.5 2 .5 1.3-.8 1.8-1.5c.6-.8.8-1.6.8-1.7 0 0-1.5-.6-1.5-2.5ZM9.7 3.9c.4-.5.7-1.2.6-1.9-.6 0-1.3.4-1.8.9-.4.4-.7 1.1-.6 1.8.7.1 1.4-.3 1.8-.8Z"/></svg><span><small>Download on the</small>App Store</span>' + newTab('— ' + p.name) + '</a>';
  const label = kind === 'code' ? 'code on GitHub' : 'live site';
  return '<a class="plink" href="' + href + '" target="_blank" rel="noopener">' + label + ext + newTab(p.name + ' ' + label) + '</a>';
}

// d defaults to the project's single diagram; projects with several use p.diagrams (an array), rendered in order.
function figure(p, d = p.diagram, idx = 0) {
  const label = esc(p.name) + ' ' + (d.ariaLabel || 'architecture diagram');
  const prio = ' fetchpriority="high"';
  if (d.kind === 'svg') {
    return '<figure class="diagram">\n' +
      '          <section class="diagram__box" tabindex="0" aria-label="' + esc(p.name) + ' architecture diagram">' + svgDiagram(d.id, 'dg-' + p.slug) + '</section>\n' +
      '          <p class="diagram__hint" aria-hidden="true">Swipe sideways to see the whole diagram.</p>\n' +
      '          <figcaption class="diagram__cap"><span class="diagram__src">Drawn from code</span> ' + text(p.caption.replace(/^Drawn from the code: /, 'Based on ')) + '</figcaption>\n' +
      '        </figure>';
  }
  const blob0 = 'https://github.com/EMAYAN08/' + d.repo + '/blob/' + (d.ref || 'HEAD') + '/' + d.path;
  if (d.svgFile) {
    // the repo's own SVG as an <img> so its CSS animation plays (no scripts or external resources in it).
    // d.svgNote lets a diagram say how the file differs from the repo copy (default: byte-for-byte "shown as is").
    return '<figure class="diagram">\n' +
      '          <section class="diagram__box diagram__box--img diagram__box--svg" tabindex="0" aria-label="' + label + '"><img src="../../assets/img/diagrams/' + d.svgFile + '" width="' + d.w + '" height="' + d.h + '"' + prio + ' alt="' + esc(d.alt) + '"></section>\n' +
      '          <p class="diagram__hint" aria-hidden="true">Swipe sideways to see the whole diagram.</p>\n' +
      '          <figcaption class="diagram__cap">' + (d.capText ? esc(d.capText) : '<span class="diagram__src">From the repo</span> <code>' + esc(d.path) + '</code> in ' + esc(d.repo) + ', ' + (d.svgNote || 'shown as is') + ' (animated).') + ' <a href="' + (d.linkHref || blob0) + '" target="_blank" rel="noopener">' + (d.linkText || 'View the original') + ext + newTab(p.name + ' ' + (d.linkSr || 'original diagram on GitHub')) + '</a></figcaption>\n' +
      '        </figure>';
  }
  const [s1, s2] = sizes[d.file];
  const src1 = '../../assets/img/diagrams/' + d.file + '-1000.webp', src2 = '../../assets/img/diagrams/' + d.file + '-2000.webp';
  const blob = 'https://github.com/EMAYAN08/' + d.repo + '/blob/HEAD/' + d.path;
  return '<figure class="diagram">\n' +
    '          <section class="diagram__box diagram__box--img" tabindex="0" aria-label="' + label + '"><img src="' + src1 + '" srcset="' + src1 + ' ' + s1[1] + 'w, ' + src2 + ' ' + s2[1] + 'w" sizes="(max-width: 760px) 720px, (min-width: 1440px) 57vw, 650px" width="' + s1[1] + '" height="' + s1[2] + '"' + prio + ' alt="' + esc(d.alt) + '"></section>\n' +
    '          <p class="diagram__hint" aria-hidden="true">Swipe sideways to see the whole diagram.</p>\n' +
    '          <figcaption class="diagram__cap"><span class="diagram__src">From the repo</span> <code>' + esc(d.path) + '</code>' + (d.still ? ' (a still frame of the animated diagram)' : '') + ' in ' + esc(d.repo) + '. <a href="' + blob + '" target="_blank" rel="noopener">View the original' + ext + newTab(p.name + ' original diagram on GitHub') + '</a></figcaption>\n' +
    '        </figure>';
}

function page(p, i) {
  const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
  const descr = strip(p.card);
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
'  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
'  <title>' + esc(p.name) + ' — architecture · Emayan Vadivel</title>\n' +
'  <meta name="description" content="' + esc(descr) + '">\n  <meta name="theme-color" content="#ffffff">\n' +
'  <meta property="og:title" content="' + esc(p.name) + ' — Emayan Vadivel">\n  <meta property="og:description" content="' + esc(descr) + '">\n  <meta property="og:type" content="article">\n' +
'  <meta property="og:url" content="https://emayan08.github.io/projects/' + p.slug + '/">\n' +
'  <link rel="canonical" href="https://emayan08.github.io/projects/' + p.slug + '/">\n' +
'  <link rel="icon" href="../../favicon.svg" type="image/svg+xml">\n' +
'  <link rel="preload" href="../../assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>\n' +
'  <link rel="preload" href="../../assets/fonts/geist-pixel.woff2" as="font" type="font/woff2" crossorigin>\n' +
'  <link rel="stylesheet" href="../../assets/style.css">\n  <link rel="stylesheet" href="../../assets/project.css">\n' +
'  <script>try{var m=localStorage.getItem(\'theme\')||\'system\',d=m===\'dark\'||(m===\'system\'&&matchMedia(\'(prefers-color-scheme: dark)\').matches);document.documentElement.dataset.theme=d?\'dark\':\'light\';document.documentElement.dataset.mode=m;}catch(e){}document.documentElement.classList.add(\'js\');<\/script>\n' +
'  <script src="../../assets/main.js" defer><\/script>\n</head>\n<body class="ppage">\n' +
'  <a class="skip" href="#main">Skip to content</a>\n  <div class="halftone halftone--tr" aria-hidden="true"></div>\n  <div class="halftone halftone--bl" aria-hidden="true"></div>\n\n  ' + chrome + '\n\n' +
'  <main id="main" class="main">\n    <div class="col" id="top">\n' +
'      <p class="crumbs"><a href="../../#projects"><span aria-hidden="true">←</span> all projects</a></p>\n' +
'      <header class="phead">\n' +
'        <p class="pcard__tags"><span class="tag tag--solid">' + esc(p.status) + '</span><span class="tag">' + esc(p.tag) + '</span></p>\n' +
'        <div class="pcard__id"><span class="pcard__mark" aria-hidden="true">' + esc(p.mark) + '</span><h1 class="phead__name">' + esc(p.name) + '</h1></div>\n' +
'        <p class="phead__lede">' + esc(p.card) + '</p>\n' +
'      </header>\n\n' +
'      <section class="psec psec--dg" aria-labelledby="dg-h">\n        <div class="sh"><h2 class="sh__t" id="dg-h">Architecture</h2></div>\n        ' + (p.diagrams || [p.diagram]).map((d, i) => figure(p, d, i)).join('\n        ') + '\n      </section>\n\n' +
'      <section class="psec" aria-labelledby="ov-h">\n        <div class="sh"><h2 class="sh__t" id="ov-h">Overview</h2></div>\n        <div class="prose">\n' + p.overview.map((x) => '          <p>' + text(x) + '</p>').join('\n') + '\n        </div>\n' +
'        <ul class="pts">\n' + p.points.map((x) => '          <li>' + text(x) + '</li>').join('\n') + '\n        </ul>\n      </section>\n\n' +
'      <section class="psec" aria-labelledby="st-h">\n        <div class="sh"><h2 class="sh__t" id="st-h">Stack</h2></div>\n        <ul class="chips">\n' + p.stack.map(([l, k]) => '          <li>' + chipIcon(k) + esc(l) + '</li>').join('\n') + '\n        </ul>\n      </section>\n\n' +
'      <section class="psec" aria-labelledby="ln-h">\n        <div class="sh"><h2 class="sh__t" id="ln-h">Links</h2></div>\n        <p class="plinks">' + p.links.map((l) => linkHtml(l, p)).join('') + '</p>\n      </section>\n\n' +
'      <nav class="pnav" aria-label="More projects">\n' +
'        <a class="pnav__a" href="../' + prev.slug + '/"><small>previous</small><span><span aria-hidden="true">← </span>' + esc(prev.name) + '</span></a>\n' +
'        <a class="pnav__a pnav__a--next" href="../' + next.slug + '/"><small>next</small><span>' + esc(next.name) + '<span aria-hidden="true"> →</span></span></a>\n' +
'      </nav>\n' +
'      <p class="crumbs crumbs--end"><a href="../../#projects"><span aria-hidden="true">←</span> back to all projects</a></p>\n\n' +
'      ' + foot + '\n    </div>\n  </main>\n</body>\n</html>\n';
}

fs.rmSync(path.join(root, 'projects'), { recursive: true, force: true });
projects.forEach((p, i) => {
  const dir = path.join(root, 'projects', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(p, i));
});
console.log('built', projects.length, 'project pages');

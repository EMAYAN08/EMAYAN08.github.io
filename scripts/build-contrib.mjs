// Regenerates assets/contrib.json from the GitHub contribution calendar and writes the
// GitHub-style contribution chart into index.html between the contrib markers (no-JS fallback = snapshot).
// Usage: node scripts/build-contrib.mjs   (needs an authenticated gh CLI; --offline reuses assets/contrib.json)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const jsonPath = new URL('../assets/contrib.json', import.meta.url);
const indexPath = new URL('../index.html', import.meta.url);
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

let data;
if (process.argv.includes('--offline')) {
  data = JSON.parse(readFileSync(jsonPath, 'utf8'));
} else {
  const q = '{ user(login:"EMAYAN08"){ contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }';
  const raw = JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', 'query=' + q], { encoding: 'utf8' }));
  const cal = raw.data.user.contributionsCollection.contributionCalendar;
  data = {
    total: cal.totalContributions,
    updated: new Date().toISOString().slice(0, 10),
    weeks: cal.weeks.map(w => w.contributionDays.map(d => [d.date, d.contributionCount, LEVEL[d.contributionLevel] ?? 0])),
  };
  data.days = data.weeks.flat();
  // keep the previous "updated" date when nothing changed, so scheduled runs don't commit just for the date
  try {
    const prev = JSON.parse(readFileSync(jsonPath, 'utf8'));
    if (prev.updated && prev.total === data.total && JSON.stringify(prev.weeks) === JSON.stringify(data.weeks)) data.updated = prev.updated;
  } catch (e) {}
  writeFileSync(jsonPath, JSON.stringify(data));
  console.log('total', data.total, 'weeks', data.weeks.length);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ord = n => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
const label = (date, n) => {
  const [y, m, d] = date.split('-').map(Number);
  return (n === 0 ? 'No contributions' : n === 1 ? '1 contribution' : n + ' contributions') + ' on ' + FULL[m - 1] + ' ' + ord(d) + '.';
};

const weeks = data.weeks;
// month label above the first week column that contains the 1st of a month (GitHub's placement);
// the first column gets its month too unless the next label is within 2 columns
const labels = [];
weeks.forEach((w, i) => {
  const first = w.find(d => d[0].endsWith('-01'));
  if (first) labels.push([i, MONTHS[Number(first[0].split('-')[1]) - 1]]);
});
const m0 = MONTHS[Number(weeks[0][0][0].split('-')[1]) - 1];
if (!labels.length || labels[0][0] >= 3) labels.unshift([0, m0]);
// otherwise the first month is only a couple of columns wide: GitHub leaves it unlabelled

const cols = weeks.length;
const monthsHtml = labels.map(([i, name]) => '<span class="ghc__m ghc__m' + (i + 1) + '">' + name + '</span>').join('');
let first = true;
const daysHtml = weeks.map(w => w.map(([date, n, l]) => {
  const t = first ? ' tabindex="0"' : ' tabindex="-1"'; first = false;
  return '<i role="img" data-l="' + l + '"' + t + ' aria-label="' + label(date, n) + '"></i>';
}).join('')).join('');

const html = '<!-- contrib:start -->\n' +
'        <div class="ghc" id="ghc">\n' +
'          <p class="ghc__sum"><span id="gh-total">' + data.total + '</span> contributions in the last year</p>\n' +
'          <div class="ghc__card">\n' +
'            <div class="ghc__scroll" id="ghc-scroll">\n' +
'              <div class="ghc__cal">\n' +
'                <div class="ghc__months" aria-hidden="true">' + monthsHtml + '</div>\n' +
'                <div class="ghc__wdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>\n' +
'                <div class="ghc__grid" id="ghc-grid" role="group" aria-label="Contribution graph, last 12 months">' + daysHtml + '</div>\n' +
'              </div>\n' +
'            </div>\n' +
'            <div class="ghc__foot">\n' +
'              <a class="ghc__learn" href="https://docs.github.com/articles/why-are-my-contributions-not-showing-up-on-my-profile" target="_blank" rel="noopener">Learn how we count contributions<span class="sr-only"> (opens in new tab)</span></a>\n' +
'              <div class="ghc__legend" aria-hidden="true"><span>Less</span><i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i><span>More</span></div>\n' +
'            </div>\n' +
'          </div>\n' +
'          <div class="ghc__tip" id="ghc-tip" role="tooltip" hidden></div>\n' +
'        </div>\n' +
'        <!-- contrib:end -->';

let idx = readFileSync(indexPath, 'utf8');
if (idx.includes('<!-- contrib:start -->')) {
  idx = idx.replace(/<!-- contrib:start -->[\s\S]*?<!-- contrib:end -->/, html);
} else {
  const old = idx.match(/[ \t]*<div class="heat" id="heat"[\s\S]*?<\/p>\n/);
  if (!old) throw new Error('github section markup not found');
  idx = idx.replace(old[0], '        ' + html + '\n');
}
writeFileSync(indexPath, idx);
console.log('chart written:', cols, 'weeks,', labels.map(l => l[1]).join(' '));

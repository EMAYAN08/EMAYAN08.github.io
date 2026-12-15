// Regenerates assets/contrib.json from the GitHub contribution calendar.
// Usage: node scripts/build-contrib.mjs   (needs an authenticated `gh` CLI)
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const q = '{ user(login:"EMAYAN08"){ contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }';
const raw = JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', 'query=' + q], { encoding: 'utf8' }));
const cal = raw.data.user.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap(w => w.contributionDays.map(d => [d.date, d.contributionCount]));
writeFileSync(new URL('../assets/contrib.json', import.meta.url), JSON.stringify({ total: cal.totalContributions, updated: new Date().toISOString().slice(0, 10), days }));
console.log('total', cal.totalContributions, 'days', days.length);

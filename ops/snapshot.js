#!/usr/bin/env node
/* Daily update snapshot: a one-page digest of what one sweep changed on the Haiti map.
   Usage (in the sweep, after validate.js passes and before committing):
     node ops/snapshot.js --date 2026-11-24
   compares the working copy of data/events.js with the last commit (HEAD) and writes ops/snapshots/2026-11-24.md.
   To rebuild an old day:  node ops/snapshot.js --date 2026-11-23 --base 7d83e4b --head 939556a
   Every figure in a snapshot is copied from the data, which carries its own sources and caveats. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const date = opt('date') || new Date().toISOString().slice(0, 10);
const baseRev = opt('base') || 'HEAD';
const headRev = opt('head');

function load(src) { const c = { window: {} }; vm.runInNewContext(src, c); return c.window.HAITI_TRACKER; }
function atRev(rev, file) {
  try { return execFileSync('git', ['show', rev + ':' + file], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }); }
  catch (e) { return null; }
}
const headSrc = headRev ? atRev(headRev, 'data/events.js') : fs.readFileSync(path.join(ROOT, 'data/events.js'), 'utf8');
if (!headSrc) { console.error('cannot read data/events.js at ' + headRev); process.exit(2); }
const baseSrc = atRev(baseRev, 'data/events.js');
const now = load(headSrc);
const was = baseSrc ? load(baseSrc) : { meta: {}, events: [], messages: [], territory: [], control_areas: [] };

const byId = list => new Map((list || []).map(x => [x.id, x]));
const evNow = byId(now.events), evWas = byId(was.events);
const added = now.events.filter(e => !evWas.has(e.id));
const changed = now.events.filter(e => evWas.has(e.id) && JSON.stringify(e) !== JSON.stringify(evWas.get(e.id)));
const msgWas = byId(was.messages);
const msgAdded = (now.messages || []).filter(m => !msgWas.has(m.id));
const msgChanged = (now.messages || []).filter(m => msgWas.has(m.id) && JSON.stringify(m) !== JSON.stringify(msgWas.get(m.id)));

// Territory: the status of each named area is its latest dated entry.
function latest(list) {
  const m = new Map();
  (list || []).forEach(z => { const p = m.get(z.name); if (!p || z.as_of >= p.as_of) m.set(z.name, z); });
  return m;
}
const tNow = latest(now.territory), tWas = latest(was.territory);
const tChanges = [...tNow.values()].filter(z => { const p = tWas.get(z.name); return !p || p.as_of !== z.as_of || p.status !== z.status; });
const cNow = latest(now.control_areas), cWas = latest(was.control_areas);
const cChanges = [...cNow.values()].filter(z => { const p = cWas.get(z.name); return !p || p.as_of !== z.as_of || p.status !== z.status; });

// Review queue: the withdrawal flag and open (not struck-through) items.
let queue = '';
try { queue = fs.readFileSync(path.join(ROOT, 'ops/review-queue.md'), 'utf8'); } catch (e) { /* none */ }
const withdrawal = /^## FOUNDER DECISION NEEDED: El Salvador leaving Haiti.*$/m.exec(queue);
const openItems = queue.split(/\r?\n/).filter(l => /^- \d{4}-\d{2}-\d{2}/.test(l));
const newItems = openItems.filter(l => l.startsWith('- ' + date));

const statusCount = m => [...m.values()].reduce((a, z) => (a[z.status] = (a[z.status] || 0) + 1, a), {});
const fmtCounts = o => Object.keys(o).sort().map(k => o[k] + ' ' + k).join(', ') || 'none';
const firstSource = e => { const s = (e.sources || [])[0]; return s ? ` ([${s.publisher}](${s.url}))` : ''; };
const toll = e => (e.casualties && e.casualties.killed != null) ? ` · ${e.casualties.killed} killed (claimed; see note)` : '';
const short = (t, n) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …' : t);
const CAT = { military: 'Military', gang: 'Gangs', people: 'People', politics: 'Politics', humanitarian: 'Humanitarian' };

const L = [];
L.push(`# Daily snapshot: ${date}`, '');
L.push(`Haiti map, data through **${now.meta.end}** (previously ${was.meta.end || 'no data'}). Compared with \`${baseRev}\`${headRev ? ' → `' + headRev + '`' : ''}. Every item below carries its sources in \`data/events.js\`; figures are as attributed there.`, '');
L.push(withdrawal
  ? `> **Withdrawal watch: TRIGGERED.** ${withdrawal[0].replace(/^## /, '')}. See the top of ops/review-queue.md.`
  : '> **Withdrawal watch:** no withdrawal, drawdown or end date reported.', '');

L.push('## At a glance', '');
L.push(`| | Today | Total |`, `|---|---|---|`);
L.push(`| Events | +${added.length} new, ${changed.length} updated | ${now.events.length} |`);
L.push(`| Messages | +${msgAdded.length} new, ${msgChanged.length} corrected | ${(now.messages || []).length} |`);
L.push(`| Areas changed | ${tChanges.length} | ${fmtCounts(statusCount(tNow))} |`);
L.push(`| Liberated outlines changed | ${cChanges.length} | ${fmtCounts(statusCount(cNow))} |`);
L.push(`| Review queue | +${newItems.length} new | ${openItems.length} open |`, '');

L.push('## New events', '');
if (!added.length) L.push('None.', '');
Object.keys(CAT).forEach(cat => {
  const list = added.filter(e => e.category === cat).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!list.length) return;
  L.push(`**${CAT[cat]}**`, '');
  list.forEach(e => L.push(`- **${e.date}** · ${e.title} — ${e.place}${toll(e)} · confidence ${e.confidence}${firstSource(e)}`));
  L.push('');
});

if (changed.length) {
  L.push('## Updated events', '');
  changed.forEach(e => {
    const p = evWas.get(e.id);
    const fields = Object.keys(Object.assign({}, p, e)).filter(k => JSON.stringify(p[k]) !== JSON.stringify(e[k]));
    L.push(`- **${e.date}** · ${e.title} — changed: ${fields.join(', ')}`);
  });
  L.push('');
}

L.push('## Territory', '');
if (!tChanges.length && !cChanges.length) L.push('No changes.', '');
tChanges.forEach(z => { const p = tWas.get(z.name); L.push(`- ${z.name}: ${p ? p.status + ' → ' : 'new, '}**${z.status}** (as of ${z.as_of})`); });
cChanges.forEach(z => { const p = cWas.get(z.name); L.push(`- Outline "${z.name}": ${p ? p.status + ' → ' : 'new, '}**${z.status}** (as of ${z.as_of})`); });
if (tChanges.length || cChanges.length) L.push('');

L.push('## Messages', '');
if (!msgAdded.length && !msgChanged.length) L.push('None.', '');
msgAdded.forEach(m => L.push(`- **${m.date}** · ${m.speaker} (${m.platform}): "${short(m.translation || m.text, 160)}"`));
msgChanged.forEach(m => L.push(`- Corrected: **${m.date}** · ${m.speaker}: "${short(m.translation || m.text, 160)}"`));
if (msgAdded.length || msgChanged.length) L.push('');

L.push('## For review', '');
if (!newItems.length) L.push('Nothing new in ops/review-queue.md.');
newItems.forEach(l => L.push(short(l, 400)));
L.push('');

const out = path.join(ROOT, 'ops/snapshots', date + '.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, L.join('\n'));
console.log('wrote ' + path.relative(ROOT, out) + ': ' + added.length + ' new, ' + changed.length + ' updated, ' +
  tChanges.length + ' areas, ' + msgAdded.length + ' messages');

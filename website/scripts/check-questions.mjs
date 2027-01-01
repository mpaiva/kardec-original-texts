// Checks the questions suggested on the home page: every language is there, and every passage exists.
// Usage: node scripts/check-questions.mjs <site folder>
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const site = process.argv[2], { QUESTIONS, BOOKS } = vm.runInNewContext(['words.js', 'questions.js'].map(f => fs.readFileSync(path.join(site, f), 'utf8')).join('\n') + ';({ QUESTIONS, BOOKS })'), bad = [], seen = new Set(), ids = new Set(), numbers = new Set();
for (const b of BOOKS) for (const r of JSON.parse(fs.readFileSync(path.join(site, 'data', b.id + '.json'), 'utf8'))) { ids.add(r.id); if (b.id === 'spirits' && r.n) numbers.add(String(r.n)); }
for (const q of QUESTIONS) {
  for (const l of ['en', 'pt', 'es', 'fr', 'fil']) { if (!q[l]?.endsWith('?')) bad.push(`${q.en}: no question in ${l}`); if (seen.has(l + q[l])) bad.push(`${q[l]}: twice in ${l}`); seen.add(l + q[l]); }
  if (!q.at.length) bad.push(q.en + ': no passage'); for (const a of q.at) if (!ids.has(a) && !numbers.has(a)) bad.push(`${q.en}: there is no passage ${a}`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(QUESTIONS.length + ' suggested questions, all with a passage that answers them');

// Reads the component pages in components/.
import { readFileSync, readdirSync } from 'node:fs';
import { root } from './lib.mjs';
const ORDER = ['Start here', 'Actions', 'Forms', 'Navigation', 'Books', 'Reading', 'AI', 'Messages', 'Layers', 'Example screens'];
export const parts = readdirSync(root + 'components').filter(f => f.endsWith('.md')).map(f => {
  const m = readFileSync(root + 'components/' + f, 'utf8').match(/^---\ngroup: (.*)\nheight: (\d+)\n---\n# (\w+)\n\n([\s\S]*?)\n\n## Example\n\n```html\n([\s\S]*?)\n```\n$/);
  if (!m || m[3] + '.md' !== f) throw new Error(`components/${f} does not follow the pattern of the other pages`);
  return { group: m[1], height: +m[2], name: m[3], doc: m[4], html: m[5] };
}).sort((a, b) => ORDER.indexOf(a.group) - ORDER.indexOf(b.group) || a.name.localeCompare(b.name));

// Writes www/sw.js. Run it last, after every change in www.
import fs from 'node:fs'; import { createHash } from 'node:crypto';
const www = new URL('../www/', import.meta.url), sum = createHash('sha256');
const files = fs.readdirSync(www, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => fs.statSync(new URL(f, www)).isFile() && !/^sw\.js$|LICENSE|share\.png$|^\./.test(f)).sort();
const source = fs.readFileSync(new URL('sw.js', import.meta.url), 'utf8'); sum.update(source); for (const f of files) sum.update(f).update(fs.readFileSync(new URL(f, www)));
const version = sum.digest('hex').slice(0, 12), line = "const VERSION = '', FILES = [];"; if (!source.includes(line)) throw new Error('scripts/sw.js changed');
fs.writeFileSync(new URL('sw.js', www), source.replace(line, () => "const VERSION = '" + version + "', FILES = " + JSON.stringify(files.map((f) => f === 'index.html' ? '' : f)) + ';')); console.log(version, files.length + ' files');

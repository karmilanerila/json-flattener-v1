// Nested JSON -> dotted CSV. One parse, one walk into (column, cell) pairs,
// one native sort of column names, remap into lines. Least CPU wins.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const RE = /[",\n\r]/;
function q(s) {
  return RE.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

const argIn = process.argv[2];
const inPath = argIn || '/input/' + readdirSync('/input')[0];
const outPath = process.argv[3] || '/output/' + inPath.slice(7).replace(/\.in$/, '.out');

const data = JSON.parse(readFileSync(inPath, 'utf8'));
const colIdx = Object.create(null);
const cols = [];
const rows = new Array(data.length);

function walk(o, prefix, pairs) {
  for (const k in o) {
    const v = o[k];
    const name = prefix ? prefix + '.' + k : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, pairs);
    } else {
      let i = colIdx[name];
      if (i === undefined) {
        i = cols.length;
        colIdx[name] = i;
        cols.push(name);
      }
      const t = typeof v;
      pairs.push(i, t === 'string' ? q(v)
        : t === 'number' ? String(v)
        : v === null ? ''
        : t === 'boolean' ? (v ? 'true' : 'false')
        : q(JSON.stringify(v)));
    }
  }
}

for (let r = 0; r < data.length; r++) {
  const pairs = [];
  walk(data[r], '', pairs);
  rows[r] = pairs;
}

const sorted = cols.slice().sort();
const pos = new Int32Array(cols.length);
const head = new Array(cols.length);
for (let i = 0; i < sorted.length; i++) {
  pos[colIdx[sorted[i]]] = i;
  head[i] = q(sorted[i]);
}

let out = head.join(',') + '\n';
const line = new Array(cols.length);
for (const pairs of rows) {
  line.fill('');
  for (let j = 0; j < pairs.length; j += 2) line[pos[pairs[j]]] = pairs[j + 1];
  out += line.join(',') + '\n';
}
writeFileSync(outPath, out);

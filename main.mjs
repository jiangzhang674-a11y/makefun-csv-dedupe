import { readFileSync, writeFileSync } from 'node:fs';

// Build pass B: compact literal-line dedupe, retaining header and first occurrences.
const id = process.argv[2] ?? process.env.INPUT_ID;
if (!id) throw new Error('usage: node main.mjs <id>');
const rows = readFileSync('/input/' + id + '.in', 'utf8').split('\n');
if (rows.at(-1) === '') rows.pop();
const seen = new Set();
let end = 1;
for (let i = 1; i < rows.length; i++) {
  if (!seen.has(rows[i])) {
    seen.add(rows[i]);
    rows[end++] = rows[i];
  }
}
rows.length = end;
writeFileSync('/output/' + id + '.out', rows.join('\n') + '\n');

import { readFileSync, writeFileSync } from 'node:fs';

const id = process.argv[2] ?? process.env.INPUT_ID;
if (!id) throw new Error('usage: node main.mjs <id>');
const rows = readFileSync('/input/' + id + '.in', 'utf8').split('\n');
if (rows.at(-1) === '') rows.pop(); // Ignore just the trailing empty line.
const seen = new Set();
let end = 1; // Keep the header; compare only data rows.
for (let i = 1; i < rows.length; i++) {
  const row = rows[i];
  if (!seen.has(row)) {
    seen.add(row);
    rows[end++] = row;
  }
}
rows.length = end;
writeFileSync('/output/' + id + '.out', rows.join('\n') + '\n');

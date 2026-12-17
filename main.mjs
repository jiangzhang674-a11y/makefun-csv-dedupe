import { readFileSync, writeFileSync } from 'node:fs';

// Final pass D2: stable literal CSV row deduplication, revised after timing.
const inputId = process.argv[2] ?? process.env.INPUT_ID;
if (inputId === undefined) throw new Error('usage: node main.mjs <id>');
const inputFile = '/input/' + inputId + '.in';
const outputFile = '/output/' + inputId + '.out';
const rows = readFileSync(inputFile, 'utf8').split('\n');
if (rows.at(-1) === '') rows.pop();
const seenRows = new Set();
let writeAt = 1;
for (let readAt = 1; readAt < rows.length; readAt += 1) {
  const row = rows[readAt];
  if (seenRows.has(row)) continue;
  seenRows.add(row);
  rows[writeAt++] = row;
}
rows.length = writeAt;
writeFileSync(outputFile, rows.join('\n') + '\n');

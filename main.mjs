import { readFileSync, writeFileSync } from 'node:fs';

// Final build pass C keeps literal CSV records and their original order.
const inputId = process.argv[2] ?? process.env.INPUT_ID;
if (inputId === undefined) {
  throw new Error('usage: node main.mjs <id>');
}
const inputPath = '/input/' + inputId + '.in';
const outputPath = '/output/' + inputId + '.out';
const content = readFileSync(inputPath, 'utf8');
const records = content.split('\n');
const lastRecord = records.length - 1;
if (records[lastRecord] === '') {
  records.pop();
}
const unique = new Set();
let writeIndex = 1;
for (let readIndex = 1; readIndex < records.length; readIndex += 1) {
  const record = records[readIndex];
  if (unique.has(record)) continue;
  unique.add(record);
  records[writeIndex] = record;
  writeIndex += 1;
}
records.length = writeIndex;
const output = records.join('\n') + '\n';
writeFileSync(outputPath, output);

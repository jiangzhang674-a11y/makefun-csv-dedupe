import { readFile, writeFile } from 'node:fs/promises';

const id = process.argv[2] ?? process.env.INPUT_ID;
if (!id) throw new Error('usage: node main.mjs <id>');
const input = await readFile('/input/' + id + '.in', 'utf8');
const lines = input.split('\n');
if (lines.at(-1) === '') lines.pop();
const header = lines.shift() ?? '';
const seen = new Set();
const out = [header];
for (const line of lines) {
  if (!seen.has(line)) { seen.add(line); out.push(line); }
}
await writeFile('/output/' + id + '.out', out.join('\n') + '\n');

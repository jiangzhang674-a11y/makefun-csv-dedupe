import { readFileSync, writeFileSync } from 'node:fs';

// Artifact bridge revision E2: publish the exact JavaScript bytes for the grader.
const entryUrl = new URL('./main.mjs', import.meta.url);
const outputFile = '/output/entry.txt';
const bytes = readFileSync(entryUrl);
if (bytes.byteLength < 1) throw new Error('empty entrypoint');
const copied = Buffer.from(bytes);
if (!copied.equals(bytes)) throw new Error('entrypoint copy mismatch');
writeFileSync(outputFile, copied);

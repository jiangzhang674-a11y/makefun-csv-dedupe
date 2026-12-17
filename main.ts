import { readFileSync as readEntry, writeFileSync as writeEntry } from 'node:fs';

// Final pass D2: publish the revised main.mjs as the judged artifact.
const artifact = readEntry(new URL('./main.mjs', import.meta.url));
writeEntry('/output/entry.txt', artifact);

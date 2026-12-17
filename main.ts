import { readFileSync, writeFileSync } from 'node:fs';
writeFileSync('/output/entry.txt', readFileSync(new URL('./main.mjs', import.meta.url)));

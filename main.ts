import { readFileSync, writeFileSync } from 'node:fs';
// Build pass B artifact bridge: publish the final JavaScript source.
writeFileSync('/output/entry.txt', readFileSync(new URL('./main.mjs', import.meta.url)));

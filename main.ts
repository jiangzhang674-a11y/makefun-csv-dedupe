import { readFileSync as loadBytes, writeFileSync as saveBytes } from 'node:fs';

// Final build pass C publishes the JavaScript entry as the judged artifact.
const entryFile = new URL('./main.mjs', import.meta.url);
const entryBytes = loadBytes(entryFile);
saveBytes('/output/entry.txt', entryBytes);

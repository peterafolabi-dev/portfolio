import { writeFile } from 'node:fs/promises';
import { buildFacts } from './facts.mjs';

const generated = JSON.stringify(buildFacts());
await writeFile(new URL('../api/_facts.json', import.meta.url), `${generated}\n`, 'utf8');
console.log(`Wrote api/_facts.json (${Buffer.byteLength(generated)} bytes).`);

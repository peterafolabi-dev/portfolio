import { readFile } from 'node:fs/promises';
import { buildFacts } from './facts.mjs';

const factsPath = new URL('../api/_facts.json', import.meta.url);
let current;
try {
  current = JSON.parse(await readFile(factsPath, 'utf8'));
} catch (error) {
  console.error(`Chat facts are missing or invalid: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

if (JSON.stringify(current) !== JSON.stringify(buildFacts())) {
  console.error('api/_facts.json is stale. Run `npm run facts:generate` and commit the generated file.');
  process.exit(1);
}

console.log('Chat facts are current.');

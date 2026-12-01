// Rewrites tests/fixtures/published-changes.json from the current rules.
// Run after a deliberate rule change, then read the diff before committing.
import { readFileSync, writeFileSync } from 'node:fs';
import { titleStyle } from '../src/index.js';

const fixtures = new URL('../tests/fixtures/', import.meta.url);
const headlines = JSON.parse(readFileSync(new URL('published-headlines.json', fixtures)));
const changes = {};
for (const headline of headlines) {
  const styled = titleStyle(headline);
  if (styled !== headline) changes[headline] = styled;
}
writeFileSync(new URL('published-changes.json', fixtures), `${JSON.stringify(changes, null, 2)}\n`);
console.info(`${Object.keys(changes).length} of ${headlines.length} published headlines would change`);

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { titleStyle } from '../src/index.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const headlines = JSON.parse(read('./fixtures/published-headlines.json'));
const expectedChanges = JSON.parse(read('./fixtures/published-changes.json'));

// 500 headlines published on novaramedia.com, July to December 2026. The
// fixture records every one the style would change and what it becomes, so a
// rule change shows up here as a reviewable diff of real headlines.
// Regenerate with: node scripts/update-fixture.js
test('changes exactly the recorded published headlines, in the recorded way', () => {
  const changes = {};
  for (const headline of headlines) {
    const styled = titleStyle(headline);
    if (styled !== headline) changes[headline] = styled;
  }
  assert.deepEqual(changes, expectedChanges);
});

test('is idempotent on every published headline', () => {
  for (const headline of headlines) {
    const styled = titleStyle(headline);
    assert.equal(titleStyle(styled), styled, headline);
  }
});

test('the browser build gives the same results as the module', () => {
  const context = {};
  vm.runInNewContext(read('../dist/nm-title-style.global.js'), context);
  assert.equal(typeof context.NMTitleStyle.titleStyle, 'function');
  for (const headline of headlines) {
    assert.equal(context.NMTitleStyle.titleStyle(headline.toLowerCase()), titleStyle(headline.toLowerCase()), headline);
  }
});

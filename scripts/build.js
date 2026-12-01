// Builds dist/nm-title-style.global.js: one plain script that defines
// window.NMTitleStyle, for pages with no bundler (the WordPress post editor).
// The output is committed, so consumers can load it straight from a tag.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('package.json', root)));
const rules = readFileSync(new URL('src/rules.json', root), 'utf8').trim();
const source = readFileSync(new URL('src/index.js', root), 'utf8');

const importLine = "import RULES_DATA from './rules.json' with { type: 'json' };";
if (!source.includes(importLine)) throw new Error('build: rules import line not found in src/index.js');

const body = source
  .replace(importLine, `const RULES_DATA = ${rules};`)
  .replace(/^export (const|function) /gm, '$1 ');
if (/^\s*(import|export) /m.test(body)) throw new Error('build: unhandled import/export in src/index.js');

const output = `/*! nm-title-style ${pkg.version} | Novara Media | built from src/index.js, do not edit */
(function (root) {
'use strict';
${body}
root.NMTitleStyle = { titleStyle: titleStyle, check: check, RULES: RULES, version: '${pkg.version}' };
})(typeof globalThis !== 'undefined' ? globalThis : this);
`;

mkdirSync(new URL('dist/', root), { recursive: true });
writeFileSync(new URL('dist/nm-title-style.global.js', root), output);
console.info(`built dist/nm-title-style.global.js (${output.length} bytes)`);

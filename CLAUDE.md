# nm-title-style

Novara Media headline capitalisation: a dependency-free JavaScript module. Starts as AP title case; rules are data so house style can diverge on purpose.

## Stack

- Plain ESM JavaScript, Node 22+, no dependencies and no bundler
- `node:test` for tests (`npm test`)

## Rules

- No runtime dependencies. This is loaded in the WordPress post editor and in Vite builds
- A rule is data in `src/rules.json` wherever possible, not a branch in code
- After any change to `src/`, run `npm run build` and commit `dist/`. CI fails on a stale `dist/`
- A rule change must update `tests/fixtures/published-changes.json` (`node scripts/update-fixture.js`); the diff of that file is the review of the change
- Deterministic only: no network calls, no language models

## Structure

```
src/index.js      — titleStyle, check
src/rules.json    — lowercase word lists, options, documented limits
dist/             — built plain-script version (committed)
scripts/          — build.js, update-fixture.js
tests/            — rule tests and the published-headline fixture
```

## Consumers

- `novaramedia-title-tool` (WordPress plugin): vendors `dist/nm-title-style.global.js`
- `styleguide-novara-io`: headline tool on the style guide site

Cross-project conventions: [nm-agents-shared/conventions.md](https://github.com/novaramedia/nm-agents-shared/blob/main/conventions.md)

# nm-title-style

Novara Media headline capitalisation as a small JavaScript module. Fixed rules, no dependencies, no AI.

It starts as AP title case. The rules are data (`src/rules.json`), so house style can move away from AP deliberately, in one place, and every consumer follows.

```js
import { titleStyle, check, RULES } from 'nm-title-style';

titleStyle('data journalist: the truth about inequality');
// 'Data Journalist: The Truth About Inequality'

check('The Art Of Writing Well');
// { ok: false, corrected: 'The Art of Writing Well' }
```

## The rules

1. Capitalise the first and last word.
2. Capitalise every other word, except:
   - articles: a, an, the
   - conjunctions of three letters or fewer: and, as, but, for, if, nor, or, so, yet
   - prepositions of three letters or fewer: at, by, in, of, off, on, per, to, up, v, via, vs
3. Capitalise the first word after a colon, full stop, question mark or exclamation mark, and the word before it.
4. Capitalise each part of a hyphenated word, except small words inside it: `Far-Right`, `State-of-the-Art`.
5. Keep capitals the writer typed inside a word: `ICC`, `iPhone`, `McDonald’s`.
6. A dash does not start a new sentence: `Riding High – but Not for Long`.
7. Style each word joined by a dash or slash: `Israel–Palestine`, `and/or`.
8. Capitalise dotted abbreviations, which do not end a sentence: `The U.S. and the U.K.`

Verbs and pronouns are capitalised however short they are (`Is`, `Be`, `It`), because they are not on the lowercase list.

## What it cannot do

It matches words by spelling, not by grammar, so:

- A listed word acting as an adverb or part of a phrasal verb is lowercased: `Blow up`, `Taken off`, `Do so`. AP would capitalise these. An editor has to fix them by hand.
- `to` is always lowercase unless first or last. AP sources disagree on `to` in an infinitive.
- A capital typed inside a word is kept, so a mistyped one is kept too.
- A headline typed entirely in capitals is recased, which loses its acronyms.

## Where the rules come from

The AP rule is: capitalise the principal words, including prepositions and conjunctions of four or more letters; lowercase articles and shorter prepositions and conjunctions unless first or last. That is taken from widely published summaries of the AP Stylebook, which is paywalled; it has not been checked against the Stylebook itself.

## Changing house style

- Edit `src/rules.json` (word lists and options).
- Run `node scripts/update-fixture.js`. It reports how many of 500 real published headlines the rules would now change, and rewrites `tests/fixtures/published-changes.json`. Read that diff: it is the effect of your change on real headlines.
- Run `npm run build`, bump the version, add a changelog entry, tag.

Options can also be overridden per call, without editing the module:

```js
titleStyle(headline, { capitaliseAfterDash: true });
titleStyle(headline, { lowercase: ['a', 'an', 'the', 'and', 'of'] });
```

## Using it

**With a bundler** (Vite, webpack), pinned to a tag:

```json
"nm-title-style": "github:novaramedia/nm-title-style#v0.1.0"
```

**Without a bundler** (the WordPress post editor): load `dist/nm-title-style.global.js`, which defines `window.NMTitleStyle` with `titleStyle`, `check`, `RULES` and `version`. The file is committed, so it can be copied from a tag.

## Development

```bash
npm test         # rule tests, 500 published headlines, browser build parity
npm run build    # rebuild dist/ after any change to src/
npm run check    # both, and fails if dist/ is stale (what CI runs)
```

Requires Node 22 or later. No dependencies.

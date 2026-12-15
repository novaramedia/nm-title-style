/*! nm-title-style 0.1.1 | Novara Media | built from src/index.js, do not edit */
(function (root) {
'use strict';
// nm-title-style: Novara Media headline capitalisation.
//
// Fixed rules, no dependencies. The rules start as AP title case and live in
// rules.json, so house style can depart from AP by changing data, on purpose
// and in one place. Used by the website's post editor, the style guide site
// and anything else that needs a headline to match.
const RULES_DATA = {
  "name": "nm-title-style",
  "basis": "AP",
  "summary": "Capitalise the first and last word and every principal word. Lowercase articles, and conjunctions and prepositions of three letters or fewer. Capitalise the first word after a colon or at the start of a new sentence.",
  "lowercase": {
    "articles": ["a", "an", "the"],
    "conjunctions": ["and", "as", "but", "for", "if", "nor", "or", "so", "yet"],
    "prepositions": ["at", "by", "in", "of", "off", "on", "per", "to", "up", "v", "via", "vs"]
  },
  "options": {
    "capitaliseAfterColon": true,
    "capitaliseAfterSentenceEnd": true,
    "capitaliseAfterDash": false,
    "capitaliseHyphenatedParts": true
  },
  "limits": [
    "Small words are matched by spelling, not by grammar. A word on the lowercase list that is acting as an adverb or part of a phrasal verb (Blow Up, Turn On, Homes In) is lowercased, where AP would capitalise it.",
    "'to' is always lowercase unless first or last. AP sources disagree on whether 'to' in an infinitive is capitalised.",
    "Capitals typed inside a word are kept (ICC, iPhone), so a mistyped capital is kept too.",
    "A headline typed entirely in capitals is recased, which loses its acronyms."
  ]
};

const RULES = RULES_DATA;

const LETTER = /\p{L}/u;
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
// Abbreviations that end in a full stop without ending a sentence
const ABBREVIATIONS = new Set(['v', 'vs']);
const UPPER = /\p{Lu}/u;
const LOWER = /\p{Ll}/u;
// leading punctuation, the word itself, trailing punctuation
const WORD_PARTS = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/su;
const DASHES = new Set(['-', '–', '—']);
// Initials with full stops between them: U.S, E.P (the last stop is trailing punctuation)
const DOTTED = /^\p{L}(\.\p{L})+$/u;
// Dotted, but never capitals
const DOTTED_LOWERCASE = new Set(['a.m', 'p.m', 'e.g', 'i.e']);
// Joins two words that each follow the normal rules: Israel–Palestine, and/or
const JOINERS = /([–—/])/;

function defaultLowercase() {
  const { articles, conjunctions, prepositions } = RULES.lowercase;
  return [...articles, ...conjunctions, ...prepositions];
}

function capitalise(part) {
  // Capitals typed after the first letter are the writer's (ICC, iPhone, McDonald)
  if (UPPER.test(part.slice(1))) return part;
  return part.charAt(0).toUpperCase() + part.slice(1);
}

function isTypedAcronym(part) {
  return part.length > 1 && !LOWER.test(part);
}

function styleWord(word, mustCapitalise, small, hyphenatedParts) {
  const [, lead, core, trail] = WORD_PARTS.exec(word);
  if (!LETTER.test(core)) return word;
  if (DOTTED.test(core)) {
    const lower = core.toLowerCase();
    return lead + (DOTTED_LOWERCASE.has(lower) ? lower : core.toUpperCase()) + trail;
  }

  const styled = core
    .split(JOINERS)
    .map((piece) => (JOINERS.test(piece) ? piece : stylePiece(piece, mustCapitalise, small, hyphenatedParts)));

  return lead + styled.join('') + trail;
}

// One word, or several joined by hyphens
function stylePiece(piece, mustCapitalise, small, hyphenatedParts) {
  const isSmall = (part) => small.has(part.toLowerCase()) && !isTypedAcronym(part);
  const parts = hyphenatedParts ? piece.split('-') : [piece];

  return parts
    .map((part, index) => {
      if (!part) return part;
      if (parts.length === 1) {
        return isSmall(part) && !mustCapitalise ? part.toLowerCase() : capitalise(part);
      }
      // Hyphenated: outer parts are capitalised, small words inside are not
      const inner = index > 0 && index < parts.length - 1;
      return inner && isSmall(part) ? part.toLowerCase() : capitalise(part);
    })
    .join('-');
}

/**
 * Applies Novara headline capitalisation.
 *
 * @param {string} input - headline as typed
 * @param {Object} [options] - overrides for RULES.options, plus
 *   `lowercase`: an array of words that replaces the default lowercase list
 * @returns {string} the styled headline; '' for empty input
 */
function titleStyle(input, options = {}) {
  const settings = { ...RULES.options, ...options };
  const small = new Set((options.lowercase || defaultLowercase()).map((word) => word.toLowerCase()));

  let words = String(input ?? '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';

  // Typed entirely in capitals: there is no casing to respect
  const text = words.join(' ');
  if (LETTER.test(text) && !LOWER.test(text)) {
    words = words.map((word) => word.toLowerCase());
  }

  // A number counts as a word: "Deaths in 2025" ends on 2025, not on "in"
  const real = words.map((word, index) => (LETTER_OR_DIGIT.test(word) ? index : -1)).filter((index) => index !== -1);
  const first = real[0];
  const last = real[real.length - 1];

  // Does this word close a sentence, or the part of a headline before a colon?
  const closes = (word) => {
    const [, , core, trail] = WORD_PARTS.exec(word);
    if (ABBREVIATIONS.has(core.toLowerCase())) return false;
    // The full stop straight after U.S belongs to the abbreviation
    const after = DOTTED.test(core) ? trail.replace(/^\./, '') : trail;
    return (
      (settings.capitaliseAfterColon && after.includes(':')) ||
      (settings.capitaliseAfterSentenceEnd && /[.?!]/.test(after))
    );
  };

  let restart = false;
  return words
    .map((word, index) => {
      const isDash = DASHES.has(word);
      const ends = !isDash && closes(word);
      // The word after a break starts a new unit, and the word before it ends one
      const styled = styleWord(
        word,
        index === first || index === last || restart || ends,
        small,
        settings.capitaliseHyphenatedParts,
      );
      restart = isDash ? settings.capitaliseAfterDash : ends;
      return styled;
    })
    .join(' ');
}

/**
 * Checks a headline against the style.
 *
 * @param {string} input
 * @param {Object} [options] - as for titleStyle
 * @returns {{ ok: boolean, corrected: string }}
 */
function check(input, options) {
  const corrected = titleStyle(input, options);
  return { ok: corrected === String(input ?? ''), corrected };
}

root.NMTitleStyle = { titleStyle: titleStyle, check: check, RULES: RULES, version: '0.1.1' };
})(typeof globalThis !== 'undefined' ? globalThis : this);

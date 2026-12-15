import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleStyle, check, RULES } from '../src/index.js';

const cases = (table) => {
  for (const [input, expected] of table) assert.equal(titleStyle(input), expected, input);
};

test('capitalises principal words and lowercases articles, short conjunctions and short prepositions', () => {
  cases([
    ['israel has destroyed or damaged almost every school and university in gaza', 'Israel Has Destroyed or Damaged Almost Every School and University in Gaza'],
    ['the art of writing well', 'The Art of Writing Well'],
    ['a guide to better writing', 'A Guide to Better Writing'],
    ['hope is winning everywhere but here', 'Hope Is Winning Everywhere but Here'],
  ]);
});

test('capitalises verbs and pronouns however short: is, are, be, it, he', () => {
  cases([
    ['keir starmer is leaving power in disgrace', 'Keir Starmer Is Leaving Power in Disgrace'],
    ['could the way the greens set policy be about to change?', 'Could the Way the Greens Set Policy Be About to Change?'],
    ['what it means when we are wrong', 'What It Means When We Are Wrong'],
  ]);
});

test('capitalises prepositions and conjunctions of four or more letters', () => {
  cases([
    ['the truth about inequality', 'The Truth About Inequality'],
    ['hope is back with burnham', 'Hope Is Back With Burnham'],
    ['notes from over the border than before', 'Notes From Over the Border Than Before'],
  ]);
});

test('lowercases every conjunction and preposition of three letters or fewer, including as, if, off, per, via, vs', () => {
  cases([
    ['climate records smashed as labour debates rosebank', 'Climate Records Smashed as Labour Debates Rosebank'],
    ['what happens if the government falls', 'What Happens if the Government Falls'],
    ['a pound per head via the back door', 'A Pound per Head via the Back Door'],
    ['starmer vs burnham', 'Starmer vs Burnham'],
  ]);
});

test('always capitalises the first and the last word', () => {
  cases([
    ['the thing they are up to', 'The Thing They Are up To'],
    ['of mice and men', 'Of Mice and Men'],
    ['122: can you change who you’re attracted to? w/ annie lord', '122: Can You Change Who You’re Attracted To? W/ Annie Lord'],
  ]);
});

test('a number can be the first or last word, so the small word next to it stays lowercase', () => {
  cases([
    ['51 children among 1,700 homeless deaths in 2025', '51 Children Among 1,700 Homeless Deaths in 2025'],
    ['2026 in review', '2026 in Review'],
  ]);
});

test('capitalises the last word of a sentence or of the part before a colon', () => {
  cases([
    ['who are you attracted to? w/ annie lord', 'Who Are You Attracted To? W/ Annie Lord'],
    ['what we are for: a reply', 'What We Are For: A Reply'],
    ['labour vs. the youth', 'Labour vs. the Youth'],
  ]);
});

test('a small word stays lowercase when punctuation is attached to it', () => {
  cases([
    ['france sends arms to israel despite claiming not to, report finds', 'France Sends Arms to Israel Despite Claiming Not to, Report Finds'],
    ['what we are for, and what we are against', 'What We Are for, and What We Are Against'],
    ['(and the rest) of it', '(And the Rest) of It'],
  ]);
});

test('capitalises the first word after a colon, full stop, question mark or exclamation mark', () => {
  cases([
    ['data journalist: the truth about inequality', 'Data Journalist: The Truth About Inequality'],
    ['the government claims it consulted green groups. the evidence says otherwise', 'The Government Claims It Consulted Green Groups. The Evidence Says Otherwise'],
    ['ai ‘could kill us all’. so why is nobody slowing down?', 'AI ‘Could Kill Us All’. So Why Is Nobody Slowing Down?'.replace('AI', 'Ai')],
    ['who pays? in the end, you do', 'Who Pays? In the End, You Do'],
  ]);
});

test('does not restart after a dash', () => {
  cases([
    ['democrats are riding high – but they need a game plan, fast', 'Democrats Are Riding High – but They Need a Game Plan, Fast'],
    ['a far-right party has won big in germany – a first since WW2', 'A Far-Right Party Has Won Big in Germany – a First Since WW2'],
  ]);
});

test('capitalises a word that starts with a quotation mark or bracket', () => {
  cases([
    ['ai ‘could kill us all’', 'Ai ‘Could Kill Us All’'],
    ['“we were lied to,” say the families', '“We Were Lied to,” Say the Families'],
    ['the [redacted] files', 'The [Redacted] Files'],
  ]);
});

test('capitalises each part of a hyphenated word, except small words inside it', () => {
  cases([
    ['republicans crushed in historic mid-terms', 'Republicans Crushed in Historic Mid-Terms'],
    ['a far-right party and a state-of-the-art prison', 'A Far-Right Party and a State-of-the-Art Prison'],
    ['labour delays ban on no-fault evictions', 'Labour Delays Ban on No-Fault Evictions'],
    ['the stop-and-search generation', 'The Stop-and-Search Generation'],
  ]);
});

test('a dotted abbreviation is capitalised throughout and does not end a sentence', () => {
  cases([
    ['the U.S. and the U.K. are at odds', 'The U.S. and the U.K. Are at Odds'],
    ['the u.s. and the u.k. are at odds', 'The U.S. and the U.K. Are at Odds'],
    ['THE U.S. IS AT WAR', 'The U.S. Is at War'],
    ['what e.p. thompson got right', 'What E.P. Thompson Got Right'],
    ['who runs the u.s.? the rich', 'Who Runs the U.S.? The Rich'],
    ['inside the u.s.: a report', 'Inside the U.S.: A Report'],
    ['polls close at 10 p.m. on thursday', 'Polls Close at 10 p.m. on Thursday'],
  ]);
});

test('capitalises each word joined by a dash or slash, under the normal rules for small words', () => {
  cases([
    ['israel–palestine: a history', 'Israel–Palestine: A History'],
    ['the US–UK trade deal', 'The US–UK Trade Deal'],
    ['tories lose—and labour wins', 'Tories Lose—and Labour Wins'],
    ['pay and/or conditions', 'Pay and/or Conditions'],
    ['the writer/director of a far-right/far-left satire', 'The Writer/Director of a Far-Right/Far-Left Satire'],
    ['one year on from 9/11', 'One Year on From 9/11'],
  ]);
});

test('leaves capitals the writer typed inside a word: acronyms, names, brands', () => {
  cases([
    ['ICC judge loses access to funds in UK due to US sanctions', 'ICC Judge Loses Access to Funds in UK Due to US Sanctions'],
    ['why the iPhone and McDonald’s still win', 'Why the iPhone and McDonald’s Still Win'],
    ['a first since WW2', 'A First Since WW2'],
  ]);
});

test('lowercases a small word typed with a capital', () => {
  cases([
    ['Burnham Homes In On 40 Years Of Failure', 'Burnham Homes in on 40 Years of Failure'],
    ['Politics Is A Greasy Poll', 'Politics Is a Greasy Poll'],
  ]);
});

test('a headline typed entirely in capitals is recased, at the cost of its acronyms', () => {
  cases([['THE BIG STORY OF THE YEAR', 'The Big Story of the Year']]);
});

test('collapses stray whitespace and returns an empty string for empty input', () => {
  assert.equal(titleStyle('  the   art of   writing  '), 'The Art of Writing');
  assert.equal(titleStyle(''), '');
  assert.equal(titleStyle('   '), '');
  assert.equal(titleStyle(undefined), '');
});

test('is idempotent: styling a styled headline changes nothing', () => {
  const styled = titleStyle('data journalist: the truth about a far-right, state-of-the-art lie – and why it is not over');
  assert.equal(titleStyle(styled), styled);
});

test('check reports whether a headline already follows the style', () => {
  assert.deepEqual(check('The Art of Writing Well'), { ok: true, corrected: 'The Art of Writing Well' });
  assert.deepEqual(check('The Art Of Writing Well'), { ok: false, corrected: 'The Art of Writing Well' });
});

test('rules are exported as data and name their basis', () => {
  assert.equal(RULES.basis, 'AP');
  assert.ok(RULES.lowercase.articles.includes('the'));
  assert.ok(RULES.lowercase.prepositions.includes('via'));
});

test('options can override a rule without editing the module', () => {
  assert.equal(titleStyle('riding high – but not for long', { capitaliseAfterDash: true }), 'Riding High – But Not for Long');
  assert.equal(titleStyle('smashed as labour debates', { lowercase: ['a', 'the'] }), 'Smashed As Labour Debates');
});

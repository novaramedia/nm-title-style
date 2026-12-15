# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-12-15

### Fixed

- Dotted abbreviations are capitalised throughout and no longer end a sentence: `The U.S. and the U.K.`
- Words joined by an en dash, em dash or slash are each styled: `Israel–Palestine`, `and/or`

## [0.1.0] - 2026-12-01

### Added

- `titleStyle(input, options)` and `check(input, options)`: AP title case as fixed rules
- `src/rules.json`: the lowercase word lists and options, exported as `RULES`
- `dist/nm-title-style.global.js`: a plain-script build that defines `window.NMTitleStyle`
- Regression fixture of 500 headlines published on novaramedia.com, with every change the rules would make to them

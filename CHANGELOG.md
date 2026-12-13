# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

- Formatter adopted for JS/CSS: pinned Prettier 3.10.2 config
  (`.prettierrc.json` + `.prettierignore`, code-only scope) checked
  in CI; existing JS/CSS reformatted mechanically, no behavior change.
- Behavioral converter tests added (`tests/converter.test.mjs`),
  run in CI.

### Added
- About and Privacy pages (bilingual), linked from the converter footer.
- Open Graph / Twitter / canonical meta and a 1280×640 share image.
- Dual license: MIT OR Apache-2.0.
- Community files, Dependabot config, and a CI site check
  (internal links, meta, `innerHTML` ban, service-worker cache hash).

### Changed
- Site moved to `docs/` for GitHub Pages `main:/docs`; URL unchanged.
  Old `franko.html` now redirects to the converter.
- Light theme is the default (Ahmed's identity: eye-comfortable off-white,
  dotted grid, indigo/petroleum/yellow, Georgia headings); dark toggle kept.
- Accessibility: real `<label for>`, skip link, visible focus,
  `prefers-reduced-motion`, bilingual aria-labels.
- Service-worker cache name now embeds an asset hash, enforced by CI.

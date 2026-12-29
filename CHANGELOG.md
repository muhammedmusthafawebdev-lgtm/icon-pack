# Changelog

## [1.1.0] — 2026-12-29

### Added

- Searchable gallery (`index.html`): live previews, category/tag filters,
  copy SVG & JSX, individual SVG/PNG downloads, filtered and full ZIP downloads,
  preview-size control and dark mode. Zero dependencies.
- Tags/synonyms for all 1,000 icons in `icons.json`.
- npm package support: metadata API (`src/index.js`), TypeScript types,
  React component generator (`npm run build:react` → 1,000 components).
- Validation script (`npm run validate`) and issue templates.
- Ethical launch strategy (`docs/LAUNCH.md`).

### Changed

- Icons now use `stroke="currentColor"` for CSS theming (default rendering
  remains black) and long decimal coordinates were rounded for cleaner code.

## [1.0.0] — 2026-12-29

### Added

- Initial release: 1,000 minimalist outline icons in 20 categories (50 each).
- SVG masters on a 24×24 grid with 2px stroke and rounded caps/joins.
- Vector preview sheet for every category (`assets/preview/`).
- Machine-readable index (`icons.json`) and full name index (`docs/INDEX.md`).
- Quality report (`docs/REPORT.md`): count, duplicate and SVG validation.

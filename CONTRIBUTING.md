# Contributing

Thanks for your interest in Icon Pack.

## Design rules

Every icon must follow the library design system:

- 24×24 grid, `viewBox="0 0 24 24"`
- 2px stroke, rounded line caps and joins
- `stroke="currentColor"`, transparent background, `fill="none"`
- Minimalist outline style, clean geometric construction
- No gradients, shadows, 3D effects, colours or text inside icons
- Recognisable at 16px; balanced negative space; centred composition

## Adding an icon

1. Place the SVG in the matching category folder under `icons/`.
2. Use a unique kebab-case filename (unique across the whole library).
3. Add the icon to `icons.json` (with tags) and `docs/INDEX.md`.
4. Run `npm run validate` and make sure it passes.
5. Keep each category at a round count and update `docs/REPORT.md`.

## Pull requests

- One logical change per pull request.
- Describe what was added or changed and why.
- Verify counts and SVG validity before submitting (see `docs/REPORT.md`).

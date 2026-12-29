# Icon Pack

### 1,000 minimalist outline icons for developers & UI/UX designers

![Icons](https://img.shields.io/badge/icons-1%2C000-black)
![Categories](https://img.shields.io/badge/categories-20-black)
![Format](https://img.shields.io/badge/format-SVG-black)
![Grid](https://img.shields.io/badge/grid-24%C3%9724-black)
![License](https://img.shields.io/badge/license-MIT-black)

A consistent, professional icon library built on one design system: outline
icons on a 24×24 grid with a 2px stroke, rounded caps and joins, and clean
geometric construction. No gradients, no shadows, no noise — every icon is
instantly recognisable at small sizes and belongs to the same visual family.

**[🔍 Search the live gallery](https://muhammedmusthafawebdev-lgtm.github.io/icon-pack/)** —
preview every icon, copy SVG or JSX, and download individual icons or ZIP bundles.

![Development icons](assets/preview/development.svg)

![General UI icons](assets/preview/general-ui.svg)

## Highlights

- **1,000 unique icons** across **20 categories** (50 per category)
- **Searchable gallery** — live previews, category/tag filters, copy SVG & JSX, ZIP downloads
- **SVG masters** — transparent background, infinitely scalable, `currentColor` theming
- **npm-ready package** — metadata API, TypeScript types, generated React components
- **Tags on every icon** — search by synonym (`security`, `find`, `payment`…) in `icons.json`
- **One design system** — 24×24 grid, 2px stroke, round caps/joins, black `#000000`
- **Globally unique filenames** in kebab-case, organised by category
- **Machine-readable index** — [`icons.json`](icons.json) lists every icon with its path
- **Full name index** — [`docs/INDEX.md`](docs/INDEX.md)
- Built for web apps, mobile apps, SaaS products, dashboards and design systems

## Categories

| # | Category | Icons | Preview |
|---|----------|-------|---------|
| 1 | [General UI](icons/general-ui/) | 50 | [Preview](assets/preview/general-ui.svg) |
| 2 | [Navigation](icons/navigation/) | 50 | [Preview](assets/preview/navigation.svg) |
| 3 | [Actions](icons/actions/) | 50 | [Preview](assets/preview/actions.svg) |
| 4 | [Communication](icons/communication/) | 50 | [Preview](assets/preview/communication.svg) |
| 5 | [Social Media](icons/social-media/) | 50 | [Preview](assets/preview/social-media.svg) |
| 6 | [Development](icons/development/) | 50 | [Preview](assets/preview/development.svg) |
| 7 | [Programming Languages](icons/programming-languages/) | 50 | [Preview](assets/preview/programming-languages.svg) |
| 8 | [Databases](icons/databases/) | 50 | [Preview](assets/preview/databases.svg) |
| 9 | [Cloud Hosting](icons/cloud-hosting/) | 50 | [Preview](assets/preview/cloud-hosting.svg) |
| 10 | [Cybersecurity](icons/cybersecurity/) | 50 | [Preview](assets/preview/cybersecurity.svg) |
| 11 | [Artificial Intelligence](icons/artificial-intelligence/) | 50 | [Preview](assets/preview/artificial-intelligence.svg) |
| 12 | [Devices Hardware](icons/devices-hardware/) | 50 | [Preview](assets/preview/devices-hardware.svg) |
| 13 | [Files Documents](icons/files-documents/) | 50 | [Preview](assets/preview/files-documents.svg) |
| 14 | [Business Finance](icons/business-finance/) | 50 | [Preview](assets/preview/business-finance.svg) |
| 15 | [E-commerce](icons/ecommerce/) | 50 | [Preview](assets/preview/ecommerce.svg) |
| 16 | [Analytics Charts](icons/analytics-charts/) | 50 | [Preview](assets/preview/analytics-charts.svg) |
| 17 | [Media Entertainment](icons/media-entertainment/) | 50 | [Preview](assets/preview/media-entertainment.svg) |
| 18 | [Maps Location](icons/maps-location/) | 50 | [Preview](assets/preview/maps-location.svg) |
| 19 | [Settings System](icons/settings-system/) | 50 | [Preview](assets/preview/settings-system.svg) |
| 20 | [Productivity Workflow](icons/productivity-workflow/) | 50 | [Preview](assets/preview/productivity-workflow.svg) |

## Design system

| Property | Value |
|----------|-------|
| Grid | 24 × 24 |
| Stroke | 2px, consistent at every size |
| Line caps / joins | Rounded |
| Colour | Pure black `#000000` (recolour freely via CSS) |
| Background | Transparent (SVG) |
| Style | Minimalist outline, geometric construction |
| Effects | None — no gradients, shadows or 3D |

## Installation

```bash
npm install icon-pack
```

Or use the icons directly from this repository / the
[gallery](https://muhammedmusthafawebdev-lgtm.github.io/icon-pack/) — no build step required.

## Usage

### React / Next.js

```jsx
import { SearchIcon, ShieldCheckIcon } from "icon-pack/react";

export default function Page() {
  return <SearchIcon width={24} height={24} className="text-black" />;
}
```

Components accept any SVG props (`width`, `height`, `className`, `strokeWidth`, …)
and inherit colour from CSS `color`.

### Metadata API

```js
import { icons, categories, getIcon, searchIcons } from "icon-pack";

searchIcons("security");   // → every security-related icon with tags
getIcon("search");         // → { name, category, svg, tags }
```

### HTML

```html
<img src="icons/general-ui/search.svg" width="24" height="24" alt="Search">
```

### Inline SVG (themeable)

Paste the SVG markup directly into your HTML and control it with CSS:

Icons use `stroke="currentColor"`, so they follow your CSS `color` automatically:

```css
.icon { width: 24px; height: 24px; color: #1d1d1f; }
.icon:hover { color: #6e6e73; }
```

```html
<svg class="icon" viewBox="0 0 24 24" fill="none" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <circle cx="11" cy="11" r="7"/>
  <line x1="16.5" y1="16.5" x2="21" y2="21"/>
</svg>
```

### React

```jsx
import searchIcon from "./icons/general-ui/search.svg";

<img src={searchIcon} width={24} height={24} alt="Search" />
```

Recommended display sizes: **16 / 20 / 24 / 32px**. The 2px stroke on a 24px
grid stays optically consistent at every size.

## Repository structure

```text
icon-pack/
├── icons/                  1,000 SVG icons, one folder per category
│   ├── general-ui/         50 icons
│   ├── navigation/         50 icons
│   ├── development/        50 icons
│   └── …                   20 categories in total
├── index.html              searchable gallery (GitHub Pages)
├── assets/                 gallery CSS/JS + vector preview sheets
├── src/                    metadata API + TypeScript types
├── scripts/                validation + React component generator
├── docs/
│   ├── INDEX.md            all 1,000 icon names by category
│   ├── REPORT.md           category completion & quality report
│   └── LAUNCH.md           ethical launch & growth strategy
├── icons.json              machine-readable index with tags
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

## Quality

Every release is verified before publishing: exact icon count per category,
no duplicate filenames, no duplicate artwork, valid SVG structure, and a
consistent `viewBox="0 0 24 24"` across the whole library. Run it yourself:

```bash
npm run validate
# ✓ 1000 icons · 20 categories × 50 · no duplicates · all SVG valid
```

See [`docs/REPORT.md`](docs/REPORT.md) for the full report. Note: a small set of
badge icons use a white knockout disc behind the badge, designed for light
backgrounds.

Social-media and programming-language icons are original symbolic designs,
not brand logos. Where a concept appears in more than one category, it is
provided as a clearly named framed variant (`-circle`, `-square`, `-hexagon`)
so every artwork in the library is unique.

## Creator

Created by **Muhammed Musthafa** — Junior Full Stack Developer & UI/UX Designer.

## License

Released under the [MIT License](LICENSE). Free to use in personal and
commercial projects.

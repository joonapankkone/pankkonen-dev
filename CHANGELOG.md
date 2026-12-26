# Changelog

Notable changes to [pankkonen.dev](https://pankkonen.dev) are listed here, newest first.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Version numbers follow [Semantic Versioning](https://semver.org/), read for a website:

- **Major:** the site is rebuilt, or public URLs stop working
- **Minor:** sections, features or content are added, redesigned or removed
- **Patch:** fixes that leave the content and structure as they were

## [Unreleased]

## [1.3.0] - 2026-12-26

The figures now say what they mean. The reasoning is in the [design record](docs/design/specs/2026-12-25-explain-the-numbers.md).

### Added

- Hero model: "What is this?" opens a box that explains what the network does and why it is there (`HeroModelAbout.astro`)

### Changed

- Used car project: the chart highlights the price range where the model works best, $10,000–$50,000, where it used to highlight the largest errors. The result text names the same range

### Fixed

- Tagline: the changing word before "AI." sits on the same line as the others

## [1.2.2] - 2026-12-25

### Fixed

- Hero model: tapping "Add random" quickly no longer zooms the page on phones
- Hero model: "Add random" flashes and returns to amber after a tap, where it used to stay yellow on phones

## [1.2.1] - 2026-12-25

### Fixed

- Hero model: the points and the curve were drawn in black in Safari and on iPhones, because the script could run before the stylesheet had loaded
- The stylesheet loads without a redirect. Its file name no longer contains an `@`

## [1.2.0] - 2026-12-25

The hero now holds a small neural network that trains in the browser. The reasoning is in the [design record](docs/design/specs/2026-12-25-hero-model.md).

### Added

- Hero model (`HeroModel.astro`): a network that fits a curve to 26 points and trains further when the visitor adds one
- Version number in the footer, read from `package.json` and linked to this changelog

### Changed

- New portrait, framed together with the model. On small screens the model sits below the contact links
- The tagline arrives word by word while the model trains, and the world championships count up last (`HeroTagline.astro`)
- The hero frame scales with the window height, so it fits above the fold on laptops
- Tighter hero spacing on phones, so the photo, name and tagline fit on the first screen
- Social preview image shows the new portrait

## [1.1.0] - 2026-12-24

The site now points at AI and data roles, and the Projects section works differently. The reasoning is in the [design record](docs/design/specs/2026-12-24-ai-data-refresh.md).

### Added

- Thesis project, *Forecasting S&P 500 Returns*, marked as work in progress
- One small SVG figure per project (`ProjectVisual.astro`)
- Contact links in the hero, and a footer that repeats them
- Inline icon set (`Icon.astro`), based on Bootstrap Icons
- This changelog, and an index of the design documents

### Changed

- Projects: a list next to one large view on wide screens, an accordion at 900 px and below. This replaces the card grid with its expanding panel and count-up numbers
- Project write-ups cut to short labelled rows, such as question, method and result
- Tagline, status line, page title and description now name data and AI
- Stack regrouped into Data & Python, Machine learning, AI & agents, and Cloud & DevOps
- Experience heading and the Harvia entry rewritten around data and automation
- Social preview image redrawn to match the hero, with a versioned URL so that LinkedIn fetches the new one
- README describes the current site only. Its build log moved to this file

### Removed

- Contact section. `/#contact` still works and leads to the hero
- Future Factory project

### Fixed

- Used car project: the cars in the data were unsold, not sold, and the final model was tuned by hand, not with Optuna
- White text on the blue buttons now meets WCAG AA contrast
- Chapter rail no longer overlaps body text on narrow desktops
- `package-lock.json` carries the same version as `package.json`

## [1.0.0] - 2026-05-06

First public release, live on [pankkonen.dev](https://pankkonen.dev).

### Added

- Single-page portfolio built with Astro and Tailwind CSS: hero, Experience, Stack, Projects, Beyond the Code and Contact
- Design tokens, typography and spacing scale
- Scroll reveals and section dividers in CSS, with reduced-motion support
- Chapter rail for finding your way around the page
- Full-bleed video section that plays only while it is on screen
- Automatic deploys from `main` to Cloudflare Workers

[Unreleased]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/joonapankkone/pankkonen-dev/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/joonapankkone/pankkonen-dev/releases/tag/v1.0.0

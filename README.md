<div align="center">

# pankkonen.dev

**Personal portfolio of Joona Pankkonen, an IT engineering student working on data and AI.**<br/>
Hand-built with Astro: one page, no runtime framework, Lighthouse 100 on desktop.

[![Live site](https://img.shields.io/badge/live-pankkonen.dev-F59E0B?style=flat-square&labelColor=0B1220)](https://pankkonen.dev)
[![Astro](https://img.shields.io/badge/Astro-6-E8EDF5?style=flat-square&logo=astro&logoColor=white&labelColor=0B1220)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-E8EDF5?style=flat-square&logo=tailwindcss&logoColor=38BDF8&labelColor=0B1220)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-E8EDF5?style=flat-square&logo=typescript&logoColor=3178C6&labelColor=0B1220)](https://www.typescriptlang.org)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-E8EDF5?style=flat-square&logo=cloudflare&logoColor=F38020&labelColor=0B1220)](https://workers.cloudflare.com)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100_desktop_·_98_mobile-22C55E?style=flat-square&labelColor=0B1220)](#performance)

[**Visit the site →**](https://pankkonen.dev)

<br/>

<img src=".github/assets/hero.jpg" alt="pankkonen.dev hero section: name in a serif display face and tagline, next to a portrait with a small neural network training below it" width="100%" />

</div>

<br/>

## Contents

- [Overview](#overview)
- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [Tech stack](#tech-stack)
- [Performance](#performance)
- [Design system](#design-system)
- [Accessibility](#accessibility)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Changelog and design documents](#changelog-and-design-documents)
- [How it was built](#how-it-was-built)
- [License](#license)

## Overview

pankkonen.dev is a single-page CV and portfolio. It aims to read like an editorial site rather than a résumé template: deep navy, a serif display face, scroll-triggered motion and one amber accent that is used sparingly.

The page has five chapters:

| # | Chapter | What it shows |
|---|---------|---------------|
| 00 | **Intro** | Name, tagline, availability status, contact links, portrait and a small model that trains in the browser |
| 01 | **Experience** | Two-track timeline with work on one side and studies on the other |
| 02 | **Stack** | Tools in four categories: Data & Python, Machine learning, AI & agents, Cloud & DevOps |
| 03 | **Projects** | Three case studies in a list-and-view layout, each with its own small figure |
| 04 | **Beyond the Code** | Full-bleed ambient video about competitive sim racing |

## Highlights

- **Ships almost no JavaScript.** Astro renders everything to static HTML at build time. The client-side scripts are small and vanilla: `IntersectionObserver` handlers, the project switcher, the hero model and the tagline. No animation library or UI framework loads at runtime.
- **A model that trains on the page.** The hero holds a neural network with 31 weights, written in plain TypeScript with no library. It fits a curve to 26 generated points in the visitor's browser and stops when the loss no longer improves. Clicking the graph adds a point, and the network trains on. A box behind "What is this?" explains what it does and why it is there.
- **Motion built only from CSS keyframes.** The hero has a staggered load-in, sections reveal as they scroll into view, and the five section dividers replay their sweep on every pass in both directions.
- **Chapter rail.** A sticky marker on the right edge tracks the current section and expands into labels on hover.
- **Projects that adapt.** On desktop a list switches one large view, and a project is always open. On small screens the same markup becomes an accordion that opens under the tapped row.
- **Video only when visible.** The *Beyond the Code* clip plays only while it is on screen. Mobile gets a lighter 720p encode, and reduced-motion users see a still poster frame.
- **Fast images.** The hero portrait is served as AVIF (40 KB), with WebP and JPEG fallbacks and a preload hint for LCP.

## Screenshots

<table>
  <tr>
    <td width="72%"><img src=".github/assets/experience.jpg" alt="Experience section with a two-track work and study timeline" /></td>
    <td width="28%" rowspan="2" valign="top"><img src=".github/assets/mobile.jpg" alt="Mobile layout of the hero section" /></td>
  </tr>
  <tr>
    <td><img src=".github/assets/projects.jpg" alt="Projects section with a project list and an open case study" /></td>
  </tr>
  <tr>
    <td colspan="2"><img src=".github/assets/beyond.jpg" alt="Beyond the Code section: full-bleed video still from the Esports WRC Knockout Trophy" /></td>
  </tr>
</table>

## Tech stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | [Astro 6](https://astro.build) | Static output, component model, zero JS by default |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) + scoped component CSS | Utilities for layout, plus hand-written CSS for tokens and motion |
| Language | TypeScript (strict) | Typed content models for projects, stack and experience |
| Motion | CSS keyframes + `IntersectionObserver` | No runtime animation library |
| Fonts | Fraunces · DM Sans · JetBrains Mono | Editorial serif, neutral body text and mono labels |
| Hosting | [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) (static assets) | Global edge CDN and automatic deploys on push |

## Performance

Lighthouse results for the live site, measured for version 1.0:

| Category | Desktop | Mobile |
|----------|:-------:|:------:|
| Performance | **100** | **98** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |

What gets it there:

- The LCP image is preloaded as AVIF with `fetchpriority="high"`, which saves about 0.4 s of mobile LCP.
- Google Fonts load without blocking render (`media="print"` swap, plus a `<noscript>` fallback).
- The hero entrance uses CSS only, so no script has to run before first paint.
- The background video is gated by `IntersectionObserver` and gets a separate, smaller mobile encode.

> To reproduce: `npm run build && npm run preview`, then run Lighthouse in Chrome DevTools with the tab kept in the foreground.

## Design system

All visual decisions live as CSS custom properties in [`src/styles/global.css`](src/styles/global.css).

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#0B1220` | Page background |
| `--surface` | `#141F38` | Cards and panels |
| `--text` | `#E8EDF5` | Primary text |
| `--text-muted` | `#8A94A8` | Secondary text and mono labels |
| `--primary-soft` | `#60A5FA` | Italic emphasis in headings |
| `--amber` | `#F59E0B` | The single accent: status dot, active chapter, dividers, points added to the hero model |
| `--cyan` | `#22D3EE` | Frontend category tint |

**Typography.** Headings are set in Fraunces, body text in DM Sans and labels in JetBrains Mono. Display sizes scale fluidly with `clamp()`.

**Spacing.** An 8 px base scale (`8 · 16 · 24 · 40 · 64 · 104 · 168`).

**Motion.**

- Scroll reveals use a spring curve, `cubic-bezier(0.16, 1, 0.3, 1)`, with a 28 px lift over 750 ms. Hover states and panel transitions use the same curve.
- The hero uses a snappier `cubic-bezier(0.215, 0.61, 0.355, 1)` over 500–700 ms, so the first impression feels immediate.

**Theme.** The site is dark only, by design.

## Accessibility

- Semantic landmarks, a logical heading order and a *Skip to content* link
- Full keyboard navigation with visible focus rings
- `prefers-reduced-motion` support: content appears without transitions, the hero model and tagline show their end result at once and the video shows its poster frame
- Descriptive `alt` text, and `aria-hidden` on purely decorative elements
- Colour contrast checked against WCAG AA

## Architecture

```
src/
├── layouts/
│   └── Layout.astro            # <head>: meta, Open Graph, fonts, preloads
├── pages/
│   └── index.astro             # Page composition, hero, scroll-reveal observer
├── components/
│   ├── HeroModel.astro         # Neural network that trains in the browser
│   ├── HeroModelAbout.astro    # What the hero model does and why it is there
│   ├── HeroTagline.astro       # Tagline that arrives word by word
│   ├── ChapterMarker.astro     # Sticky right-rail wayfinder (00–04)
│   ├── Experience.astro        # Two-track work / study timeline
│   ├── Stack.astro             # Four-category tool index
│   ├── Projects.astro          # Project list and view, accordion on small screens
│   ├── ProjectVisual.astro     # One inline SVG figure per project
│   ├── Beyond.astro            # Full-bleed ambient video section
│   ├── Icon.astro              # Inline icon set (Bootstrap Icons)
│   ├── Footer.astro            # Contact links, colophon and version
│   └── *Divider.astro          # Five section transitions
└── styles/
    └── global.css              # Design tokens, base typography, shared motion

public/                         # Static assets: portrait, video, OG image, favicons
docs/design/                    # Design specs and plans, indexed in its README
CHANGELOG.md                    # What changed in each release
wrangler.toml                   # Cloudflare Workers static-assets config
```

**Content is co-located with its component.** Each section defines its data as a typed array at the top of its `.astro` file, for example `Project[]` in `Projects.astro`. Updating the CV therefore means editing data, not markup.

## Getting started

**Requirements:** Node.js 22 or newer (pinned in [`.node-version`](.node-version))

```sh
git clone https://github.com/joonapankkone/pankkonen-dev.git
cd pankkonen-dev
npm install
npm run dev        # http://localhost:4321
```

| Command | Action |
|---------|--------|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Build the production site to `./dist` |
| `npm run preview` | Serve the production build locally |

## Deployment

```mermaid
flowchart LR
    A[git push main] --> B[Cloudflare build<br/>npm run build]
    B --> C[Workers static assets<br/>./dist]
    C --> D[pankkonen.dev<br/>global edge]
```

Every push to `main` triggers a Cloudflare build. The `dist/` output is served as static assets from Cloudflare's edge network, as configured in [`wrangler.toml`](wrangler.toml). There is no server code and nothing to keep running.

### Releasing

1. Move the entries under *Unreleased* in [`CHANGELOG.md`](CHANGELOG.md) to a new version with today's date.
2. Set the same version in `package.json` and `package-lock.json` with `npm version <version> --no-git-tag-version`. The footer reads its version number from there.
3. Commit, tag the commit as `v<version>` and push with `git push --follow-tags`.

New commit messages follow [Conventional Commits](https://www.conventionalcommits.org).

## Changelog and design documents

- [`CHANGELOG.md`](CHANGELOG.md) lists what changed in each version.
- [`docs/design/`](docs/design/README.md) explains why the larger design decisions were made, and which ones still apply.

## How it was built

This site was built with AI pair-programming, and that is a deliberate part of the story. I set the architecture, the design direction and the quality bar. [Claude](https://claude.ai) did much of the implementation under my direction, across Claude Code, Cowork and Design.

The larger features started as written specs, and the site was then refined by hand. That covered animation debugging, responsive edge cases, micro-copy and visual polish.

## License

The source code is public so you can see how the site is built, and you are welcome to learn from it.
Personal content is © 2026 Joona Pankkonen, all rights reserved. This covers the text, portrait, video and project write-ups, and none of it may be reused without permission.
The icons come from [Bootstrap Icons](https://icons.getbootstrap.com) and are under the MIT licence.

<div align="center">
<br/>

**[pankkonen.dev](https://pankkonen.dev)** · [LinkedIn](https://linkedin.com/in/joona-pankkonen-b67463351) · [GitHub](https://github.com/joonapankkone)

</div>

# AI and data refresh

**Date:** 2026-12-24
**Status:** Shipped in 1.1.0
**Supersedes:** [Projects section](2026-04-24-phase5-projects-design.md), [AI narrative, Stack and mobile cards](2026-04-25-ai-narrative-stack-mobile-rework.md)

## Context

Version 1.0 presented a general IT profile. The work since then has been data pipelines, machine learning and AI, and those are the roles the site should support. The Projects section also hid its content: the only sign that a card could be clicked was a small plus icon, and the details opened below the whole grid.

## Decisions

### 1. The hero names the direction and holds the contact links

The status line reads "Open to AI & data roles" and the tagline "Data. Code. AI." Email, LinkedIn and GitHub sit under them, because a recruiter should not have to scroll to find them.

The Contact section is gone. A footer repeats the links, since the page would otherwise end on a video with no next step, and phones have no chapter rail to lead back up. `id="contact"` moved to the hero so that old links still work.

### 2. Stack keeps its layout and gets new content

A version that listed evidence beside each tool, and one drawn as a data pipeline, were both tried. The four-column index stayed because it is the quickest to scan. The web column was dropped and SQL moved up next to Python.

### 3. Projects become a list with one large view

| Option | Verdict |
|--------|---------|
| Cards with a figure and a "Show details" row | Clearer than before, but the content still starts out hidden |
| **List and view** | Chosen. One project is always open, so there is something to read before the first click |
| Accordion rows led by a key number | The thesis has no result to lead with yet |

At 900 px and below, two columns do not fit. The same markup then works as an accordion that opens under the tapped row. When a project above closes, the script scrolls by the same distance, so the tapped row stays in place.

The controls are buttons with `aria-expanded`, not ARIA tabs. That pattern is correct in both layouts, so nothing has to change at the breakpoint.

On wide screens all three views share one grid cell. The section is as tall as its longest project and does not jump when the project changes.

### 4. Unfinished work is labelled as unfinished

The thesis is marked "WIP" and shows its method, not results. Its repository is private for now, so the button is inactive instead of leading to a 404 page.

### 5. Icons live in one component

`Icon.astro` holds the four paths the site uses. That avoids a dependency and keeps the licence notice next to the icons.

## Consequences

- The count-up numbers are gone. The figures draw themselves in instead, and respect reduced motion.
- Every tag is visible in the open project, so the "+5" counters are no longer needed.
- A new project needs an entry in `projects` and a figure in `ProjectVisual.astro`.

# Design documents

Why the site looks and works the way it does.

- **Specs** record what was decided and why.
- **Plans** list the steps that carried a spec out.

These are records of a moment. Once a design has shipped, its text stays as it was, and only its status changes. When a later decision replaces it, the status links to the new document. For the current state, read the [README](../../README.md) and the code. For what changed in each release, read the [changelog](../../CHANGELOG.md).

| Date | Spec | Plan | Status |
|------|------|------|--------|
| 2026-12-25 | [Explain the numbers](specs/2026-12-25-explain-the-numbers.md) | none | Shipped in 1.3.0 |
| 2026-12-25 | [Hero model](specs/2026-12-25-hero-model.md) | none | Shipped in 1.2.0 |
| 2026-12-24 | [AI and data refresh](specs/2026-12-24-ai-data-refresh.md) | none | Shipped in 1.1.0 |
| 2026-05-01 | [Beyond the Code video stage](specs/2026-05-01-beyond-fullbleed-and-copy-design.md) | [Plan](plans/2026-05-01-beyond-fullbleed-and-copy.md) | Shipped in 1.0.0. The layout is current, the copy has changed |
| 2026-04-25 | [AI narrative, Stack and mobile cards](specs/2026-04-25-ai-narrative-stack-mobile-rework.md) | none | Superseded by the 2026-12-24 spec |
| 2026-04-24 | [Projects section](specs/2026-04-24-phase5-projects-design.md) | [Plan](plans/2026-04-24-phase5-projects.md) | Superseded by the 2026-12-24 spec |
| 2026-04-24 | [Section dividers](specs/2026-04-24-divider-redesign.md) | [Plan](plans/2026-04-24-divider-redesign.md) | Superseded: each transition now has its own `*Divider.astro` component |

## Adding one

Write a spec when a change alters the structure of a section, or when there was a real choice between alternatives. Skip it for copy edits and fixes. Name the file `YYYY-MM-DD-short-topic.md` and add a row to the table.

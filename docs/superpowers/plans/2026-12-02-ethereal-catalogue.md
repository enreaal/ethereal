# Ethereal Catalogue Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Build Ethereal as a searchable catalogue with twelve working website demos.

**Architecture:** Astro builds the catalogue and demo routes from one typed collection. A small browser script adds search and filters and preserves catalogue state in the URL.

**Tech stack:** Astro, TypeScript, CSS, npm, and Playwright for browser verification.

**Spec:** [Ethereal design brief](../specs/2026-12-02-ethereal-catalogue-design.md)

## Global constraints

- Ship twelve templates across weddings, birthdays, anniversaries, friendship, gatherings, and keepsakes, using three reusable layouts.
- Use warm ivory, near-black ink, and muted red-plum for the catalogue. Start with Instrument Serif and DM Sans. Use screenshots of built demos and credit licensed photos.
- Keep the full collection and demo links available with JavaScript disabled. Scope the release to browsing and previewing.

## File map

| Path | Responsibility |
| --- | --- |
| `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore` | Build, checks, and local project configuration |
| `src/data/templates.ts` | Typed records and category labels |
| `src/layouts/Base.astro`, `src/styles/global.css` | Metadata, fonts, color, spacing, and focus |
| `src/pages/templates/[slug].astro`, `src/components/Demo.astro` | Static routes and three demo compositions |
| `src/pages/index.astro`, `src/components/TemplateCard.astro` | Intro, catalogue controls, and cards |
| `src/scripts/catalogue.ts` | Search, category selection, and URL state |
| `public/templates/`, `public/fonts/` | Optimized local assets and license files |
| `playwright.config.ts`, `tests/catalogue.spec.ts` | Browser checks against the production preview |

## Review focus

- Search with mixed case, surrounding whitespace, or multiple words returns matching titles or tags.
- Unknown categories in shared URLs fall back to all categories.
- Search persists after opening a demo and using either its return link or browser Back.
- With scripts disabled, all twelve cards and their demo links render.
- At 320 pixels, the controls and card titles fit without horizontal overflow.

## Task 1 · Build the demo library

**Interface:** Export `templates: readonly Template[]` and `categories` from `src/data/templates.ts`. Define each record with `slug`, `title`, `category`, `tags`, `thumbnail`, `layout`, and `demo`. Use layout values `invitation`, `letter`, and `album`. Give demo content a heading, introduction, and headed sections with optional images and alt text. The demo component takes `template: Template`.

- [ ] Bootstrap static Astro in the workspace while preserving the approved docs. Configure `npm run check`, `npm run build`, and `npm run test:e2e`. Configure Playwright to serve the production output with Astro preview.
- [ ] Add browser coverage for three representative routes, including `/templates/garden-vows/`, `/templates/for-you/`, and `/templates/our-year/`. Assert each shows its own heading and the “Back to templates” link. Run the focused tests and confirm the missing routes fail.
- [ ] Build the shared page shell, three demo compositions, and twelve records, two per category. Generate paths from the records and apply distinct design choices per demo. Add licensed photo assets and credits where used.
- [ ] Run `npm run check`, `npm run build`, and the focused demo tests. Confirm the static build emits twelve distinct demo pages and the representative tests pass. Commit the task if working in Git.

## Task 2 · Build the catalogue and its previews

**Interface:** The index reads `templates` and `categories`. `TemplateCard.astro` takes `template: Template`. Each card links to `/templates/${template.slug}/` and exposes its slug and category via data attributes.

- [ ] Add tests that request the homepage with JavaScript disabled, assert twelve demo links, and follow every unique demo link successfully. At 320 pixels, assert the document scroll width fits the viewport. Run the tests and confirm the missing catalogue fails.
- [ ] Implement the hero and collection with the approved copy, shared grid edges, keyboard-visible controls, and a 3/2/1-column grid. Add labelled search and occasion controls. Reveal the controls when their browser script is ready so the static view has no inert controls.
- [ ] Capture the built demos for their cards. Optimize files under `public/templates/`, set image dimensions, and prioritize loading the featured screenshot. Verify each card renders its corresponding demo image.
- [ ] Run the build and catalogue tests. Confirm all demo links resolve and screenshots render. Commit the task if working in Git.

## Task 3 · Add search, state, and browser verification

**Interface:** Use `q` and `category` query parameters. Category values come from the typed catalogue data. An absent value represents the full collection. Mark the result count as a live region.

- [ ] Add tests for mixed-case and padded searches, matching multiple terms across title and tags, combining search with category, a zero-result reset, and fallback for an unknown category. Assert a filtered visit preserves the filter state through each return path. Run the tests and confirm they fail before enhancement.
- [ ] Implement the browser script. Normalize text, match all search terms against title, category, and style tags, and update card visibility and the result count. Update the current URL and restore controls on navigation. Pass the current same-origin catalogue state to demo links via the query parameters and reconstruct the return link from those parameters on the demo page.
- [ ] Run `npm run check`, `npm run build`, and `npm run test:e2e`. Confirm all pass.
- [ ] Inspect the built homepage and representative demos at 1440, 1024, 768, and 390 pixels. Confirm image loading, keyboard navigation, readable focus, and reduced motion. Run the design-taste browser gate on the built Astro site and record the result. Commit the task if working in Git.

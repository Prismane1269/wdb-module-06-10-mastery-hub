# Module 06-10 CSS Mastery Hub

This deliverable turns sections 6-10 of The Web Developer Bootcamp into a browsable mastery system plus a CSS-first companion practice project.

## What is inside

- `index.html` -> the mastery hub covering Phases 0-10
- `assets/` -> shared styles and JavaScript that render the hub experience
- `projects/marathon-mastery-site/` -> the companion static project, `Cascade Atelier`, that applies the module concepts in a portfolio-style build

## Local preview

Because the hub uses JavaScript modules, open it through a local server instead of double-clicking the file.

1. In this folder, run:

```bash
python3 -m http.server 4173
```

2. Open:

- `http://localhost:4173/` for the mastery hub
- `http://localhost:4173/projects/marathon-mastery-site/` for the companion project

## How to navigate

### Mastery hub

- Use the left sidebar to jump between Phases 0-10.
- Use the search field to filter topics, drills, and assessment content.
- Mark phases complete with the check button in each phase header to track progress locally in the browser.
- Use the quiz cards in Phase 2 to test recall immediately.

### Companion project

- Scroll through the site to inspect the CSS-only navigation, layered hero, selector lab, gallery, sticky note, and responsive layout shifts.
- Resize the viewport to confirm the Flexbox rows, wrapped navigation, gallery rhythm, and stacked mobile layout all adapt smoothly.
- Use the filter pills in the Selector Lab to see `:checked`, sibling selectors, opacity, and transform-based emphasis working without JavaScript.

## Concept map

```text
CSS Rule Anatomy
        ↓
Selectors + Specificity
        ↓
Box Model + Display Modes
        ↓
Motion + Backgrounds + Position
        ↓
Flexbox + Media Queries
        ↓
Responsive Companion Build
```

## Suggested study flow

1. Read Phase 0 to understand the extracted curriculum and dependency order.
2. Work through Phase 1 topic by topic.
3. Use Phase 2 right after each topic cluster for active recall.
4. Revisit Phase 3 whenever a foundation feels shaky.
5. Study the companion project while reading Phases 4-7.
6. Finish with the cheat sheets, assessment, and expert next steps in Phases 8-10.

## Quick verification checklist

- Hub loads without console errors.
- Sidebar links scroll to the expected phase.
- Search filters visible content.
- Quiz buttons reveal feedback.
- Companion layout remains readable on desktop, tablet, and mobile widths.
- Selector Lab pills change the card emphasis without console errors or broken layout.
- Gallery images load, hover states animate smoothly, and sticky elements do not overlap content.

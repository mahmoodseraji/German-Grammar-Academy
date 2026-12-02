# Technical Architecture — Phase 1

## Stack
- React 19 for the user interface.
- Vite 6 for local development and production builds.
- JavaScript ES modules for the initial implementation.
- Lucide React for consistent interface icons.
- Custom CSS design tokens and responsive styles; no CSS framework is required.

## Application layers

```
src/
  main.jsx                 React entry point
  App.jsx                  App shell, navigation and page composition
  styles.css               Design tokens, components and responsive layout
  data/
    curriculum.js          Level, unit and lesson metadata
```

The first release is intentionally frontend-only. It does not require a backend, account system, or external database.

## Curriculum model

Levels contain ordered units; units contain ordered lessons. Each level, unit and lesson must use a stable string ID. UI labels and array positions must never be used as progress identifiers.

A1 content is active. A2 and B1 are represented as planned levels and must not expose unfinished lessons as available.

## Planned extension points

- Lesson content: structured lesson data separated from React presentation.
- Exercise engine: reusable renderers and answer validators keyed by exercise type.
- Progress service: versioned local persistence keyed by stable lesson/exercise IDs.
- Import/export: versioned progress data format.
- PWA: manifest, service worker and offline content caching after the core experience is validated.

## Phase 1 boundary

Phase 1 delivers the responsive app shell, dashboard, level selection, A1 unit and lesson navigation, and a lesson-flow preview. It does not claim that lesson teaching content, exercise checking, or saved progress are implemented; those belong to subsequent phases.

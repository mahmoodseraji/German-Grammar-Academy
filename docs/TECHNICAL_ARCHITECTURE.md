# Technical Architecture — Deutsch Meister-compatible module

## Integration decision
German Grammar Academy is a learning module intended to be merged into Deutsch Meister. It must not establish a competing application framework or a second learning platform. The implementation therefore follows the existing Deutsch Meister architecture: static HTML, CSS, vanilla JavaScript ES modules, IndexedDB, and a service worker.

## Compatibility rules
- No React, React DOM, Vite, JSX, or framework-specific runtime.
- Use ES modules under `js/`, shared CSS tokens and app styles under `css/`.
- No backend or account requirement.
- Grammar Academy owns a separate IndexedDB database named `GrammarAcademyDB` (version 1), with `lessonProgress` and `settings` stores. It never opens, upgrades, or writes to Deutsch Meister's database.
- When merged, this database remains independently named and independently versioned; only an explicit future migration plan may change that boundary.
- Never alter existing Deutsch Meister vocabulary, SM-2, Leitner, review-log, or story records.
- Service-worker cache names must be namespaced to avoid deleting or replacing the host app's caches.
- All curriculum and lesson content uses stable IDs; never use display labels or array positions as persistence keys.

## Current module structure
```
index.html
manifest.json
sw.js
css/
  tokens.css
  app.css
js/
  app.js
  data/
    curriculum.js
tests/
  curriculum.test.mjs
docs/
  APP_MANIFEST.md
  TECHNICAL_ARCHITECTURE.md
```

The current CSS tokens mirror the host application's token names and dark/light theme contract. At merge time, the module will consume the host's shared token file rather than ship a duplicate.

## Curriculum model
A1 follows the six sections and 46 ordered topics in the user's supplied *Grammatik leicht A1* table of contents. A2 and B1 exist as level metadata only and remain unavailable until their own curricula are validated.

## Phase 1 boundary
The module includes its static application shell, level cards, A1 section navigation, lesson navigation, lesson-flow preview, responsive styles, manifest, and offline shell caching. It does not yet include lesson teaching content, exercise checking, learner progress, or IndexedDB stores.

## Next integration steps
1. Add the Grammar entry point to Deutsch Meister navigation.
2. Load module routes/views without creating a second app shell.
3. Add grammar-only stores through an additive IndexedDB version upgrade coordinated with the host database.
4. Namespace service-worker cache entries and merge assets into the host service worker.
5. Keep all existing Deutsch Meister regression tests passing.

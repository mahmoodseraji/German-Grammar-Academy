# German Grammar Academy

A German grammar learning module designed to become part of **Deutsch Meister**.

## Architecture
This repository intentionally follows the host application's architecture: static HTML, CSS, vanilla JavaScript ES modules, its own IndexedDB database (`GrammarAcademyDB`), and service-worker offline caching. It does not use React or Vite.

## Learning levels
- **A1:** active development scope — six sections and 46 topics.
- **A2:** planned.
- **B1:** planned.

The A1 curriculum sequence follows the table of contents in the supplied *Grammatik leicht A1*. Learning explanations, examples, and exercises will be written originally for this application; the source book is a topic-coverage reference, not content to reproduce.

## Run locally
Use any static HTTP server. For example, with Node.js installed:

```bash
npx --yes http-server . -p 4173 -c-1
```

Then open http://localhost:4173.

## Checks
```bash
npm test
npm run check
```

## Current milestone
Phase 1 establishes the application shell, A1 curriculum navigation, lesson-flow preview, responsive interface, and offline shell. The first interactive lesson is available. Completion progress is saved independently in `GrammarAcademyDB` on this device.

## Integration target
https://github.com/mahmoodseraji/phonon-migration-v4
